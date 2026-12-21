# Arthur Petroli Portfolio

Portfólio pessoal de desenvolvedor Full Stack com foco em IA generativa e agentes de IA. Reúne experiência, projetos, habilidades e certificações.

## Demo

- Site: [portifolio-ruddy-phi-20.vercel.app](https://portifolio-ruddy-phi-20.vercel.app/)

## Stack

- React 19
- TypeScript
- Vite 8
- Three.js + React Three Fiber + Drei
- Framer Motion
- GSAP
- Zustand
- Tailwind CSS 4

## Principais funcionalidades

- Landing page imersiva com cena 3D no hero
- Seções de sobre, habilidades, IA e agentes, projetos, experiência e contato
- Laboratório de IA: o que está em estudo (IA generativa, Claude, ChatGPT e agentes de IA) e o que já foi aplicado na prática
- Habilidades por categoria (incluindo IA, dados e automação) e certificações agrupadas
- Mission Control com integração à API pública do GitHub
- Terminal interativo (`Ctrl/Cmd + K`) com comandos personalizados, como `ia`, `skills`, `experience` e `certs`
- Animações de entrada, transição e feedback com foco em experiência
- Layout responsivo para desktop e mobile

## Estrutura do projeto

```
src/
  components/
    3d/
    layout/
    sections/
    ui/
  data/
  hooks/
  store/
  utils/
```

## Atualizando o conteúdo

Todo o conteúdo do site (bio, habilidades, certificações, experiência, projetos, seção de IA e saídas do terminal) fica em [`src/data/content.ts`](src/data/content.ts). Contagens e textos do terminal são derivados desses dados, então basta editar esse arquivo quando o currículo mudar. Os metadados de SEO e compartilhamento ficam em `index.html`.

## Como executar localmente

### Requisitos

- Node.js 20.19+ (ou 22.12+)
- npm 10+

### Instalação

```bash
npm install
```

### Ambiente de desenvolvimento

```bash
npm run dev
```

### Build de produção

```bash
npm run build
```

### Preview da build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Contato

- Email: [arthurpetroli@gmail.com](mailto:arthurpetroli@gmail.com)
- LinkedIn: [arthur-petroli-351013144](https://www.linkedin.com/in/arthur-petroli-351013144/)
- GitHub: [@arthurpetroli](https://github.com/arthurpetroli)
