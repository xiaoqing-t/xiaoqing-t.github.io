// 首屏：顶部粒子横幅 + 左侧大标题（衬线，斜体棕色强调）+ 右侧关注 / 现在 / 荣誉三块。
// 内容来自 src/data/site.tsx 的 hero 与 focus。

import { useEffect, useRef, useState } from 'react'

import { hero, focus } from '../data/site'

export default function Hero() {
  const motionFrame = useRef<HTMLIFrameElement>(null)
  const [motionReady, setMotionReady] = useState(false)

  // 粒子动画是纯装饰的独立文档：等首屏文字先画出来、浏览器空闲了再加载，别跟 LCP 抢资源
  useEffect(() => {
    let cancel: () => void
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(() => setMotionReady(true), { timeout: 1500 })
      cancel = () => window.cancelIdleCallback(id)
    } else {
      const id = window.setTimeout(() => setMotionReady(true), 200)
      cancel = () => window.clearTimeout(id)
    }
    return cancel
  }, [])

  useEffect(() => {
    const frame = motionFrame.current
    if (!frame) return

    let visible = true
    const post = (kind: 'play' | 'pause') => {
      frame.contentWindow?.postMessage(`learning-flow:${kind}`, location.origin)
    }
    const onLoad = () => post(visible ? 'play' : 'pause')
    frame.addEventListener('load', onLoad)

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      post(visible ? 'play' : 'pause')
    }, { threshold: 0.01 })
    observer.observe(frame)

    return () => {
      observer.disconnect()
      frame.removeEventListener('load', onLoad)
    }
  }, [motionReady])

  return (
    // id="top" 是给导航栏左上角姓名用的锚点
    <header className="hero" id="top">
      {/* 纯装饰的背景层，对读屏软件隐藏 */}
      <div className="hero-bg" aria-hidden="true" />

      <div className="hero-motion" aria-hidden="true">
        {motionReady && (
          <iframe
            ref={motionFrame}
            src={`${import.meta.env.BASE_URL}lab/keep-learning.html?embed=1&layout=hero`}
            title="keep learning 粒子动画"
            tabIndex={-1}
          />
        )}
      </div>

      <div className="hero-inner">
        <div className="hero-main">
          <p className="hero-eyebrow">{hero.eyebrow}</p>

          <h1 className="hero-title">
            {hero.titleLead}
            {/* 中间那段用衬线斜体 + 棕色 */}
            <em className="accent">{hero.titleAccent}</em>
            {hero.titleTail}
          </h1>

          <p className="hero-sub">
            {hero.subLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>

          <div className="hero-actions">
            {hero.actions.map((action) => (
              <a
                key={action.href}
                href={action.href}
                className={action.primary ? 'btn btn-primary' : 'btn btn-ghost'}
              >
                {action.label}
              </a>
            ))}
          </div>
        </div>

        <aside className="hero-aside" aria-label="简介与现状">
          <div className="hero-fact">
            <p className="fact-label">关注 · FOCUS</p>
            <p className="fact-body">{focus.focus}</p>
          </div>
          <div className="hero-fact">
            <p className="fact-label">现在 · CURRENTLY</p>
            <p className="fact-body">{focus.currently}</p>
          </div>
          <div className="hero-fact">
            <p className="fact-label">荣誉 · HONORS</p>
            <ul className="fact-badges">
              {focus.honors.map((h) => (
                <li key={h} className="fact-badge">
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </header>
  )
}
