
import styles from '@/styles/button.module.css'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary'|'ghost'|'dark'; as?: 'button'|'a'; href?: string }
export default function Button({children,variant='primary',as='button',href,...rest}:Props){
  const cls=[styles.btn,variant==='ghost'?styles.ghost:'',variant==='dark'?styles.dark:''].join(' ')
  if(as==='a' && href){return <a className={cls} href={href} {...(rest as any)}>{children}</a>}
  return <button className={cls} {...rest}>{children}</button>
}
