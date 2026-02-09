'use client'

import { useState } from 'react'
import { addComment } from '@/app/actions'

interface CommentFormProps {
  postId: string
}

export default function CommentForm({ postId }: CommentFormProps) {
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const formData = new FormData()
    formData.append('content', content)

    const result = await addComment(postId, formData)

    if (result.error) {
      setError(result.error)
    } else {
      setContent('')
    }

    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6">
      <h3 className="text-lg font-semibold mb-3">发表评论</h3>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="写下你的评论..."
        className="w-full p-3 border rounded-lg min-h-[100px] dark:bg-gray-800 dark:border-gray-700"
        required
      />
      {error && <p className="text-red-600 mt-2">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="mt-3 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? '提交中...' : '提交评论'}
      </button>
    </form>
  )
}
