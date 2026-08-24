export type ClientStatus =
  | 'הצעת מחיר'
  | 'בתכנון'
  | 'ממתין לאישור'
  | 'בביצוע'
  | 'בטיפול חוזר'
  | 'הושלם'

export type ProjectType =
  | 'בנייה למגורים'
  | 'בנייה מסחרית'
  | 'שיפוצים'
  | 'תשתיות ועבודות עפר'
  | 'פרויקט ציבורי'

export type ProjectStatus = 'בתכנון' | 'בביצוע' | 'לקראת מסירה' | 'הושלם' | 'מוקפא'

export interface Client {
  id: string
  company_name: string
  contact_name: string | null
  phone: string | null
  email: string | null
  project_type: ProjectType
  estimated_value: number | null
  status: ClientStatus
  notes: string | null
  created_at: string
}

export interface Project {
  id: string
  client_id: string | null
  name: string
  location: string | null
  progress_pct: number
  status: ProjectStatus
  created_at: string
}

export interface Task {
  id: string
  title: string
  due_at: string | null
  done: boolean
  client_id: string | null
  project_id: string | null
  created_at: string
}
