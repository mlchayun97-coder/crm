import { useState, type FormEvent } from 'react'
import type { ClientStatus, ProjectType } from '../types'

const PROJECT_TYPES: ProjectType[] = [
  'בנייה למגורים',
  'בנייה מסחרית',
  'שיפוצים',
  'תשתיות ועבודות עפר',
  'פרויקט ציבורי',
]

const inputClasses =
  'rounded-lg border border-gray-300 px-3 py-2 text-sm font-normal outline-none focus:border-navy-700 focus:ring-2 focus:ring-navy-700/20'

interface NewClientFormProps {
  onSubmit: (input: {
    company_name: string
    contact_name: string
    phone: string
    email: string
    project_type: ProjectType
    estimated_value: number | null
    status: ClientStatus
    notes: string
  }) => Promise<void>
}

export default function NewClientForm({ onSubmit }: NewClientFormProps) {
  const [companyName, setCompanyName] = useState('')
  const [contactName, setContactName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [projectType, setProjectType] = useState<ProjectType>(PROJECT_TYPES[0])
  const [estimatedValue, setEstimatedValue] = useState('')
  const [notes, setNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function reset() {
    setCompanyName('')
    setContactName('')
    setPhone('')
    setEmail('')
    setProjectType(PROJECT_TYPES[0])
    setEstimatedValue('')
    setNotes('')
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    try {
      await onSubmit({
        company_name: companyName,
        contact_name: contactName,
        phone,
        email,
        project_type: projectType,
        estimated_value: estimatedValue ? Number(estimatedValue) : null,
        status: 'הצעת מחיר',
        notes,
      })
      reset()
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="new-client" className="rounded-xl bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-lg font-bold text-navy-900">הוספת לקוח חדש</h2>
      <form className="grid grid-cols-1 gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
        <label className="flex flex-col gap-1 text-sm font-semibold text-navy-800">
          שם הלקוח / חברה
          <input
            required
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className={inputClasses}
            placeholder="לדוגמה: אלמוג נדל״ן בע״מ"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-semibold text-navy-800">
          איש קשר
          <input
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            className={inputClasses}
            placeholder="שם מלא"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-semibold text-navy-800">
          טלפון
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputClasses}
            placeholder="050-0000000"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-semibold text-navy-800">
          דוא״ל
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClasses}
            placeholder="name@example.com"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-semibold text-navy-800">
          סוג פרויקט
          <select
            value={projectType}
            onChange={(e) => setProjectType(e.target.value as ProjectType)}
            className={inputClasses}
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm font-semibold text-navy-800">
          שווי משוער (₪)
          <input
            type="number"
            value={estimatedValue}
            onChange={(e) => setEstimatedValue(e.target.value)}
            className={inputClasses}
            placeholder="1000000"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-semibold text-navy-800 md:col-span-2">
          הערות
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className={inputClasses}
            placeholder="פרטי המכרז, לוחות זמנים, אנשי קשר נוספים..."
          />
        </label>
        <div className="flex gap-3 md:col-span-2">
          <button
            type="submit"
            disabled={submitting}
            className="rounded-lg bg-gold-500 px-5 py-2 text-sm font-bold text-navy-900 transition hover:bg-gold-600 disabled:opacity-60"
          >
            {submitting ? 'שומר...' : 'שמירת לקוח'}
          </button>
          <button
            type="button"
            onClick={reset}
            className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-semibold text-navy-800 transition hover:bg-navy-100"
          >
            ניקוי
          </button>
        </div>
      </form>
    </section>
  )
}
