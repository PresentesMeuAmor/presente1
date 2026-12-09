# Nosso tempo

Página romântica em React (Vite): contador ao vivo do tempo juntos, mensagem, fotos, bodas e QR Code.

## Personalizar
Edite `src/config.js` (nomes, data de início, mensagem, bodas). Para as fotos, coloque os arquivos em `public/fotos/` e liste em `PHOTOS`, ex.: `["fotos/1.jpg", "fotos/2.jpg", "fotos/3.jpg"]`.

## Rodar localmente
```
npm install
npm run dev
```

## Publicar no GitHub Pages
1. Crie um repositório no GitHub e envie o projeto (branch `main`).
2. Em **Settings > Pages**, escolha **Source: GitHub Actions**.
3. A cada push o workflow publica o site em `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.
4. O QR Code usa o endereço da página aberta, então abra o site publicado para gerar o QR definitivo.
