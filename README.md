# 知识库 - Next.js 全栈学习项目

一个使用 Next.js 15 构建的个人知识库系统，涵盖现代全栈开发的核心技术。

## 技术栈

### 前端
- **Next.js 15** - React 框架（App Router）
- **TypeScript** - 类型安全
- **Tailwind CSS** - 样式框架
- **React 19** - UI 库

### 后端
- **Next.js API Routes** - RESTful API
- **Prisma** - ORM
- **SQLite** - 开发数据库
- **NextAuth.js** - 身份认证
- **bcryptjs** - 密码加密
- **Zod** - 数据验证

### 特性
- Server Actions（服务端动作）
- Server Components（服务端组件）
- Client Components（客户端组件）
- 数据库迁移和种子数据
- 表单验证
- 会话管理

## 项目结构

```
knowledge-base/
├── app/                      # Next.js App Router
│   ├── actions.ts           # Server Actions
│   ├── layout.tsx           # 根布局
│   ├── page.tsx             # 首页
│   ├── login/               # 登录页面
│   ├── register/            # 注册页面
│   ├── posts/               # 文章相关页面
│   │   ├── page.tsx         # 文章列表
│   │   ├── new/             # 创建文章
│   │   └── [id]/            # 文章详情、编辑
│   └── api/                 # API 路由
│       ├── auth/            # NextAuth 认证
│       ├── register/        # 用户注册
│       └── posts/           # 文章 CRUD API
├── components/              # React 组件
│   ├── Navbar.tsx
│   ├── PostCard.tsx
│   ├── CommentForm.tsx
│   └── CommentList.tsx
├── lib/                     # 工具函数
│   ├── prisma.ts           # Prisma 客户端
│   └── auth.ts             # NextAuth 配置
├── prisma/
│   └── schema.prisma       # 数据库模型
└── types/                   # TypeScript 类型定义
```

## 功能特性

### 用户功能
- 用户注册和登录
- 会话管理
- 权限控制

### 文章功能
- 创建文章（支持草稿）
- 编辑文章
- 删除文章
- 发布/取消发布
- 文章列表
- 文章详情
- 标签系统

### 评论功能
- 发表评论
- 查看评论列表

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 设置环境变量

创建 `.env` 文件：

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key
```

生成 `NEXTAUTH_SECRET`：

```bash
openssl rand -base64 32
```

### 3. 初始化数据库

```bash
npx prisma generate
npx prisma db push
```

### 4. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

## 学习要点

### 1. Next.js App Router
- 文件系统路由
- 布局和模板
- 并行路由和拦截路由（可扩展）

### 2. 服务端组件 vs 客户端组件
- 何时使用服务端组件
- 何时使用客户端组件
- 'use client' 指令

### 3. 数据获取
- 服务端数据获取
- 客户端数据获取
- 缓存和重新验证

### 4. Server Actions
- 定义 Server Actions
- 表单处理
- 数据库操作
- 重新验证缓存

### 5. API Routes
- RESTful API 设计
- 请求处理
- 错误处理

### 6. 数据库操作
- Prisma Schema
- 数据迁移
- CRUD 操作
- 关系查询

### 7. 身份认证
- NextAuth.js 配置
- 会话管理
- 权限控制

### 8. 表单处理
- 客户端表单
- Server Actions 表单
- 数据验证（Zod）

## 扩展功能建议

- [ ] 富文本编辑器
- [ ] 图片上传
- [ ] 搜索功能
- [ ] 用户个人页面
- [ ] 文章点赞/收藏
- [ ] Markdown 支持
- [ ] 代码高亮
- [ ] 邮件通知
- [ ] SEO 优化
- [ ] 单元测试

## 部署

### Vercel

```bash
npm run build
vercel --prod
```

### Docker

```bash
docker build -t knowledge-base .
docker run -p 3000:3000 knowledge-base
```

## 常用命令

```bash
# 开发
npm run dev

# 构建
npm run build

# 生产运行
npm run start

# 代码检查
npm run lint

# 数据库相关
npx prisma generate     # 生成 Prisma Client
npx prisma db push      # 推送 schema 到数据库
npx prisma studio       # 打开 Prisma Studio
npx prisma migrate dev  # 创建迁移
```

## 许可证

MIT
