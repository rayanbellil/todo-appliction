"use client"

import { useState } from "react"
import { useAppDispatch } from "@/lib/hooks"
import { toggleTodo, editTodo, deleteTodo } from "@/lib/features/todoSlice"
import type { Todo } from "@/lib/features/todoSlice"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Edit2, Trash2, Check, X } from "lucide-react"

interface TaskProps {
  todo: Todo
}

export function Task({ todo }: TaskProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editDescription, setEditDescription] = useState(todo.description)
  const dispatch = useAppDispatch()

  const handleToggle = () => {
    dispatch(toggleTodo(todo.id))
  }

  const handleEdit = () => {
    if (editDescription.trim() && editDescription !== todo.description) {
      dispatch(editTodo({ id: todo.id, description: editDescription.trim() }))
    }
    setIsEditing(false)
  }

  const handleCancelEdit = () => {
    setEditDescription(todo.description)
    setIsEditing(false)
  }

  const handleDelete = () => {
    dispatch(deleteTodo(todo.id))
  }

  return (
    <Card className="mb-2">
      <CardContent className="pt-4">
        <div className="flex items-center gap-3">
          <Checkbox checked={todo.isDone} onCheckedChange={handleToggle} className="mt-1" />

          {isEditing ? (
            <div className="flex-1 flex gap-2">
              <Input
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleEdit()
                  if (e.key === "Escape") handleCancelEdit()
                }}
                className="flex-1"
                autoFocus
              />
              <Button size="sm" onClick={handleEdit} variant="outline">
                <Check className="h-4 w-4" />
              </Button>
              <Button size="sm" onClick={handleCancelEdit} variant="outline">
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <>
              <span className={`flex-1 ${todo.isDone ? "line-through text-muted-foreground" : ""}`}>
                {todo.description}
              </span>
              <div className="flex gap-1">
                <Button size="sm" variant="ghost" onClick={() => setIsEditing(true)} disabled={todo.isDone}>
                  <Edit2 className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleDelete}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
