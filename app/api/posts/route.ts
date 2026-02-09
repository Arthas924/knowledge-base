import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const postSchema = z.object({
  title: z.string().min(1, "标题不能为空"),
  content: z.string().min(1, "内容不能为空"),
  tags: z.string().optional(),
  published: z.boolean().default(false),
})

// GET 获取文章列表
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const published = searchParams.get("published")
    const search = searchParams.get("search")

    const where: any = {}
    if (published === "true") {
      where.published = true
    }
    if (search) {
      where.OR = [
        { title: { contains: search } },
        { content: { contains: search } },
      ]
    }

    const posts = await prisma.post.findMany({
      where,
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
          }
        }
      },
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json(posts)
  } catch (error) {
    return NextResponse.json(
      { error: "获取文章失败" },
      { status: 500 }
    )
  }
}

// POST 创建文章
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json(
        { error: "未登录" },
        { status: 401 }
      )
    }

    const body = await request.json()
    const data = postSchema.parse(body)

    const post = await prisma.post.create({
      data: {
        ...data,
        authorId: session.user.id,
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          }
        }
      }
    })

    return NextResponse.json(post)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: "创建文章失败" },
      { status: 500 }
    )
  }
}
