import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import CommentList from '@/components/CommentList'
import CommentForm from '@/components/CommentForm'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import DeleteButton from './delete-button'

async function getPost(id: string) {
  const post = await prisma.post.findUnique({
    where: { id },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          email: true,
        }
      },
      comments: {
        include: {
          author: {
            select: {
              name: true,
            }
          }
        },
        orderBy: { createdAt: 'desc' }
      }
    }
  })
  return post
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const post = await getPost(id)
  const session = await getServerSession(authOptions)

  if (!post) {
    notFound()
  }

  const isAuthor = session?.user?.id === post.authorId

  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <article>
          <h1 className="text-4xl font-bold mb-4">{post.title}</h1>

          <div className="flex gap-4 text-gray-600 mb-6">
            <span>作者: {post.author.name || '匿名'}</span>
            <span>•</span>
            <span>{new Date(post.createdAt).toLocaleString('zh-CN')}</span>
            {post.tags && (
              <>
                <span>•</span>
                <span>{post.tags}</span>
              </>
            )}
          </div>

          {post.tags && (
            <div className="flex gap-2 mb-6">
              {post.tags.split(',').map((tag, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded"
                >
                  {tag.trim()}
                </span>
              ))}
            </div>
          )}

          <div className="prose max-w-none mb-8">
            <div className="whitespace-pre-wrap">{post.content}</div>
          </div>

          {isAuthor && (
            <div className="flex gap-4 mb-8">
              <a
                href={`/posts/${post.id}/edit`}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                编辑
              </a>
              <DeleteButton postId={post.id} />
            </div>
          )}
        </article>

        <section>
          <h2 className="text-2xl font-bold mb-4">评论</h2>
          <CommentList comments={post.comments} />
          <CommentForm postId={post.id} />
        </section>
      </main>
    </>
  )
}
