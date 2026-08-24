# CRM — אבני דרך בנייה

מערכת ניהול לקוחות ופרויקטים לחברת בנייה. React + TypeScript + Tailwind CSS בצד הלקוח, Supabase (Postgres + Auth) בצד השרת.

## הרצה מקומית

```bash
npm install
cp .env.example .env   # מלאו VITE_SUPABASE_URL ו-VITE_SUPABASE_PUBLISHABLE_KEY
npm run dev
```

ההתחברות למערכת מתבצעת מול Supabase Auth (אימייל + סיסמה).

## מבנה בסיס הנתונים

הסכימה מוגדרת ב-`supabase/migrations/`. שלוש טבלאות עיקריות, כולן עם Row Level Security המאפשר גישה למשתמשים מחוברים (`authenticated`) בלבד:

- `clients` — לקוחות/לידים
- `projects` — פרויקטי בנייה, מקושרים ללקוח
- `tasks` — משימות יומיות, מקושרות (אופציונלית) ללקוח/פרויקט

לפריסת שינויי סכימה על הפרויקט המקושר:

```bash
supabase link --project-ref <ref>
supabase db push --linked
```

## סטאק

Vite · React 19 · TypeScript · Tailwind CSS v4 · React Router · Supabase (`@supabase/supabase-js`)
