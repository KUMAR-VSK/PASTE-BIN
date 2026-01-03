import { sql } from '@vercel/postgres'

export async function createTable() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS pastes (
        id VARCHAR(36) PRIMARY KEY,
        content TEXT NOT NULL,
        ttl_seconds INTEGER,
        max_views INTEGER,
        created_at TIMESTAMP NOT NULL,
        expires_at TIMESTAMP,
        views INTEGER NOT NULL DEFAULT 0
      )
    `
    console.log('Table created or already exists')
  } catch (error) {
    console.error('Error creating table:', error)
  }
}