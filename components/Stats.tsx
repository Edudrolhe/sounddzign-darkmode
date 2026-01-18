
import styles from '@/styles/stats.module.css'

export default function Stats(){
  return (
    <div className={styles.wrap} role="list">
      <div className={styles.card} role="listitem" aria-label="23 mil estudantes">
        <div style={{fontSize:'2rem'}}>🎓</div>
        <div>
          <div className={styles.value}>23.000+</div>
          <div className={styles.label}>Estudantes</div>
        </div>
      </div>
      <div className={styles.card} role="listitem" aria-label="26 horas de conteúdo">
        <div style={{fontSize:'2rem'}}>🎬</div>
        <div>
          <div className={styles.value}>26 hrs</div>
          <div className={styles.label}>Conteúdo em Vídeo</div>
        </div>
      </div>
    </div>
  )
}
