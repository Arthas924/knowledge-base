import Navbar from '@/components/Navbar'
import PostCard from '@/components/PostCard'
import { prisma } from '@/lib/prisma'

async function getPosts() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    include: {
      author: {
        select: {
          name: true,
        }
      }
    },
    orderBy: { createdAt: 'desc' },
  })
  return posts
}

export default async function PostsPage() {
  const posts = await getPosts()

  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">文章列表</h1>

        {posts.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            暂无已发布的文章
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
