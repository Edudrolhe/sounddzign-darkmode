
import Image from 'next/image'
import { features } from '@/data/features'
import styles from '@/styles/learn.module.css'

export default function Learn(){
  return (
    <div className={styles.wrap}>
      <div>
        <h2 className="section-title">O que você vai aprender?</h2>
        <ul className={styles.list} aria-label="Tópicos do curso">
          {features.map(f=> (
            <li key={f} className={styles.item}><span className={styles.dot}>●</span> {f}</li>
          ))}
        </ul>
      </div>
      <div className={styles.media}>
        <Image src="/assets/studio.png" alt="Ambiente de estúdio" width={900} height={600} style={{width:'100%',height:'auto',borderRadius:'12px'}} />
        <span aria-hidden className={styles.decoration}></span>
      </div>
    </div>
  )
}
