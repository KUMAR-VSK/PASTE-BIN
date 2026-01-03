import { notFound } from 'next/navigation'

export default async function PastePage({ params }: { params: { id: string } }) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')
  const res = await fetch(`${baseUrl}/api/pastes/${params.id}`, {
    headers: process.env.TEST_MODE === '1' ? { 'x-test-now-ms': Date.now().toString() } : {},
  })

  if (!res.ok) {
    notFound()
  }

  const data = await res.json()

  return (
    <div className="container mx-auto p-4">
      <pre className="whitespace-pre-wrap bg-gray-50 p-4 rounded border">{data.content}</pre>
    </div>
  )
}