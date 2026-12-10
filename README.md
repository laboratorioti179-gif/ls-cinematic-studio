# LS Cinematic Studio

Portfólio de sites demonstrativos em React + Vite. Primeira experiência: AUREA Odontologia, uma marca fictícia. Nenhuma solicitação de avaliação é enviada no modo demo.

## Rodar no VS Code
Requisito: Node.js 22 e npm. Abra a pasta que contém `package.json`, então execute no terminal:

```bash
npm install
npm run dev
```

Abra o endereço impresso pelo Vite (geralmente http://localhost:5173) ou http://localhost:5173/dentista. Para validar a versão de produção, execute `npm run build` e `npm run preview`.

## Estrutura
- `src/App.jsx`: catálogo e roteamento por URL, com carregamento sob demanda.
- `src/demos/registry.js`: cadastro de demonstrações.
- `src/demos/dentista/`: página, dados e CSS próprios da AUREA.
- `src/components/Reveal.jsx`: animação reutilizável de entrada.
- `src/styles/global.css`: base e catálogo.
- `public/media/`: fotos e vídeos locais de cada projeto.
- `vercel.json`: fallback SPA para permitir acesso direto e atualização das rotas.

## GitHub
Crie um repositório vazio chamado `ls-cinematic-studio` no GitHub (sem README, licença ou gitignore iniciais). No terminal da pasta:

```bash
git init
git add .
git commit -m "Estrutura inicial do LS Cinematic Studio"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/ls-cinematic-studio.git
git push -u origin main
```

Substitua SEU-USUARIO. Se preferir, use Source Control > Publish to GitHub do VS Code, sem repetir os comandos de remote/push. Não envie `node_modules` nem `dist`; estão no gitignore. O `npm install` gera o lockfile, que deve ser versionado.

## Vercel
New Project > Import Git Repository > `ls-cinematic-studio`. Framework: Vite; Root Directory: raiz do repositório; Build Command: `npm run build`; Output Directory: `dist`; Node.js: 22.x. Faça deploy. O link do cliente é `https://SEU-PROJETO.vercel.app/dentista`.

## Adicionar um segmento
Crie `src/demos/novo-segmento/` com uma página JSX, um `data.js` e CSS com classes próprias. Adicione um registro em `registry.js` com `path`, `title`, `category`, `description`, `status: 'ready'` e `load: () => import('./novo-segmento/NovoSegmento.jsx')`. Crie as mídias em `public/media/novo-segmento/`. Não é necessário editar App.jsx. Os segmentos planejados não são publicados como demonstrações prontas.

## Identidade, mídias e agendamento
Edite `data.js` para alterar serviços, contato e imagens. O vídeo de fundo é opcional; para ativá-lo, adicione o MP4 em `public/media/dentista/` e configure `heroVideo`. A abertura é uma animação CSS independente de vídeo, repetida a cada carregamento. Em dispositivos com movimento reduzido, ela é desativada. As fotos são carregadas de URLs externas e têm fallback de cor caso falhem. Antes de uma publicação real, prefira arquivos locais e substitua as imagens por material autorizado da clínica. Não há dados reais, depoimentos, credenciais, números de telefone ou resultados clínicos inventados. O site usa noindex, que não é controle de acesso. Não publique conteúdo confidencial.

Fontes das fotos ilustrativas (Unsplash):
- Benyamin Bohlouli: https://unsplash.com/photos/e7MJLM5VGjY
- Ozkan Guner: https://unsplash.com/photos/AWqHc49SU-c
- Divaris Shirichena: https://unsplash.com/photos/bV11jf8dGso

Para uso real, personalize a identidade, revise requisitos aplicáveis à publicidade odontológica e privacidade, configure um WhatsApp autorizado (somente dígitos, com DDI e DDD) e altere `demo` para false. Revise também textos e metadados de demonstração no JSX e no HTML. Não há backend neste projeto.
