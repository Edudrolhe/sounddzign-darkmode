
import Container from './Container'
import styles from '@/styles/footer.module.css'
import Link from 'next/link'

export default function Footer(){
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.wrap}>
          <div>
            <div className={styles.brand}>SoundDUZign</div>
            <p className={styles.sub}>Curso e conteúdo sobre produção musical.</p>
            <div style={{display:'flex',gap:'10px',marginTop:'10px'}} aria-label="Redes sociais">
              <a href="#" aria-label="Twitter">𝕏</a>
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="Instagram">I</a>
            </div>
          </div>
          <div>
            <strong>Links</strong>
            <div className={styles.links}>
              <Link href="#conteudo-programatico">Blog</Link>
              <a href="#conteudo-programatico">Detalhes do Curso</a>
              <a href="#conteudo-programatico">Depoimentos</a>
            </div>
          </div>
          <div>
            <strong>Contato</strong>
            <div className={styles.links}>
              <a href="mailto:contato@email.com">contato@email.com</a>
              <a href="tel:+559999999999">+55 99 9999-9999</a>
            </div>
          </div>
        </div>
        <div className={styles.copy}>© {new Date().getFullYear()} SoundDUZign — Todos os direitos reservados.</div>
      </Container>
    </footer>
  )
}
