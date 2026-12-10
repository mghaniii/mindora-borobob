import katex from 'katex'
import 'katex/dist/katex.min.css'

const INLINE_MATH = /(\$[^$]+\$)/g

function renderChunk(chunk, key) {
  const isMath = chunk.length > 2 && chunk.startsWith('$') && chunk.endsWith('$')
  if (!isMath) {
    return <span key={key}>{chunk}</span>
  }
  // throwOnError false: konten dari DB yang LaTeX-nya rusak tetap dirender, bukan merontokkan halaman
  const html = katex.renderToString(chunk.slice(1, -1), { throwOnError: false })
  return <span key={key} dangerouslySetInnerHTML={{ __html: html }} />
}

export function MathText({ children, as: Tag = 'p', className = '' }) {
  const parts =
    typeof children === 'string' && children.includes('$')
      ? children.split(INLINE_MATH).filter(Boolean).map(renderChunk)
      : [children]

  return <Tag className={className}>{parts}</Tag>
}

export default MathText
