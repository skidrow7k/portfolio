# Portfólio — SKIDZZ

Portfólio em HTML, CSS e JavaScript puro, em português, com estética de terminal e quatro temas
(branco, cinza, escuro azulado e escuro cinzento).

Abas: início, roblox (projetos, mapas, sistemas, modelagem, interfaces), bots (Junin BOT e Lizzard BOT),
avatar (link para o perfil do Roblox) e contato (Discord, servidores e email).

## Executar

Abra `index.html` no navegador ou, nesta pasta, execute:

```sh
python -m http.server 3000
```

Não precisa de instalação nem de build.

## Personalizar

- Textos e seções: `index.html`. Cada aba é uma `<section data-view="...">`.
- Cores dos temas: o topo de `style.css` (`[data-theme='...']`).
- Abas, temas, filtros e o formulário de email: `script.js`. O email é montado pelo script para não ficar
  inteiro no HTML; o formulário só abre o app de email da pessoa, nada é enviado pelo site.
