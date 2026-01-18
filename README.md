
# SoundDUZign (Next.js) — Dark/Light Mode

Bem-vindo ao SoundDUZign, uma landing page moderna, totalmente responsiva e desenvolvida com foco em boas práticas de desenvolvimento web, acessibilidade, componentização e design consistente.
Este projeto foi construído em Next.js (App Router) com CSS Modules, sem uso de frameworks CSS externos, para demonstrar uma arquitetura limpa, escalável e fácil de manter.

🚀 Tecnologias Utilizadas

Next.js 14+ (App Router)
React 18
TypeScript
CSS Modules (sem Tailwind)
next/font para otimização tipográfica
Variáveis CSS (Custom Properties)
Dark Mode completo com persistência
SEO + OpenGraph + JSON‑LD


🎨 Principais Features
✔️ Dark Mode / Light Mode Automático

Baseado em variáveis CSS (--bg, --text, --surface, etc.)
Respeita a preferência do sistema (prefers-color-scheme)
Persistência via localStorage
Toggle acessível no Header (aria-pressed, labels dinâmicos)
Script inline anti-flash executado antes do paint

✔️ Layouts e UI construídos com CSS puro

Zero dependências externas
Estilização com CSS Modules
Consistência garantida através de tokens de design globais
Layout fluido e responsivo, incluindo breakpoints para mobile

✔️ Acessibilidade

Link de skip to content
Roles semânticos (nav, main, section, figure, blockquote)
aria-labels e aria-pressed
Contraste ajustado nos dois temas
Foco visível customizado

✔️ SEO e Metadados

Configuração em app/layout.tsx
Dados estruturados JSON‑LD para Course
OpenGraph + meta tags essenciais

📱 Layouts Desenvolvidos
A landing page inclui:

Hero Section — chamada principal e CTA
O que você vai aprender — lista dinâmica de tópicos
Estatísticas — números do curso
Últimos posts — cards com categoria
Depoimentos de alunos
Footer completo com links e redes sociais

Todas as seções foram baseadas em boas práticas de UX/UI e responsividade.
## Rodando
```bash
npm install
npm run dev
```
