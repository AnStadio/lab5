import styles from './page.module.css';

const AboutPage = () => {
    return (
        <div className={styles.page}>
            <h1 className={styles.title}>О проекте</h1>
            <div className={styles.card}>
                <p>Страница о проекте</p>
                <p>
                    Учебное приложение для управления задачами на Next.js:
                    добавление, отметка выполнения и удаление задач.
                </p>
            </div>
        </div>
    )
}

export default AboutPage;
