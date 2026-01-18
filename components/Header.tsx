
'use client'
import Link from 'next/link'
import Container from './Container'
import styles from '@/styles/header.module.css'
import { useEffect, useState } from 'react'

function useTheme(){
  const STORAGE_KEY='sdz-theme'
  const [theme,setTheme]=useState<'light'|'dark'>(()=>{
    if(typeof document==='undefined') return 'dark'
    const attr=document.documentElement.getAttribute('data-theme') as 'light'|'dark'|null
    return attr ?? 'dark'
  })
  useEffect(()=>{document.documentElement.setAttribute('data-theme',theme);try{localStorage.setItem(STORAGE_KEY,theme)}catch{}},[theme])
  const toggle=()=>setTheme(t=>t==='dark'?'light':'dark')
  return {theme,toggle}
}

export default function Header(){
  const [open,setOpen]=useState(false)
  const {theme,toggle}=useTheme()
  return (
    <header className={styles.wrap}>
      <Container>
        <nav className={styles.nav} aria-label="Principal">
          <Link href="/" className={styles.brand}>SoundDUZign</Link>
          <div style={{display:'flex',alignItems:'center',gap:'12px'}}>
            <button className={styles.themeBtn} onClick={toggle} aria-pressed={theme==='light'} aria-label={theme==='dark'?'Ativar modo claro':'Ativar modo escuro'} title={theme==='dark'?'Modo claro':'Modo escuro'}>
              {theme==='dark'?'☀️ Claro':'🌙 Escuro'}
            </button>
            <button className={styles.menuBtn} aria-label="Abrir menu" onClick={()=>setOpen(v=>!v)}>☰</button>
          </div>
          <div className={styles.links} role="menubar">
            <Link className={styles.link} href="#conteudo-programatico">Detalhes do Curso</Link>
            <Link className={styles.link} href="#conteudo-programatico">Blog</Link>
            <a className={styles.link} href="#conteudo-programatico">Depoimentos</a>
          </div>
        </nav>
        {open && (
          <div style={{padding:'12px 0 16px',display:'grid',gap:'10px'}}>
            <Link href="#conteudo-programatico" onClick={()=>setOpen(false)}>Detalhes do Curso</Link>
            <Link href="/blog" onClick={()=>setOpen(false)}>Blog</Link>
            <a href="#depoimentos" onClick={()=>setOpen(false)}>Depoimentos</a>
          </div>
        )}
      </Container>
    </header>
  )
}
