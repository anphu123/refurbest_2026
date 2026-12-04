import { mockTables, MockRecord } from '@/data/mockDb';

type DatabaseError = {
  message: string;
  code?: string;
  details?: string;
  hint?: string;
};

type DatabaseRow = any;

type QueryResult = {
  data: DatabaseRow[] | null;
  error: DatabaseError | null;
  count: number | null;
};

type SingleQueryResult = Omit<QueryResult, 'data'> & {
  data: DatabaseRow | null;
};

type DatabaseUser = {
  id: string;
  email: string;
  user_metadata: Record<string, any>;
  created_at: string;
  last_sign_in_at: string;
};

type DatabaseSession = {
  access_token: string;
  user: DatabaseUser;
};

const unavailableAuthError: DatabaseError = {
  message: 'Auth backend is in offline mock mode.',
};

type FilterFn = (row: MockRecord) => boolean;

class MockQuery implements PromiseLike<QueryResult> {
  private readonly table: string;
  private selectClause = '*';
  private filters: FilterFn[] = [];
  private orders: { column: string; ascending: boolean }[] = [];
  private maxRows: number | null = null;
  private operation: 'select' | 'insert' | 'upsert' | 'update' | 'delete' = 'select';
  private payload: any = null;

  constructor(table: string) {
    this.table = table;
  }

  select(columns = '*', ..._args: unknown[]) {
    if (this.operation === 'select') {
      this.selectClause = columns;
    }
    return this;
  }

  insert(values: MockRecord | MockRecord[]) {
    this.operation = 'insert';
    this.payload = Array.isArray(values) ? values : [values];
    return this;
  }

  upsert(values: MockRecord | MockRecord[]) {
    this.operation = 'upsert';
    this.payload = Array.isArray(values) ? values : [values];
    return this;
  }

  update(values: MockRecord) {
    this.operation = 'update';
    this.payload = values;
    return this;
  }

  delete() {
    this.operation = 'delete';
    return this;
  }

  eq(column: string, value: unknown) {
    this.filters.push((row) => row?.[column] === value);
    return this;
  }

  neq(column: string, value: unknown) {
    this.filters.push((row) => row?.[column] !== value);
    return this;
  }

  is(column: string, value: unknown) {
    this.filters.push((row) => (row?.[column] ?? null) === value);
    return this;
  }

  not(column: string, operator: string, value: unknown) {
    this.filters.push((row) => {
      if (operator === 'is') return (row?.[column] ?? null) !== value;
      if (operator === 'eq') return row?.[column] !== value;
      return true;
    });
    return this;
  }

  or(expr: string) {
    // Support simple Supabase OR expressions like "category.eq.iphone,brand.eq.Apple"
    const parts = expr.split(',').map((p) => p.trim()).filter(Boolean);
    this.filters.push((row) =>
      parts.some((part) => {
        const [col, op, ...rest] = part.split('.');
        const val = rest.join('.');
        if (op === 'eq') return String(row?.[col] ?? '') === val;
        if (op === 'ilike') {
          const needle = val.replace(/%/g, '').toLowerCase();
          return String(row?.[col] ?? '').toLowerCase().includes(needle);
        }
        return false;
      })
    );
    return this;
  }

  ilike(column: string, pattern: string) {
    const needle = pattern.replace(/%/g, '').toLowerCase();
    this.filters.push((row) => String(row?.[column] ?? '').toLowerCase().includes(needle));
    return this;
  }

  gte(column: string, value: number | string) {
    this.filters.push((row) => row?.[column] >= value);
    return this;
  }

  lte(column: string, value: number | string) {
    this.filters.push((row) => row?.[column] <= value);
    return this;
  }

  in(column: string, values: unknown[]) {
    this.filters.push((row) => values.includes(row?.[column]));
    return this;
  }

  order(column: string, options?: { ascending?: boolean }) {
    this.orders.push({ column, ascending: options?.ascending ?? true });
    return this;
  }

  limit(count: number) {
    this.maxRows = count;
    return this;
  }

  private execute(): QueryResult {
    const tableRows = mockTables[this.table] ?? [];

    if (this.operation === 'insert' || this.operation === 'upsert') {
      const inserted = (this.payload as MockRecord[]).map((item, idx) => ({
        id: item.id ?? `${this.table}-${Date.now()}-${idx}`,
        created_at: item.created_at ?? new Date().toISOString(),
        ...item,
      }));
      if (!mockTables[this.table]) mockTables[this.table] = [];
      mockTables[this.table].push(...inserted);
      return { data: inserted, error: null, count: inserted.length };
    }

    if (this.operation === 'update') {
      const updated: MockRecord[] = [];
      for (const row of tableRows) {
        if (this.filters.every((fn) => fn(row))) {
          Object.assign(row, this.payload);
          updated.push({ ...row });
        }
      }
      return { data: updated, error: null, count: updated.length };
    }

    if (this.operation === 'delete') {
      const remaining: MockRecord[] = [];
      const removed: MockRecord[] = [];
      for (const row of tableRows) {
        if (this.filters.every((fn) => fn(row))) {
          removed.push(row);
        } else {
          remaining.push(row);
        }
      }
      mockTables[this.table] = remaining;
      return { data: removed, error: null, count: removed.length };
    }

    let rows = tableRows.filter((row) => this.filters.every((fn) => fn(row)));

    if (this.orders.length > 0) {
      rows = [...rows].sort((a, b) => {
        for (const { column, ascending } of this.orders) {
          const av = a?.[column];
          const bv = b?.[column];
          if (av === bv) continue;
          if (av == null) return 1;
          if (bv == null) return -1;
          const cmp = av < bv ? -1 : 1;
          return ascending ? cmp : -cmp;
        }
        return 0;
      });
    }

    if (this.maxRows !== null) {
      rows = rows.slice(0, this.maxRows);
    }

    const mapped = rows.map((row) => this.projectRow(row));
    return { data: mapped, error: null, count: mapped.length };
  }

  private projectRow(row: MockRecord): MockRecord {
    const result: MockRecord = { ...row };

    // Hydrate product variants whenever requested via select('*, variants:product_variants(*)')
    if (this.table === 'products' && this.selectClause.includes('product_variants')) {
      const variants = (mockTables.product_variants ?? []).filter((v) => v.product_id === row.id);
      result.variants = variants;
    }

    // Handle simple column aliases like "image_url:image, link_to:link_url"
    if (this.selectClause !== '*' && !this.selectClause.includes('(')) {
      const fields = this.selectClause.split(',').map((s) => s.trim()).filter(Boolean);
      const projected: MockRecord = {};
      for (const field of fields) {
        if (field === '*') {
          Object.assign(projected, result);
        } else if (field.includes(':')) {
          const [alias, source] = field.split(':').map((s) => s.trim());
          projected[alias] = result[source];
        } else {
          projected[field] = result[field];
        }
      }
      return projected;
    }

    return result;
  }

  single(): Promise<SingleQueryResult> {
    const res = this.execute();
    const first = res.data && res.data.length > 0 ? res.data[0] : null;
    if (!first) {
      return Promise.resolve({
        data: null,
        error: { message: 'Row not found', code: 'PGRST116' },
        count: 0,
      });
    }
    return Promise.resolve({ data: first, error: null, count: 1 });
  }

  maybeSingle(): Promise<SingleQueryResult> {
    const res = this.execute();
    const first = res.data && res.data.length > 0 ? res.data[0] : null;
    return Promise.resolve({ data: first, error: null, count: first ? 1 : 0 });
  }

  then<TResult1 = QueryResult, TResult2 = never>(
    onfulfilled?: ((value: QueryResult) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null
  ) {
    return Promise.resolve(this.execute()).then(onfulfilled, onrejected);
  }
}

export function createClient() {
  return {
    from(table: string) {
      return new MockQuery(table);
    },
    auth: {
      async signInWithPassword(..._args: unknown[]) {
        return {
          data: { user: null as DatabaseUser | null, session: null as DatabaseSession | null },
          error: unavailableAuthError,
        };
      },
      async signUp(..._args: unknown[]) {
        return {
          data: { user: null as DatabaseUser | null, session: null as DatabaseSession | null },
          error: unavailableAuthError,
        };
      },
      async signOut() {
        return { error: null };
      },
      async getUser(..._args: unknown[]) {
        return { data: { user: null as DatabaseUser | null }, error: null };
      },
      async getSession() {
        return { data: { session: null as DatabaseSession | null }, error: null };
      },
      async updateUser(..._args: unknown[]) {
        return { data: { user: null as DatabaseUser | null }, error: unavailableAuthError };
      },
      onAuthStateChange(_callback: (event: string, session: DatabaseSession | null) => void) {
        return {
          data: {
            subscription: {
              unsubscribe() {},
            },
          },
        };
      },
    },
  };
}

export const createAdminClient = createClient;
export const createServerClient = createClient;
