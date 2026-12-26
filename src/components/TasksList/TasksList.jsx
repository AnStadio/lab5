"use client"

import Task from '../Task/Task';
import styles from './taskList.module.css';

const TasksList = ({ tasksList, handleDelete, handleChange}) => {
    return (
        <div className={styles.list}>
            {
                tasksList.length ? tasksList.map((task) => {
                    return (
                        <Task
                            key={task.id}
                            task={task}
                            handleDelete={handleDelete}
                            handleChange={handleChange}
                        />
                    )
                }) : <p className={styles.empty}>Задач нет!</p>
            }
        </div>
    )
}

export default TasksList;