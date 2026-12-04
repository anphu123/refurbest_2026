import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json(
    { error: 'Chat history management is unavailable because the backend has been removed.' },
    { status: 503 }
  );
}
