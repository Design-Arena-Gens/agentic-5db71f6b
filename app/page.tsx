'use client'

import { useState } from 'react'
import styles from './page.module.css'
import { topics } from './content/topics'

export default function Home() {
  const [selectedTopic, setSelectedTopic] = useState('intro')

  const currentContent = topics.find(t => t.id === selectedTopic)

  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <h1 className={styles.sidebarTitle}>CHIPS_</h1>
        <p className={styles.subtitle}>Complete Masterclass</p>

        <nav className={styles.nav}>
          {topics.map(topic => (
            <button
              key={topic.id}
              onClick={() => setSelectedTopic(topic.id)}
              className={`${styles.navItem} ${selectedTopic === topic.id ? styles.active : ''}`}
            >
              <span className={styles.bullet}>&gt;</span> {topic.title}
            </button>
          ))}
        </nav>

        <div className={styles.footer}>
          <p>━━━━━━━━━━━━</p>
          <p className={styles.footerText}>Master the silicon</p>
        </div>
      </aside>

      <main className={styles.main}>
        <article className={styles.article}>
          <h1 className={styles.title}>{currentContent?.title}</h1>
          <div className={styles.divider}>━━━━━━━━━━━━━━━━━━━━━━━━━━</div>

          <div className={styles.content}>
            {currentContent?.content.map((section, idx) => (
              <section key={idx} className={styles.section}>
                {section.heading && <h2 className={styles.heading}>{section.heading}</h2>}
                {section.text.map((paragraph, pIdx) => (
                  <p key={pIdx} className={styles.paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
          </div>
        </article>
      </main>
    </div>
  )
}
