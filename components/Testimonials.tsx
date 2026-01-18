
import Image from 'next/image'
import { testimonials } from '@/data/testimonials'
import styles from '@/styles/testimonials.module.css'

export default function Testimonials(){
  return (
    <section aria-labelledby="depo-title" id="depoimentos">
      <h2 id="depo-title" className="section-title">O que dizem nossos alunos?</h2>
      <div className={styles.grid}>
        {testimonials.map(t => (
          <figure key={t.id} className={styles.card}>
            <div className={styles.header}>
              <Image src={t.avatar} alt="" width={50} height={50} style={{borderRadius:'50%'}} />
              <figcaption className={styles.name}>{t.name}</figcaption>
            </div>
            <blockquote className={styles.txt}>{t.text}</blockquote>
          </figure>
        ))}
      </div>
    </section>
  )
}
