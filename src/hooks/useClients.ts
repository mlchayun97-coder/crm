import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Client } from '../types'

export interface ClientWithProjects extends Client {
  projects: { name: string; location: string | null }[]
}

export function useClients() {
  const [clients, setClients] = useState<ClientWithProjects[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refetch = useCallback(async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('clients')
      .select('*, projects(name, location)')
      .order('created_at', { ascending: false })
    if (error) setError(error.message)
    else setClients(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    refetch()
  }, [refetch])

  async function addClient(input: Omit<Client, 'id' | 'created_at'>) {
    const { error } = await supabase.from('clients').insert(input)
    if (error) throw error
    await refetch()
  }

  return { clients, loading, error, refetch, addClient }
}
