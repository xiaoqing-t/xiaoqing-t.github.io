/**
 * 生成全文搜索索引 dist/search-index.json。
 *
 * 每篇笔记一条 { href, text }，text 是去掉注释、页内 style、脚本和标签之后的正文。
 * 首页搜索框第一次输入时才加载它（gzip 后约 240KB），所以体积大一点没关系。
 *
 * 用法：node scripts/search-index.mjs
 * 位置：build-notes 之后（dist 已存在）。
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const data = JSON.parse(readFileSync(join(root, 'public/notes.json'), 'utf8'))
const notes = data.books.flatMap((book) => book.notes)

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ', '#39': "'" }

/** 注释、页内 style、脚本和标签本身都不该进索引 */
function plainText(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(amp|lt|gt|quot|nbsp|#39);/g, (_, name) => ENTITIES[name])
    .replace(/\s+/g, ' ')
    .trim()
}

const index = []
for (const note of notes) {
  // 普通笔记的正文在 notes/ 片段里；两张交互图仍在 public/ 原样提供
  const source = ['notes', 'public']
    .map((dir) => join(root, dir, note.href))
    .find((path) => existsSync(path))
  if (!source) continue
  index.push({ href: note.href, text: plainText(readFileSync(source, 'utf8')) })
}

const json = JSON.stringify(index)
writeFileSync(join(dist, 'search-index.json'), `${json}\n`)

console.log(`[search-index] ${index.length} 篇，${(Buffer.byteLength(json) / 1024).toFixed(0)} KB`)
