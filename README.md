# Portfólio — J.M. Pedrosa · Engenharia de Inteligência Artificial

Site profissional estático que vitrine os projetos públicos de Engenharia de IA.
Hospedado em GitHub Pages, sem backend, sem rastreadores, sem cookies.

## Stack e decisão de arquitetura

Avaliou-se Next.js + React + TypeScript + Tailwind + Vercel. A escolha final foi
**HTML/CSS/JS estático puro**, pelos motivos:

| Critério | Estático puro (escolhido) | Next.js + Vercel |
|---|---|---|
| Superfície de ataque | Mínima (3 arquivos, sem runtime, sem dependências) | Build chain + runtime Node + dependências npm |
| Custo | Zero (GitHub Pages) | Zero (tier free) com limitações |
| Manutenção | Editar um arquivo | npm install, build, deploy |
| Desempenho | Carregamento instantâneo, sem JS obrigatório | Ótimo, mas com bundle JS |
| Conteúdo | 100% estático — não há dado dinâmico que justifique SSR | Overkill para este caso |

Conteúdo de portfólio é estático por natureza: não há razão para assumir a
complexidade de um framework. Se o site evoluísse para needing dinâmico
(formulário, blog com dados), a migração para Next.js seria o passo seguinte.

## Segurança ("blindado")

- **CSP estrita** via meta tag: `default-src 'self'`, `connect-src 'none'`,
  `object-src 'none'`, `form-action 'none'` — sem conexões de saída, sem objects,
  sem formulários.
- **Sem JavaScript obrigatório**: o site funciona 100% sem JS (o script é só
  progressivo: reveal, menu mobile, ano do rodapé).
- **Zero dependências externas**: sem CDN, sem fontes web, sem analytics,
  sem cookies. Ícone e diagramas são SVG inline.
- **`referrer: no-referrer`** e links externos com `rel="noopener"`.
- **Container sem segredos**: não há backend; nada a vazar.
- GitHub Pages serve com HTTPS automático e `X-Content-Type-Options` da plataforma.

## Verificação realizada (2026-12-14)

- Renderização desktop (1280px) e mobile (390px) verificadas em navegador real.
- Zero erros/warnings no console.
- Menu mobile abre/fecha com `aria-expanded` correto.
- Sem overflow horizontal em viewport mobile.
- CSS aplicado computacionalmente (grid 2 colunas desktop → 1 coluna mobile,
  nav sticky, tema escuro).

## Conteúdo

9 projetos públicos, cada um com métricas vindas de `evidencia.json` de execução
real (nunca estimadas). Seções: Sobre, Especialidades, Stack, Projetos, Método,
Contato (LinkedIn, GitHub, e-mail). Formação e contato confirmados com o
proprietário em 2026-12-14.

## Domínio próprio

O portal passará a ser servido também em `https://jaspem.com.br` (domínio próprio
apontado para o GitHub Pages). O endereço
`https://jassonmatias77-sudo.github.io/portfolio/` continua no ar.

O arquivo `CNAME` na raiz casa o domínio no GitHub Pages. Registros de DNS
esperados: quatro registros `A` do apex (`jaspem.com.br`) para os IPs do GitHub
Pages (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) e um
`CNAME` de `www.jaspem.com.br` para `jassonmatias77-sudo.github.io`. O HTTPS é
automático (Let's Encrypt) após ativar "Enforce HTTPS" em Settings → Pages.

## Vitrines (páginas de caso com execução real)

As vitrines ficam em `cases/` (links no bloco "Vitrines com execução real" do
`index.html`). Todo projeto novo adicionado ao portal **deve** seguir este formato:

1. **Hero**: kicker (vitrine), título, resumo com número real, chips de stack,
   CTA para o repositório.
2. **Arquitetura**: diagrama SVG inline com rótulos bilíngues (`data-i18n`).
3. **Execução real**: vídeo de execução de verdade — gravação da GUI quando o
   projeto tem interface (Playwright + ffmpeg); para CLI/API, interação Swagger
   ou UI mais vídeo de terminal quando aplicável. MP4 self-hosted em
   `assets/cases/<slug>/` (CSP do portal: `default-src 'self'`; nada de
   atributo `style=` inline — usar classes do `styles.css`).
4. **Visuais reais**: capturas da aplicação no ar, gráficos gerados do
   `evidencia.json` ou do banco real do projeto (nunca dados mockados) e cards
   de API com requisição/resposta reais.
5. **Evidência medida**: cards de métricas + trecho do `evidencia.json` real
   em `<pre>`.
6. **O que demonstra + limitação conhecida**: bullets honestos.
7. **Bilíngue**: todo texto novo em `index.html`/páginas com `data-i18n` e
   entrada no dicionário EN do `i18n.js`; título/meta por página via
   `data-title-en`/`data-desc-en`.

Regra de honestidade: só números e imagens de execução real re-executável.
Projeto com execução apenas em terminal deve ser pareado com evidência de GUI
(Swagger, painel, API) — código sozinho não é vitrine.

Antes de publicar: `check_vitrines.js` (cobertura de chaves), Playwright em
PT/EN com servidor local, depois `git push` e verificação das URLs no ar.

## Licença

MIT — ver [LICENSE](LICENSE).