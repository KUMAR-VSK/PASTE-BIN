import { sql } from '@vercel/postgres'

export async function GET() {
  try {
    await sql`SELECT 1`
    return Response.json({ ok: true })
  } catch (error) {
    console.error('DB error:', error)
    return Response.json({ ok: false }, { status: 500 })
  }
}