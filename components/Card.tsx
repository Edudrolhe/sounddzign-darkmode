
import styles from '@/styles/card.module.css'
import Image from 'next/image'

export default function Card({img,title,meta}:{img:string;title:string;meta:string}){
  return (
    <article className={styles.card}>
      <Image src={img} alt="" width={600} height={340} style={{width:'100%',height:'auto'}} />
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.meta}>{meta}</p>
      </div>
    </article>
  )
}
