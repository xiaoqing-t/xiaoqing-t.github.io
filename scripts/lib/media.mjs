/**
 * 把笔记片段里的 mp4 改写成外部托管的绝对地址。
 *
 * 片段里继续写 media/xxx.mp4（和 poster、vtt 一样），构建期只有 mp4 被改写：
 * 海报和字幕仍从站点自己发，视频走 MEDIA_BASE，不进 Pages 产物。
 *
 * MEDIA_BASE 为空时原样返回，本地 dev 照旧读 public/media。
 */

/** 只认 src= / href= 指向 media/*.mp4 的写法，poster 和 vtt 不动 */
const MP4_REF = /(src|href)="media\/([^"]+\.mp4)"/g

export function mediaBase() {
  return (process.env.MEDIA_BASE ?? '').trim()
}

export function rewriteMediaUrls(html, base = mediaBase()) {
  if (!base) return html
  const prefix = base.endsWith('/') ? base : `${base}/`
  return html.replace(MP4_REF, (_, attr, name) => `${attr}="${prefix}${name}"`)
}
