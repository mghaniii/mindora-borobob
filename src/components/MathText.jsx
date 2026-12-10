import katex from 'katex'
import 'katex/dist/katex.min.css'

const INLINE_MATH = /(\$[^$]+\$)/g

export function MathSpan({ tex }) {
  const html = katex.renderToString(tex, { throwOnError: false })
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}

function renderChunk(chunk, key) {
  const isMath = chunk.length > 2 && chunk.startsWith('$') && chunk.endsWith('$')
  if (!isMath) {
    return <span key={key}>{chunk}</span>
  }
  return <MathSpan key={key} tex={chunk.slice(1, -1)} />
}

export function MathText({ children, as: Tag = 'p', className = '' }) {
  const parts =
    typeof children === 'string' && children.includes('$')
      ? children.split(INLINE_MATH).filter(Boolean).map(renderChunk)
      : [children]

  return <Tag className={className}>{parts}</Tag>
}

export default MathText
