import DOMPurify from 'dompurify'

export function sanitizeHtml(html: string): string {
  const fragment = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [
      'p',
      'div',
      'span',
      'br',
      'strong',
      'b',
      'em',
      'i',
      'u',
      's',
      'h1',
      'h2',
      'h3',
      'h4',
      'h5',
      'h6',
      'ul',
      'ol',
      'li',
      'blockquote',
      'pre',
      'code',
      'a'
    ],
    ALLOWED_ATTR: ['href', 'title', 'class', 'style'],
    ALLOW_DATA_ATTR: false,
    ALLOW_ARIA_ATTR: false,
    RETURN_DOM_FRAGMENT: true
  })

  if (!fragment) return ''

  fragment.querySelectorAll<HTMLElement>('[style]').forEach((element) => {
    const alignment = element.style.textAlign
    element.removeAttribute('style')
    if (['left', 'center', 'right', 'justify'].includes(alignment)) {
      element.style.textAlign = alignment
    }
  })

  fragment.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((link) => {
    try {
      const url = new URL(link.getAttribute('href') || '', document.baseURI)
      if (!['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol)) {
        link.removeAttribute('href')
      }
    } catch {
      link.removeAttribute('href')
    }
  })

  const container = document.createElement('div')
  container.append(fragment)
  return container.innerHTML
}
