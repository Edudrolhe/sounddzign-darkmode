
import Card from './Card'
import { posts } from '@/data/posts'
import styles from '@/styles/posts.module.css'
import Button from './Button'

export default function Posts(){
  return (<>
    <div className={styles.header}><h2 className="section-title">Últimos Posts</h2></div>
    <div className={styles.grid}>
      {posts.map(p => (
        <div key={p.id} className={styles.item}>
          <span className={styles.tag}>{p.tag}</span>
          <Card img={p.img} title={p.title} meta="Leitura rápida · 5–7 min" />
        </div>
      ))}
    </div>
    <div className={styles.actions}><Button as='a' href='#conteudo-programatico' variant='dark'>Ver todos</Button></div>
  </>)
}
