import { sql } from '@vercel/postgres'
import { randomUUID } from 'crypto'

export async function POST(request: Request) {
  try {
    const { content, ttl_seconds, max_views } = await request.json()

    if (!content || typeof content !== 'string' || content.trim() === '') {
      return Response.json({ error: 'Invalid content' }, { status: 400 })
    }

    if (ttl_seconds !== undefined && (typeof ttl_seconds !== 'number' || ttl_seconds < 1)) {
      return Response.json({ error: 'Invalid ttl_seconds' }, { status: 400 })
    }

    if (max_views !== undefined && (typeof max_views !== 'number' || max_views < 1)) {
      return Response.json({ error: 'Invalid max_views' }, { status: 400 })
    }

    const id = randomUUID()
    const created_at = new Date()
    const expires_at = ttl_seconds ? new Date(created_at.getTime() + ttl_seconds * 1000) : null

    await sql`
      INSERT INTO pastes (id, content, ttl_seconds, max_views, created_at, expires_at, views)
      VALUES (${id}, ${content}, ${ttl_seconds || null}, ${max_views || null}, ${created_at.toISOString()}, ${expires_at?.toISOString() || null}, 0)
    `

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')
    const url = `${baseUrl}/p/${id}`

    return Response.json({ id, url })
  } catch (error) {
    console.error('Error creating paste:', error)
    return Response.json({ error: 'Internal server error' }, { status: 500 })
  }
}