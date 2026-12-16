// 「学习笔记」区块：按书分组列出章节，上面带一个搜索和按书筛选。
//
// 书目结构在 public/notes.json —— 笔记页的侧边栏运行时读的也是这一份，
// 所以加一篇笔记只改那个 JSON，不用同时改这里。
// 章节本身还是 public/ 里的独立静态 HTML（写完就冻结，不用 React 重排）。
// 搜索除了标题和摘要，还查正文：全文索引由 scripts/search-index.mjs 在构建期生成，
// 第一次输入时才加载。

import { useEffect, useMemo, useState } from 'react'

import Section from './Section'
import Reveal from './Reveal'
import { books } from '../data/site'

const total = books.reduce((sum, book) => sum + book.notes.length, 0)

// 书卡先列这么多章，其余折起来，主页不会随章节数一直变长
const COLLAPSED = 4

type SearchEntry = { href: string; text: string }

/** 正文命中时截一段上下文；at 是命中位置 */
function excerpt(text: string, at: number, q: string) {
  const start = Math.max(0, at - 36)
  const end = Math.min(text.length, at + q.length + 56)
  return `${start > 0 ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`
}

export default function Notes() {
  const [query, setQuery] = useState('')
  const [bookId, setBookId] = useState('all')
  const [openBooks, setOpenBooks] = useState<string[]>([])

  function toggleBook(id: string) {
    setOpenBooks((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const q = query.trim().toLowerCase()

  const [index, setIndex] = useState<Map<string, string> | null>(null)
  const [indexLoading, setIndexLoading] = useState(false)

  // 全文索引只在第一次输入时拉一次（gzip 后约 240KB），之后走浏览器缓存
  useEffect(() => {
    if (!q || index || indexLoading) return
    setIndexLoading(true)
    fetch(`${import.meta.env.BASE_URL}search-index.json`)
      .then((res) => (res.ok ? (res.json() as Promise<SearchEntry[]>) : null))
      .then((entries) => setIndex(new Map((entries ?? []).map((entry) => [entry.href, entry.text]))))
      .catch(() => setIndex(new Map()))
      .finally(() => setIndexLoading(false))
  }, [q, index, indexLoading])

  // 先按书筛，再按关键词筛章；筛空的整本书直接不显示，免得留下一排「0 篇」
  const visible = useMemo(
    () =>
      books
        .filter((book) => bookId === 'all' || book.id === bookId)
        .map((book) => ({
          book,
          notes: q
            ? book.notes
                .map((note) => {
                  const inMeta = [note.title, note.desc, note.meta, book.title]
                    .join(' ')
                    .toLowerCase()
                    .includes(q)
                  const body = index?.get(note.href)
                  // 标题和摘要已经命中的不再截正文，免得每条都挂一段上下文
                  const at = inMeta || !body ? -1 : body.toLowerCase().indexOf(q)
                  return {
                    note,
                    matched: inMeta || at >= 0,
                    snippet: at >= 0 && body ? excerpt(body, at, q) : null,
                  }
                })
                .filter((entry) => entry.matched)
            : book.notes.map((note) => ({ note, matched: true, snippet: null })),
        }))
        .filter((group) => group.notes.length > 0),
    [q, bookId, index],
  )

  const shown = visible.reduce((sum, group) => sum + group.notes.length, 0)
  const filtering = q !== '' || bookId !== 'all'

  // 折叠章节留在 DOM 里，浏览器「在页面中查找」命中时自动展开对应书本
  useEffect(() => {
    const onBeforeMatch = (event: Event) => {
      if (!(event.target instanceof HTMLElement)) return
      const id = event.target.closest<HTMLElement>('li[data-book-id]')?.dataset.bookId
      if (!id) return
      setOpenBooks((prev) => (prev.includes(id) ? prev : [...prev, id]))
    }
    document.addEventListener('beforematch', onBeforeMatch)
    return () => document.removeEventListener('beforematch', onBeforeMatch)
  }, [])

  function clear() {
    setQuery('')
    setBookId('all')
  }

  return (
    <Section
      id="notes"
      num="05"
      title="学习笔记"
      en="WRITING"
      lead="读论文的方法、踩过的坑、做过的排查，都写在这里。同一主题的按阅读顺序编成书，从第一章往下读。"
    >
      <div className="notes-tools">
        <label className="notes-search">
          <span className="sr-only">搜索笔记</span>
          <svg className="search-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M11 11l3.2 3.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜标题、摘要或书名"
            autoComplete="off"
          />
        </label>

        <div className="notes-chips" role="group" aria-label="按书筛选">
          <button
            type="button"
            className="chip"
            aria-pressed={bookId === 'all'}
            onClick={() => setBookId('all')}
          >
            全部<span className="chip-n">{total}</span>
          </button>
          {books.map((book) => (
            <button
              key={book.id}
              type="button"
              className="chip"
              aria-pressed={bookId === book.id}
              onClick={() => setBookId(book.id)}
            >
              {book.title}
              <span className="chip-n">{book.notes.length}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 始终存在（而不是只在筛选时出现），读屏软件才会把结果数念出来 */}
      <p className="notes-status" role="status">
        {filtering
          ? `找到 ${shown} 篇${shown < total ? `（共 ${total} 篇）` : ''}${
              indexLoading ? ' · 全文索引加载中…' : ''
            }`
          : `共 ${books.length} 本书 · ${total} 篇笔记`}
      </p>

      <Reveal className="books">
        {visible.map(({ book, notes }) => {
          // 搜索或按书筛选时全展开，别把命中的章节藏在折叠下面
          const expanded = filtering || openBooks.includes(book.id)

          return (
            <article className="book-card card" key={book.id}>
              <header className="book-head">
                <div>
                  <p className="book-kicker">
                    书 · {String(books.indexOf(book) + 1).padStart(2, '0')}
                  </p>
                  <h3 className="book-title">{book.title}</h3>
                  <p className="book-tagline">{book.tagline}</p>
                </div>
                <span className="book-count">{notes.length} 篇</span>
              </header>

              <ol className="book-chapters" id={`chapters-${book.id}`}>
                {notes.map(({ note, snippet }) => {
                  const chapterIndex = book.notes.indexOf(note)
                  const hidden = !expanded && chapterIndex >= COLLAPSED
                  return (
                    <li
                      key={note.href}
                      data-book-id={book.id}
                      // React 只认布尔 hidden，服务端和客户端渲染一致；挂载后再由 ref 升级成 until-found
                      hidden={hidden || undefined}
                      ref={(el) => {
                        if (!el) return
                        // React 不认 hidden="until-found"，这里直接写原生属性
                        if (hidden) el.setAttribute('hidden', 'until-found')
                        else el.removeAttribute('hidden')
                      }}
                    >
                      <a href={note.href}>
                        <span className="chapter-num">
                          {String(chapterIndex + 1).padStart(2, '0')}
                        </span>
                        <span className="chapter-main">
                          <span className="chapter-title">{note.title}</span>
                          <span className="chapter-desc">{note.desc}</span>
                          {snippet && <span className="chapter-snippet">{snippet}</span>}
                        </span>
                        <span className="chapter-meta">{note.meta}</span>
                      </a>
                    </li>
                  )
                })}
              </ol>

              {!filtering && notes.length > COLLAPSED && (
                <button
                  type="button"
                  className="chapters-toggle"
                  aria-expanded={expanded}
                  aria-controls={`chapters-${book.id}`}
                  onClick={() => toggleBook(book.id)}
                >
                  {expanded ? '收起' : `展开其余 ${notes.length - COLLAPSED} 篇`}
                </button>
              )}
            </article>
          )
        })}

        {shown === 0 && (
          <div className="notes-empty card">
            <p>没有符合条件的笔记。</p>
            <button type="button" className="chip" onClick={clear}>
              清除筛选
            </button>
          </div>
        )}
      </Reveal>
    </Section>
  )
}
