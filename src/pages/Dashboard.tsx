import ClientsPanel from '../components/ClientsPanel'
import NewClientForm from '../components/NewClientForm'
import ProjectsPanel from '../components/ProjectsPanel'
import Sidebar from '../components/Sidebar'
import StatsCards from '../components/StatsCards'
import TasksPanel from '../components/TasksPanel'
import Topbar from '../components/Topbar'
import { useClients } from '../hooks/useClients'
import { useProjects } from '../hooks/useProjects'
import { useTasks } from '../hooks/useTasks'

export default function Dashboard() {
  const { clients, addClient } = useClients()
  const { projects } = useProjects()
  const { tasks, toggleTask } = useTasks()

  return (
    <div className="min-h-screen bg-navy-100">
      <Topbar />
      <div className="flex">
        <Sidebar />
        <main id="dashboard" className="flex-1 space-y-6 p-6">
          <StatsCards clients={clients} projects={projects} />
          <ClientsPanel clients={clients} />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ProjectsPanel projects={projects} />
            <TasksPanel tasks={tasks} onToggle={toggleTask} />
          </div>
          <NewClientForm onSubmit={addClient} />
        </main>
      </div>
    </div>
  )
}
