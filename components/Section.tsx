
import Container from './Container'
import styles from '@/styles/section.module.css'

type Props = React.PropsWithChildren<{ id?: string; contrast?: boolean; accent?: boolean }>
export default function Section({ id, children, contrast, accent }: Props) {
  const cls = [styles.section, contrast ? styles.contrast : '', accent ? styles.accent : ''].join(' ')
  return (<section id={id} className={cls}><Container>{children}</Container></section>)
}
