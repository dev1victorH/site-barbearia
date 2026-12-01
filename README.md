# Barbearia Paulo e Sonely · site

Site institucional da **Barbearia Paulo e Sonely**, em Três Rios (RJ): 26 anos de profissão, 13 deles na Galeria Central.
É uma página única com narrativa no scroll, que apresenta a casa, os barbeiros, os serviços, a galeria de cortes reais e o caminho até a loja. Tem também uma página própria para a história dos fundadores (`/historia`).

> Design, código e animações por **Victor Almeida** ([@dev1victorH](https://github.com/dev1victorH)).

---

## Destaques

- **Narrativa no scroll.** O hero se desfoca ao rolar, o manifesto acende frase a frase, as faixas de texto correm em sentidos opostos e os números reais giram como contador mecânico. Tudo isso com GSAP + ScrollTrigger e rolagem suave pelo Lenis.
- **Página "Nossa história".** Abre com uma cortina e conta a história em capítulos, cada um com um desenho de linha dourado que se traça no scroll. Os textos foram adaptados do relato da fundadora.
- **Conteúdo real.** Os barbeiros, os serviços com preços, o horário, o endereço e a galeria usam fotos de clientes da casa.
- **Agendamento pelo WhatsApp.** Fica num botão flutuante no computador e numa barra fixa no celular.
- **Leve no celular.** As animações usam só `transform`, `opacity`, `clip-path` e `stroke-dashoffset`. Blur e efeitos caros ficam só no desktop, e as animações pausam fora da tela. As imagens são WebP com `srcset` (500/800/1200w).
- **Acessível.** Respeita `prefers-reduced-motion`, todo o conteúdo já sai pronto no HTML (SSR), e os textos decorativos têm alternativa para leitor de tela. Foco visível e navegação por teclado também funcionam.
- **Assinatura de dev reutilizável.** O componente `DevSignature` é um arquivo só, com efeito de letras embaralhando.

## Stack

| Camada    | Tecnologia                                                                      |
| --------- | ------------------------------------------------------------------------------- |
| Framework | [TanStack Start](https://tanstack.com/start) (React 19, SSR, rotas por arquivo) |
| Build     | Vite 8 + Nitro (alvo padrão: Cloudflare Workers)                                |
| Estilo    | Tailwind CSS 4, tokens de cor em `src/styles.css`                               |
| Animação  | GSAP 3 + ScrollTrigger, Framer Motion, Lenis                                    |
| Ícones    | lucide-react                                                                    |
| Qualidade | TypeScript, ESLint, Prettier, Vitest + Testing Library                          |

## Estrutura

```
src/
├─ routes/            # rotas por arquivo: index.tsx (home), historia.tsx, __root.tsx
├─ components/        # uma seção por arquivo (HeroScene, Manifesto, RealNumbers, Barbers, Gallery…)
│  └─ historia/       # página "Nossa história": Story.tsx e LineDrawing.tsx (desenhos SVG)
├─ data/
│  ├─ services.ts     # barbeiros, serviços e preços, horário, endereço, WhatsApp
│  └─ historia.ts     # capítulos da história, citação dos fundadores, Instagram
├─ lib/               # utilitários (scroll lock, links externos, páginas de erro)
├─ styles.css         # tema, tokens de cor e utilitários (blade-clip, gold-shimmer…)
└─ test/              # testes de rota com Vitest
public/
├─ images/            # retratos, categorias, galeria-real/ (fotos com variantes -500/-800)
├─ videos/            # vídeo "Como chegar" + pôster
└─ brand/             # logo vetorial
```

## Segurança

- O site só exibe conteúdo: não tem formulário, login, banco de dados nem chaves de API. Agendamento e WhatsApp abrem serviços externos.
- `src/server.ts` responde só a `GET` e `HEAD` (outros métodos recebem 405) e coloca cabeçalhos de segurança em toda página: HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy` e uma CSP que bloqueia `<object>`, troca de `<base>` e o site dentro de iframes.
- `public/_headers` aplica HSTS, `nosniff` e `Referrer-Policy` aos arquivos estáticos.
- `bunfig.toml` ignora versões de pacotes publicadas há menos de 24h.

## Rodando localmente

Requisitos: **Node.js 22+** e npm.

```sh
git clone https://github.com/dev1victorH/site-barbearia.git
cd site-barbearia
npm install
npm run dev        # http://localhost:8080
```

> **Observação sobre o `bun.lock`:** alguns pacotes no lockfile apontam para um espelho privado do Lovable. Se a instalação com Bun falhar fora do Lovable, use `npm install`, que resolve tudo pelo registro público.

### Scripts

| Comando           | O que faz                                         |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Servidor de desenvolvimento com HMR               |
| `npm run build`   | Build de produção (Cloudflare Workers por padrão) |
| `npm run preview` | Pré-visualiza o build                             |
| `npm test`        | Roda os testes (Vitest)                           |
| `npm run lint`    | ESLint                                            |
| `npm run format`  | Prettier em todo o projeto                        |

Para rodar o build num servidor Node comum (útil para testar localmente):

```sh
NITRO_PRESET=node_server npm run build
node .output/server/index.mjs     # PORT e HOST configuráveis por variável de ambiente
```

O mesmo vale para `NITRO_PRESET=netlify` ou `vercel`.

## Editando o conteúdo

Quase tudo o que muda no dia a dia fica em `src/data/`, sem precisar mexer nos componentes:

- **Preços, serviços e barbeiros:** `src/data/services.ts`
- **Horário, endereço e WhatsApp:** também em `src/data/services.ts` (`OPENING_HOURS`, `ADDRESS`, `WHATSAPP_URL`)
- **Textos da história:** `src/data/historia.ts`
- **Números da seção "Os números não mentem":** `src/components/RealNumbers.tsx`. Só entram fatos confirmados pela barbearia.

**Fotos novas na galeria:** salve em `public/images/galeria-real/` como `foto-NN.webp` (1200px), mais as variantes `foto-NN-800.webp` e `foto-NN-500.webp` (qualidade ~80), e registre a foto em `src/components/Gallery.tsx`.

## Convenções

- **Performance primeiro no celular:** nada de `filter: blur` animado nem `backdrop-filter` em telas pequenas. Prefira `transform` e `opacity`.
- **Movimento reduzido:** toda animação nova deve checar `prefers-reduced-motion` e mostrar o estado final.
- **SSR em primeiro lugar:** o HTML precisa sair legível sem JavaScript, com a animação partindo do estado final.
- **Rotas:** só em `src/routes/`. O `routeTree.gen.ts` é gerado pelo build e não deve ser editado à mão.
- **Fluxo de trabalho:** branch → pull request → merge na `main`. Não reescreva histórico já publicado, porque a `main` é sincronizada com o Lovable, que serve a prévia.

## Privacidade (LGPD)

A galeria mostra clientes reais, então antes de publicar é preciso ter a autorização de uso de imagem de cada um. Para menores, a autorização vem do responsável. O site não coleta dados pessoais: o agendamento acontece no WhatsApp da barbearia.

## Deploy

O build padrão gera um Worker da **Cloudflare**. A `main` também é sincronizada com o Lovable, que serve a prévia interna. O site ainda não está publicado em domínio próprio.

---

© Barbearia Paulo e Sonely. Código por Victor Almeida.
