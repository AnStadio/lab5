"use client"

import { useState } from "react";
import styles from "./page.module.css";

import TasksList from "@/components/TasksList/TasksList";
import AddTaskForm from "@/components/AddTaskForm/AddTaskForm";

const initialTasks = [
  {
    id: crypto.randomUUID(),
    text: "Первая задача",
    isComplete: false
  },
  {
    id: crypto.randomUUID(),
    text: "Вторая задача",
    isComplete: true
  },
  {
    id: crypto.randomUUID(),
    text: "Третья задача",
    isComplete: false
  }
]

export default function Home() {
  const [taskText, setTaskText] = useState("");
  const [tasksList, setTasksList] = useState(initialTasks);

  const handleDelete = (deletedId) => {
    setTasksList(tasksList.filter((t) => deletedId !== t.id))
  }

  const handleChange = (elementId, isComplete) => {
    setTasksList(tasksList.map((t) => {
      if (t.id != elementId) return t;

      return { ...t, isComplete }
    }))
  }

  const handleAdd = () => {
    if (!taskText || !taskText.trim().length) return;

    setTasksList((prev) => ([...prev, { id: crypto.randomUUID(), text: taskText, isComplete: false }]))

    setTaskText("");
  }



  return (
    <>
      <main className={styles.page}>
        <h1 className={styles.title}>
          <span className={styles.subtitle}>TODO</span>
          Список задач
        </h1>

        <TasksList
          tasksList={tasksList}
          handleDelete={handleDelete}
          handleChange={handleChange}
        />

        <p className={styles.preview}>Ввод: {taskText}</p>

        <AddTaskForm 
          taskText={taskText}
          setTaskText={setTaskText}
          handleAdd={handleAdd}
        />
      </main>
    </>
  );
}
