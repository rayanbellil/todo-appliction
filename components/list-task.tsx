"use client"

import { useAppSelector, useAppDispatch } from "@/lib/hooks"
import { setFilter } from "@/lib/features/todoSlice"
import { Task } from "./task"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function ListTask() {
  const { todos, filter } = useAppSelector((state) => state.todos)
  const dispatch = useAppDispatch()

  const filteredTodos = todos.filter((todo) => {
    if (filter === "done") return todo.isDone
    if (filter === "notDone") return !todo.isDone
    return true
  })

  const completedCount = todos.filter((todo) => todo.isDone).length
  const totalCount = todos.length

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            Tasks
            <Badge variant="secondary">
              {completedCount}/{totalCount} completed
            </Badge>
          </CardTitle>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={filter === "all" ? "default" : "outline"}
              onClick={() => dispatch(setFilter("all"))}
            >
              All ({totalCount})
            </Button>
            <Button
              size="sm"
              variant={filter === "notDone" ? "default" : "outline"}
              onClick={() => dispatch(setFilter("notDone"))}
            >
              Active ({totalCount - completedCount})
            </Button>
            <Button
              size="sm"
              variant={filter === "done" ? "default" : "outline"}
              onClick={() => dispatch(setFilter("done"))}
            >
              Completed ({completedCount})
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {filteredTodos.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            {filter === "all" && "No tasks yet. Add one above!"}
            {filter === "done" && "No completed tasks yet."}
            {filter === "notDone" && "No active tasks. Great job!"}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredTodos.map((todo) => (
              <Task key={todo.id} todo={todo} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
