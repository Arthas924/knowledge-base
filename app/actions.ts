'use server'

import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { z } from 'zod'

const postSchema = z.object({
  title: z.string().min(1, '标题不能为空'),
  content: z.string().min(1, '内容不能为空'),
  tags: z.string().optional(),
  published: z.boolean().default(false),
})

export async function createPost(formData: FormData) {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    return { error: '未登录' }
  }

  const data = postSchema.safeParse({
    title: formData.get('title'),
    content: formData.get('content'),
    tags: formData.get('tags'),
    published: formData.get('published') === 'true',
  })

  if (!data.success) {
    return { error: data.error.errors[0].message }
  }

  try {
    const post = await prisma.post.create({
      data: {
        ...data.data,
        authorId: session.user.id,
      },
    })

    revalidatePath('/')
    revalidatePath('/posts')
    return { success: true, post }
  } catch (error) {
    return { error: '创建失败' }
  }
}

export async function updatePost(id: string, formData: FormData) {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    return { error: '未登录' }
  }

  const post = await prisma.post.findUnique({
    where: { id },
  })

  if (!post || post.authorId !== session.user.id) {
    return { error: '无权限修改' }
  }

  const data = postSchema.safeParse({
    title: formData.get('title'),
    content: formData.get('content'),
    tags: formData.get('tags'),
    published: formData.get('published') === 'true',
  })

  if (!data.success) {
    return { error: data.error.errors[0].message }
  }

  try {
    const updatedPost = await prisma.post.update({
      where: { id },
      data: data.data,
    })

    revalidatePath('/')
    revalidatePath('/posts')
    revalidatePath(`/posts/${id}`)
    return { success: true, post: updatedPost }
  } catch (error) {
    return { error: '更新失败' }
  }
}

export async function deletePost(id: string) {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    return { error: '未登录' }
  }

  const post = await prisma.post.findUnique({
    where: { id },
  })

  if (!post || post.authorId !== session.user.id) {
    return { error: '无权限删除' }
  }

  try {
    await prisma.post.delete({
      where: { id },
    })

    revalidatePath('/')
    revalidatePath('/posts')
    return { success: true }
  } catch (error) {
    return { error: '删除失败' }
  }
}

export async function addComment(postId: string, formData: FormData) {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    return { error: '未登录' }
  }

  const content = formData.get('content')

  if (!content || typeof content !== 'string') {
    return { error: '评论内容不能为空' }
  }

  try {
    const comment = await prisma.comment.create({
      data: {
        content,
        postId,
        authorId: session.user.id,
      },
      include: {
        author: {
          select: {
            name: true,
          }
        }
      }
    })

    revalidatePath(`/posts/${postId}`)
    return { success: true, comment }
  } catch (error) {
    return { error: '评论失败' }
  }
}
