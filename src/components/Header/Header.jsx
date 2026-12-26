import Link from 'next/link';
import styles from './header.module.css';

const Header = ({ page }) => {

    return (
        <header className={styles.mainHeader}>
            <p className={styles.logo}>
                TODO<span aria-hidden="true">•</span>{page}
            </p>

            <nav className={styles.nav}>
                <ul className={styles.navList}>
                    <li><Link href="/" className={styles.navLink}>Главная</Link></li>
                    <li><Link href="/about" className={styles.navLink}>О проекте</Link></li>
                    <li><Link href="/contact" className={styles.navLink}>Связаться</Link></li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;