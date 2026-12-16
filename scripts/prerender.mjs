/**
 * 构建期预渲染首页：把 <App /> 渲染成 HTML 塞进 dist/index.html 的 #root。
 *
 * 这样爬虫、社交预览和关掉 JS 的场景都能直接读到内容，浏览器端再由
 * src/main.tsx 水合（接上已有的 DOM，而不是从头渲染）。
 *
 * 用法：node scripts/prerender.mjs
 * 位置：vite build 之后（dist/index.html 已存在）。
 *
 * 为什么用 createServer + ssrLoadModule，而不是再跑一次 `vite build --ssr`：
 * 本地 Windows 的 vite build 会在渲染 chunks 阶段原生崩溃，多一次构建就多一个崩溃点；
 * 开发服务器在本地和 CI 上都稳，源码直接走 Vite 的 SSR 转换。
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const htmlPath = join(root, 'dist', 'index.html')

if (!existsSync(htmlPath)) {
  console.error('[prerender] 找不到 dist/index.html —— 请先跑 vite build')
  process.exit(1)
}

const server = await createServer({
  root,
  appType: 'custom',
  logLevel: 'warn',
  server: { middlewareMode: true },
})

let appHtml
try {
  const { renderApp } = await server.ssrLoadModule('/src/entry-server.tsx')
  appHtml = renderApp()
} finally {
  await server.close()
}

let html = readFileSync(htmlPath, 'utf8')
const emptyRoot = '<div id="root"></div>'

if (!html.includes(emptyRoot)) {
  console.error('[prerender] dist/index.html 里没有空的 <div id="root"></div>，跳过预渲染')
  process.exit(1)
}

// 用函数替换：appHtml 里可能有 $& 这类会被当成替换模式的字符
html = html.replace(emptyRoot, () => `<div id="root">${appHtml}</div>`)

writeFileSync(htmlPath, html)

console.log(`[prerender] 首页已预渲染 ${(appHtml.length / 1024).toFixed(1)} KB`)
