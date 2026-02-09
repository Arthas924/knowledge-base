import Link from 'next/link'

interface Post {
  id: string
  title: string
  content: string
  tags?: string | null
  createdAt: string
  author: {
    name: string | null
  }
  published: boolean
}

export default function PostCard({ post }: { post: Post }) {
  return (
    <div className="border rounded-lg p-6 hover:shadow-lg transition-shadow bg-white dark:bg-gray-800">
      <Link href={`/posts/${post.id}`}>
        <h2 className="text-2xl font-bold mb-2 hover:text-blue-600">
          {post.title}
        </h2>
      </Link>

      <div className="flex gap-2 text-sm text-gray-600 mb-3">
        <span>作者: {post.author.name || '匿名'}</span>
        <span>•</span>
        <span>{new Date(post.createdAt).toLocaleDateString('zh-CN')}</span>
        {post.published && (
          <>
            <span>•</span>
            <span className="text-green-600">已发布</span>
          </>
        )}
      </div>

      {post.tags && (
        <div className="flex gap-2 mb-3">
          {post.tags.split(',').map((tag, i) => (
            <span
              key={i}
              className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded"
            >
              {tag.trim()}
            </span>
          ))}
        </div>
      )}

      <p className="text-gray-700 dark:text-gray-300 line-clamp-3">
        {post.content.substring(0, 200)}...
      </p>
    </div>
  )
}
