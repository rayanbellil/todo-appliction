import { AddTask } from "@/components/add-task"
import { ListTask } from "@/components/list-task"

export default function Home() {
  return (
    <main className="container mx-auto max-w-4xl p-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-center mb-2">ToDo App</h1>
        <p className="text-muted-foreground text-center">Manage your tasks with Redux state management</p>
      </div>

      <AddTask />
      <ListTask />
    </main>
  )
}
