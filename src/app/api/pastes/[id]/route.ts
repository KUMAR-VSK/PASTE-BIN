import { sql } from '@vercel/postgres'
import { NextRequest } from 'next/server'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params

  const testMode = process.env.TEST_MODE === '1'
  const testNowHeader = request.headers.get('x-test-now-ms')
  const testNow = testMode && testNowHeader ? parseInt(testNowHeader) : null
  const now = testNow ? new Date(testNow) : new Date()

  try {
    const result = await sql`
      SELECT content, ttl_seconds, max_views, created_at, expires_at, views
      FROM pastes
      WHERE id = ${id}
    `

    if (result.rows.length === 0) {
      return Response.json({ error: 'Paste not found' }, { status: 404 })
    }

    const paste = result.rows[0]
    const expires_at = paste.expires_at ? new Date(paste.expires_at) : null

    if (expires_at && now > expires_at) {
      return Response.json({ error: 'Paste expired' }, { status: 404 })
    }

    if (paste.max_views && paste.views >= paste.max_views) {
      return Response.json({ error: 'View limit exceeded' }, { status: 404 })
    }

    // Increment views
    await sql`
      UPDATE pastes
      SET views = views + 1
      WHERE id = ${id}
    `

    const remaining_views = paste.max_views ? paste.max_views - paste.views - 1 : null

    return Response.json({
      content: paste.content,
      remaining_views,
      expires_at: expires_at ? expires_at.toISOString() : null,
    })
  } catch (error) {
    console.error('Error fetching paste:', error)
    return Response.json({ error: 'Internal server error' }, { status: 500 })
  }
}