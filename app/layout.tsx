import type { Metadata } from 'next'
import './globals.css'
import { Poppins, Merriweather } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const poppins = Poppins({weight:['300','400','600','700','800'],subsets:['latin'],variable:'--ff-poppins',display:'swap'})
const merri = Merriweather({weight:['400','700','900'],subsets:['latin'],variable:'--ff-merri',display:'swap'})

export const metadata: Metadata = { title:'SoundDZign — Masterclass de Sound Design', description:'Aprenda Sound Design do zero com aulas práticas, posts e depoimentos de alunos.' }

export default function RootLayout({children}:{children:React.ReactNode}){
  const themeScript = `(()=>{try{const k='sdz-theme';const s=localStorage.getItem(k);if(s==='light'||s==='dark'){document.documentElement.setAttribute('data-theme',s);return}const prefersLight=window.matchMedia('(prefers-color-scheme: light)').matches;if(prefersLight)document.documentElement.setAttribute('data-theme','light')}catch(e){}})();`
  return (
    <html lang='pt-BR' suppressHydrationWarning className={`${poppins.variable} ${merri.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{__html: themeScript}} />
        <a className='visually-hidden' href='#conteudo'>Pular para o conteúdo</a>
        <Header />
        <main id='conteudo'>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
