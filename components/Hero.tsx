
import Image from 'next/image'
import Button from './Button'
import Container from './Container'
import styles from '@/styles/hero.module.css'

export default function Hero(){
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <Container>
        <div className={styles.wrap}>
          <div>
            <span className="badge">Sound Design Masterclass</span>
            <h1 id="hero-title" className={styles.title}>Aprenda a Arte do Sound Design</h1>
            <p style={{color:'var(--muted)',maxWidth:620}}>Domine técnicas de síntese, gravação e mixagem para produzir sons profissionais.</p>
            <div style={{display:'flex',gap:'12px',marginTop:'18px'}}>
              <Button as="a" href="#posts">Ver Aula Demo</Button>
              <Button variant="ghost" as="a" href="#conteudo-programatico">Conteúdo do Curso</Button>
            </div>
          </div>
          <div className={styles.panel} style={{position:'relative'}}>
            <Image src="/assets/hero.png" alt="Equipamentos de produção musical" width={900} height={600} priority style={{width:'100%',height:'auto',borderRadius:'12px'}} />
            <span aria-hidden style={{position:'absolute',inset:0,background:'radial-gradient(80% 60% at 30% 20%, rgba(0,0,0,.12), transparent)'}} />
          </div>
        </div>
      </Container>
    </section>
  )
}
