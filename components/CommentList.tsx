interface Comment {
  id: string
  content: string
  createdAt: string
  author: {
    name: string | null
  }
}

interface CommentListProps {
  comments: Comment[]
}

export default function CommentList({ comments }: CommentListProps) {
  if (comments.length === 0) {
    return (
      <div className="text-center text-gray-500 py-8">
        暂无评论，快来发表第一条评论吧！
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <div
          key={comment.id}
          className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
        >
          <div className="flex justify-between items-start mb-2">
            <span className="font-semibold">
              {comment.author.name || '匿名'}
            </span>
            <span className="text-sm text-gray-500">
              {new Date(comment.createdAt).toLocaleString('zh-CN')}
            </span>
          </div>
          <p className="text-gray-700 dark:text-gray-300">{comment.content}</p>
        </div>
      ))}
    </div>
  )
}
