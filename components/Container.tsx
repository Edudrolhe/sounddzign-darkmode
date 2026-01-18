import { PropsWithChildren } from 'react'
export default function Container({children}:PropsWithChildren){return <div style={{maxWidth:'var(--maxw)',margin:'0 auto',padding:'0 20px'}}>{children}</div>}
