'use client'

import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'

export default function Navbar() {
  const { data: session, status } = useSession()

  return (
    <nav className="border-b bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          知识库
        </Link>

        <div className="flex gap-4 items-center">
          <Link href="/" className="hover:text-gray-600">
            首页
          </Link>
          <Link href="/posts" className="hover:text-gray-600">
            文章列表
          </Link>

          {status === 'loading' ? (
            <span>加载中...</span>
          ) : session ? (
            <>
              <Link href="/posts/new" className="hover:text-gray-600">
                写文章
              </Link>
              <span className="text-sm text-gray-600">
                {session.user.name}
              </span>
              <button
                onClick={() => signOut()}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
              >
                退出
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                登录
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-50"
              >
                注册
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
