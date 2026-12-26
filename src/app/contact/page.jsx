import styles from './page.module.css';

const ContactPage = () => {
    return (
        <div className={styles.page}>
            <h1 className={styles.title}>Связаться с нами</h1>
            <div className={styles.card}>
                <h2>Форма обратной связи</h2>
                <input type="text" placeholder="Ваше имя" className={styles.input} />
                <input type="email" placeholder="E-mail" className={styles.input} />
                <textarea placeholder="Сообщение" className={`${styles.input} ${styles.textarea}`} />
                <button className={styles.button}>Отправить</button>
            </div>
        </div>
    )
}

export default ContactPage;
