import Navbar from '@/components/Navbar'
import PostCard from '@/components/PostCard'
import { prisma } from '@/lib/prisma'

async function getPosts() {
  const posts = await prisma.post.findMany({
    include: {
      author: {
        select: {
          name: true,
        }
      }
    },
    orderBy: { createdAt: 'desc' },
    take: 10,
  })
  return posts
}

export default async function HomePage() {
  const posts = await getPosts()

  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">欢迎来到知识库</h1>
          <p className="text-gray-600">
            这是一个使用 Next.js 构建的全栈学习项目
          </p>
        </div>

        <h2 className="text-2xl font-semibold mb-4">最新文章</h2>

        {posts.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            暂无文章，快来创建第一篇吧！
          </div>
        ) : (
          <div className="grid gap-6">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </main>
    </>
  )
}
