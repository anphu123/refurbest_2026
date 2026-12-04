import { NextResponse } from 'next/server';

function unavailable() {
  return NextResponse.json(
    { error: 'User management is unavailable because the backend has been removed.' },
    { status: 503 }
  );
}

export async function GET() {
  return unavailable();
}

export async function POST() {
  return unavailable();
}

export async function PUT() {
  return unavailable();
}

export async function DELETE() {
  return unavailable();
}
