const COLORS: Record<string, string> = {
  'בביצוע': 'bg-tag-green-bg text-tag-green-fg',
  'הושלם': 'bg-tag-green-bg text-tag-green-fg',
  'בתכנון': 'bg-tag-blue-bg text-tag-blue-fg',
  'ממתין לאישור': 'bg-tag-orange-bg text-tag-orange-fg',
  'בטיפול חוזר': 'bg-tag-red-bg text-tag-red-fg',
  'מוקפא': 'bg-tag-red-bg text-tag-red-fg',
  'הצעת מחיר': 'bg-tag-gray-bg text-tag-gray-fg',
  'לקראת מסירה': 'bg-tag-orange-bg text-tag-orange-fg',
}

export default function StatusTag({ status }: { status: string }) {
  const classes = COLORS[status] ?? 'bg-tag-gray-bg text-tag-gray-fg'
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap ${classes}`}>
      {status}
    </span>
  )
}
