// 服务端入口：只给 scripts/prerender.mjs 用，把首页渲染成一段 HTML 字符串。
//
// 浏览器端入口是 src/main.tsx；这个文件不会被打进线上产物。

import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'

import App from './App'

export function renderApp() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
