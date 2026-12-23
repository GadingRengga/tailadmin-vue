export interface CsvColumn {
  key: string
  label: string
}

function escapeCsvCell(value: unknown): string {
  const raw = value === null || value === undefined ? '' : String(value)
  let contentStart = 0

  while (
    contentStart < raw.length &&
    (raw.charCodeAt(contentStart) <= 31 || /\s/.test(raw.charAt(contentStart)))
  ) {
    contentStart += 1
  }

  const str = typeof value === 'string' && /^[=+@-]/.test(raw.slice(contentStart))
    ? `'${raw}`
    : raw

  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

export function toCsvString(columns: CsvColumn[], rows: Record<string, any>[]): string {
  const header = columns.map((c) => escapeCsvCell(c.label)).join(',')
  const body = rows.map((row) => columns.map((c) => escapeCsvCell(row[c.key])).join(','))
  return [header, ...body].join('\n')
}

export function downloadCsv(filename: string, columns: CsvColumn[], rows: Record<string, any>[]) {
  const csv = toCsvString(columns, rows)
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', filename.endsWith('.csv') ? filename : `${filename}.csv`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
