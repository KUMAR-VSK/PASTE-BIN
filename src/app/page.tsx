'use client'

import { useState } from 'react'

export default function Home() {
  const [content, setContent] = useState('')
  const [ttl, setTtl] = useState('')
  const [maxViews, setMaxViews] = useState('')
  const [url, setUrl] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const res = await fetch('/api/pastes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content,
        ttl_seconds: ttl ? parseInt(ttl) : undefined,
        max_views: maxViews ? parseInt(maxViews) : undefined,
      }),
    })
    if (res.ok) {
      const data = await res.json()
      setUrl(data.url)
    } else {
      alert('Error creating paste')
    }
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Create a Paste</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block">Content</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            className="w-full p-2 border"
          />
        </div>
        <div>
          <label className="block">TTL (seconds, optional)</label>
          <input
            type="number"
            value={ttl}
            onChange={(e) => setTtl(e.target.value)}
            min="1"
            className="p-2 border"
          />
        </div>
        <div>
          <label className="block">Max Views (optional)</label>
          <input
            type="number"
            value={maxViews}
            onChange={(e) => setMaxViews(e.target.value)}
            min="1"
            className="p-2 border"
          />
        </div>
        <button type="submit" className="bg-blue-500 text-white p-2">Create Paste</button>
      </form>
      {url && (
        <div className="mt-4">
          <p>Share this link: <a href={url} className="text-blue-500">{url}</a></p>
        </div>
      )}
    </div>
  )
}