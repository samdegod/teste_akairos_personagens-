# Quiz Akairos — "Qual personagem bíblico é você?"

Quiz de captura para anúncio → site → captura de dados → resultado → oferta no WhatsApp.

---

## O que você precisa fazer, na ordem

### 1. Criar a planilha de leads no Google Sheets

1. Crie uma planilha nova no Google Sheets (ex: "Leads Quiz Akairos").
2. Vá em **Extensões > Apps Script**.
3. Apague o conteúdo que aparece e cole o conteúdo do arquivo `apps-script/Code.gs` (está nesta pasta).
4. Clique em **Implantar > Nova implantação**.
5. No tipo, escolha **App da Web**.
6. Configure:
   - **Executar como:** Eu (sua conta Google)
   - **Quem tem acesso:** Qualquer pessoa
7. Clique em **Implantar**, autorize as permissões pedidas.
8. Copie a **URL do app da Web** gerada — você vai usar no passo 4.

A planilha vai se preencher sozinha com os leads (mesmo os que só preencheram o formulário e não viram o resultado).

---

### 2. Subir o projeto no GitHub

1. Crie um repositório novo no GitHub (ex: `quiz-akairos`), pode ser privado.
2. Suba todos os arquivos desta pasta para o repositório (pelo site do GitHub, arrastando os arquivos, ou via linha de comando se preferir).

---

### 3. Conectar no Vercel

1. Crie uma conta em vercel.com (pode entrar direto com o GitHub).
2. Clique em **Add New > Project**.
3. Selecione o repositório `quiz-akairos` que você acabou de subir.
4. Antes de clicar em "Deploy", configure as **variáveis de ambiente** (Environment Variables):

| Nome | Valor |
|---|---|
| `GOOGLE_SCRIPT_URL` | a URL que você copiou no passo 1.8 |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | número da clínica, formato `5564999999999` (só números, com 55 + DDD) |
| `NEXT_PUBLIC_META_PIXEL_ID` | ID do Meta Pixel, se já tiver (pode deixar em branco por enquanto) |

5. Clique em **Deploy**. Em ~2 minutos o site estará no ar em uma URL tipo `quiz-akairos.vercel.app`.

---

### 4. (Opcional, recomendado) Domínio próprio

1. No painel do projeto na Vercel, vá em **Settings > Domains**.
2. Adicione o domínio ou subdomínio que quiser usar (ex: `teste.espacoakairos.com`).
3. A Vercel vai mostrar um registro DNS (tipo CNAME) pra você adicionar no painel onde o domínio está registrado.
4. Depois de propagar (minutos a poucas horas), o quiz estará no domínio próprio.

---

### 5. Testar antes de anunciar

1. Abra a URL do site.
2. Complete o quiz até o fim, com um WhatsApp de teste.
3. Confira se a linha apareceu na planilha do Google Sheets.
4. Clique no botão final e confirme se abre o WhatsApp certo, com a mensagem certa.

---

### 6. Link para usar no anúncio

Para saber de qual campanha cada lead veio, use parâmetros na URL do anúncio, por exemplo:

```
https://seudominio.com/?utm_source=instagram&utm_campaign=quiz_personagem_biblico
```

Isso aparece automaticamente como colunas na planilha de leads.

---

## Editar o conteúdo do quiz (perguntas, personagens, textos)

Tudo o que é texto está em um único arquivo, sem precisar mexer em nada técnico:

```
app/components/quizData.js
```

Lá estão as 6 perguntas, as opções de cada uma, e os textos de resultado dos 4 personagens (Elias, Marta, Ana, Pedro). Para editar, é só trocar o texto entre aspas e o site atualiza sozinho no próximo deploy (a Vercel faz isso automaticamente sempre que você atualiza o código no GitHub).

---

## Estrutura do projeto

```
app/
  layout.js          → estrutura da página, fontes, Meta Pixel
  page.js             → carrega o quiz
  globals.css         → paleta visual (cores, tipografia)
  components/
    Quiz.js            → toda a lógica: perguntas, captura, resultado
    quizData.js         → conteúdo editável (perguntas e resultados)
  api/lead/route.js   → recebe os dados e envia para o Google Sheets
apps-script/
  Code.gs              → script para colar no Google Sheets
```

---

## Rodando localmente (opcional, se quiser testar no seu computador antes)

```
npm install
npm run dev
```

Copie `.env.local.example` para `.env.local` e preencha os valores antes de rodar.
