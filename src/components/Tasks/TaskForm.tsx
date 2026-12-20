import { useState } from "react"
import type { ChangeEvent } from "react"

type TaskFormProps = {
  onAdd: (text: string) => void
}

function TaskForm({ onAdd }: TaskFormProps) {
  const [text, setText] = useState<string>("")

  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setText(e.target.value)
  }

  const handleSubmit = (): void => {
    onAdd(text)
    setText("")
  }

  return (
    <div>
      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Введите новую задачу"
      />
      <button onClick={handleSubmit}>Добавить</button>
    </div>
  )
}

export default TaskForm
