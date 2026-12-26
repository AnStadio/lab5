"use client"

import styles from './task.module.css';

const Task = ({ task , handleDelete, handleChange }) => {
    return (
        <div className={`${styles.task} ${task.isComplete ? styles.done : ''}`}>
            <p className={styles.text}>{task.text}</p>
            <input
                type="checkbox"
                className={styles.checkbox}
                checked={task.isComplete}
                onChange={() => handleChange(task.id, !task.isComplete)}
            />
            <button className={styles.deleteButton} onClick={() => handleDelete(task.id)}>Удалить</button>
        </div>
    )
}

export default Task;