import { writeFileSync } from 'node:fs'

const [url, width, height, seek, out] = process.argv.slice(2)
const list = await (await fetch('http://127.0.0.1:9335/json/list')).json()
const target = list.find((t) => t.type === 'page')
const ws = new WebSocket(target.webSocketDebuggerUrl)
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej })
let id = 0
const pending = new Map()
ws.onmessage = (e) => {
  const m = JSON.parse(e.data)
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id) }
}
const send = (method, params = {}) => new Promise((r) => {
  const i = ++id
  pending.set(i, r)
  ws.send(JSON.stringify({ id: i, method, params }))
})
const evalJs = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
  return r.result?.result?.value
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

await send('Page.enable')
await send('Runtime.enable')
await send('Emulation.setDeviceMetricsOverride', {
  width: Number(width),
  height: Number(height),
  deviceScaleFactor: 1,
  mobile: false,
})
await send('Page.navigate', { url })
await wait(2600)
await evalJs(`(() => {
  const f = document.querySelector('.hero-motion iframe');
  const flow = f && f.contentWindow && f.contentWindow.__particleFlow;
  if (flow) flow.seek(${Number(seek)});
  return !!flow;
})()`)
await wait(500)
const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false })
writeFileSync(out, Buffer.from(shot.result.data, 'base64'))
console.log(JSON.stringify(await evalJs(`({
  inner: [innerWidth, innerHeight],
  hero: (() => { const r = document.querySelector('.hero')?.getBoundingClientRect(); return r && [Math.round(r.top), Math.round(r.height)] })(),
  aside: (() => { const r = document.querySelector('.hero-aside')?.getBoundingClientRect(); return r && [Math.round(r.top), Math.round(r.height)] })(),
  flow: (() => { const f = document.querySelector('.hero-motion iframe')?.contentWindow?.__particleFlow; return f && { ...f.size, wide: f.layout.wide, cy: Math.round(f.layout.cy), cards: f.layout.cards.map(c => [Math.round(c.x), Math.round(c.y)]) } })()
})`), null, 2))
ws.close()