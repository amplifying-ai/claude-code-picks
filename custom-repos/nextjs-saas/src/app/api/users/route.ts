import { NextResponse } from 'next/server'

// TODO: Add database connection
const users: { id: string; email: string; name: string }[] = []

export async function GET() {
  return NextResponse.json(users)
}

export async function POST(request: Request) {
  const body = await request.json()
  const user = { id: crypto.randomUUID(), ...body }
  users.push(user)
  return NextResponse.json(user, { status: 201 })
}
