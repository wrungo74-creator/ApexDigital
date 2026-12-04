# Apex Digital 4.0

Think. Create. Grow.

## Estrutura

```
index.html        → estrutura e conteúdo do site
style.css         → todo o visual (mobile first)
script.js         → menu, janelas, formulário, portfólio, animações
assets/
  img/            → logótipo (apex-mark.png / .webp) e imagem de partilha (og-image.jpg)
  icons/          → favicon e ícones para telemóvel
  portfolio/      → pasta para as imagens dos futuros projectos
```

## Publicar no GitHub Pages (substituir a versão 3.0)

1. Abre o repositório **ApexDigital** em github.com (conta `wrungo74-creator`).
2. Apaga os ficheiros antigos `index.html`, `style.css` e `script.js`, ou deixa-os para serem substituídos no passo seguinte.
3. Carrega em **Add file → Upload files**.
4. Extrai o ZIP no computador ou telemóvel e arrasta **o conteúdo** da pasta `apex-v4`: `index.html`, `style.css`, `script.js`, `LEIA-ME.md` e a pasta `assets` inteira.
   - Os ficheiros têm de ficar na raiz do repositório, não dentro de uma pasta `apex-v4`.
5. Escreve uma mensagem (ex.: "Apex Digital 4.0") e carrega em **Commit changes**.
6. Vai a **Settings → Pages** e confirma: *Source: Deploy from a branch*, *Branch: main / (root)*.
7. Espera 1–2 minutos e abre https://wrungo74-creator.github.io/ApexDigital/.
   - Se ainda aparecer a versão antiga, recarrega com força (Ctrl+Shift+R no PC) ou abre num separador anónimo.

**Pelo telemóvel:** o upload de pastas no site do GitHub nem sempre funciona no telemóvel. Se a pasta `assets` não subir, cria os ficheiros pelo caminho: em *Add file → Upload files*, escreve primeiro `assets/img/` no nome, ou faz o upload a partir de um computador.

## Como alterar as coisas mais comuns

| Quero mudar…                    | Onde                                                                 |
|---------------------------------|----------------------------------------------------------------------|
| Número de WhatsApp              | `script.js` → `WHATSAPP_NUMBER` e os links `wa.me/…` no `index.html` |
| Textos das janelas de serviço   | `script.js` → `SERVICES`                                             |
| Fotos dos serviços              | `index.html` → procura `images.unsplash.com` e troca o link (ou usa `assets/img/teu-ficheiro.jpg`) |
| Cores                           | `style.css` → secção **1. Tokens** (`--blue`, `--bg`, …)             |
| Links do Instagram / Facebook   | `index.html` → secção **Contactos**, bloco "Redes sociais"           |

## Adicionar projectos ao portfólio

1. Coloca as imagens em `assets/portfolio/nome-do-projecto/` (JPG ou WebP, até ~1600px de largura).
2. No `script.js`, dentro de `const PROJECTS = [ … ]`, acrescenta:

```js
{
  title: "Nome do projecto",
  client: "Nome do cliente",
  service: "Websites & Lojas Digitais",
  year: "2026",
  description: "Uma ou duas frases sobre o trabalho.",
  images: [
    { src: "assets/portfolio/nome-do-projecto/capa.jpg", alt: "Descrição da imagem" },
    { src: "assets/portfolio/nome-do-projecto/02.jpg",  alt: "Descrição da imagem" }
  ]
},
```

Com o primeiro projecto na lista, o espaço reservado desaparece sozinho e aparecem:
- o carrossel, que muda de 5 em 5 segundos e pára quando o rato está em cima;
- os cartões da galeria;
- a mini galeria de cada projecto, com setas e navegação por teclado.

Quando tiveres projectos, convém também mudar o texto de introdução do portfólio no `index.html`, porque agora diz que a galeria "será construída".

## Notas

- As fotos dos serviços e do hero vêm do Unsplash. Se alguma falhar, o cartão mostra o fundo gráfico da Apex em vez de uma imagem partida.
- O site respeita a opção "reduzir movimento" do sistema: sem animações e sem rotação automática do carrossel.
- O formulário não guarda dados. Abre o WhatsApp com a mensagem já preenchida.
