import styles from './task.module.css';

const AddTaskForm = ({ taskText, setTaskText, handleAdd }) => {
    return (
        <div className={styles.form}>
            <input
                type="text"
                placeholder="Задача"
                value={taskText}
                onChange={(e) => { setTaskText(e.target.value) }}
                className={styles.input}
            />
            <button onClick={handleAdd} className={styles.button}>Добавить</button>
        </div>
    );
}

export default AddTaskForm;