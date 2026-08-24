import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Task } from '../types'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refetch = useCallback(async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('due_at', { ascending: true, nullsFirst: false })
    if (error) setError(error.message)
    else setTasks(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    refetch()
  }, [refetch])

  async function toggleTask(id: string, done: boolean) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done } : t)))
    const { error } = await supabase.from('tasks').update({ done }).eq('id', id)
    if (error) {
      setError(error.message)
      await refetch()
    }
  }

  return { tasks, loading, error, refetch, toggleTask }
}
