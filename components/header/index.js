import React from 'react'
import Link from 'next/link'
import styles from './style.module.css'
import { Linkedin } from 'lucide-react'
function Header() {
  return (
    <header className={styles.header}>
        <Link href='/' className={styles.logo}>
        <span>BLOG</span>
        </Link>
        <Link href="https://github.com/BerkErkoyuncu96" target='_blank'>
            About
        </Link>
        <a
      href="https://tr.linkedin.com/in/berk-erkoyuncu-8394b6223"
      rel="noopener noreferrer"
    >
      <Linkedin size={32} color="#0077B5" />
    </a>
    </header>
  )
}

export default Header