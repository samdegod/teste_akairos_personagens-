// Todo o conteúdo editável do quiz está aqui.
// Para trocar pergunta, opção ou texto de resultado, edite só este arquivo.

export const QUESTIONS = [
  {
    question: "Quando a vida aperta, seu primeiro instinto é...",
    options: [
      { text: "Continuar servindo e ajudando até não aguentar mais", key: "elias" },
      { text: "Assumir o controle e resolver tudo sozinha", key: "marta" },
      { text: "Ficar em silêncio e esperar passar", key: "ana" },
      { text: "Me culpar por não ter dado conta", key: "pedro" },
    ],
  },
  {
    question: "O que os outros normalmente veem em você — e o que você esconde?",
    options: [
      { text: "Veem força e fé inabalável; escondo o cansaço", key: "elias" },
      { text: "Veem competência; escondo que me sinto sozinha", key: "marta" },
      { text: "Veem paciência; escondo uma dor que não passa", key: "ana" },
      { text: "Veem simpatia; escondo o medo de decepcionar", key: "pedro" },
    ],
  },
  {
    question: "Depois que uma crise passa, o que geralmente sobra?",
    options: [
      { text: "Um vazio, como se a vitória não tivesse trazido paz", key: "elias" },
      { text: "Uma lista ainda maior de coisas pra resolver", key: "marta" },
      { text: "Uma pergunta sem resposta que ninguém quer ouvir", key: "ana" },
      { text: "Uma vergonha que demora a passar", key: "pedro" },
    ],
  },
  {
    question: "Quando alguém da igreja pergunta 'como você está', o que você geralmente responde?",
    options: [
      { text: "\"Estou bem, graças a Deus\" — mesmo exausta", key: "elias" },
      { text: "\"Dando conta de tudo, como sempre\"", key: "marta" },
      { text: "\"Vou levando\"", key: "ana" },
      { text: "Mudo de assunto ou brinco pra não aprofundar", key: "pedro" },
    ],
  },
  {
    question: "O que passa pela sua cabeça quando você pensa em fazer terapia?",
    options: [
      { text: "\"Eu deveria dar conta sozinha, com fé\"", key: "elias" },
      { text: "\"Não tenho tempo pra mais uma coisa\"", key: "marta" },
      { text: "\"Ninguém vai entender o que eu sinto\"", key: "ana" },
      { text: "\"Vão pensar que sou fraca ou que fiz algo errado\"", key: "pedro" },
    ],
  },
  {
    question: "Se Deus falasse com você agora, o que você mais precisaria ouvir?",
    options: [
      { text: "\"Você pode descansar. Já lutou o bastante.\"", key: "elias" },
      { text: "\"Você não precisa carregar tudo sozinha.\"", key: "marta" },
      { text: "\"Eu vi cada lágrima. Nenhuma foi ignorada.\"", key: "ana" },
      { text: "\"Você não é o seu erro.\"", key: "pedro" },
    ],
  },
];

export const RESULTS = {
  elias: {
    name: "Elias",
    reference:
      "O profeta que venceu 450 sacerdotes de Baal — e no dia seguinte, debaixo de uma árvore, pediu para morrer.",
    validation:
      "Isso não é falta de fé. É o corpo e a mente cobrando o preço de sustentar tudo sozinho por tempo demais. Até profeta precisa de descanso, de comida, e de alguém que escute antes de ouvir mais um sermão sobre força.",
    bridge:
      "mulheres que venceram batalhas grandes por fora e desabaram por dentro sem saber nomear o porquê",
  },
  marta: {
    name: "Marta",
    reference:
      "A que cuidava da casa inteira enquanto a irmã sentava aos pés de Jesus — e ainda assim ouviu que só uma coisa era necessária.",
    validation:
      "Cuidar de tudo não te faz menos amada quando você para. Talvez a pergunta não seja 'como dar conta de mais', mas 'o que eu preciso soltar'.",
    bridge:
      "mulheres que carregam tudo sozinhas e nunca aprenderam que pedir ajuda também é fé",
  },
  ana: {
    name: "Ana",
    reference:
      "A que orou por anos pedindo um filho, foi julgada por quem não entendeu sua dor, e mesmo assim continuou orando.",
    validation:
      "Sua dor não precisa ser compreendida por todos para ser real. Ana não desistiu de orar — mas também não escondeu as lágrimas. Você não precisa esconder as suas.",
    bridge:
      "mulheres que esperam em silêncio uma dor que ninguém validou",
  },
  pedro: {
    name: "Pedro",
    reference:
      "O que negou conhecer Jesus três vezes — e ainda assim foi chamado para cuidar das ovelhas.",
    validation:
      "Falhar não é o fim da sua história, nem com Deus, nem com você mesma. A vergonha mente quando diz que você é o seu pior momento.",
    bridge:
      "mulheres que carregam culpa e vergonha de momentos que já passaram, mas que ainda não soltaram",
  },
};

export function calculateResult(answerKeys) {
  const scores = { elias: 0, marta: 0, ana: 0, pedro: 0 };
  answerKeys.forEach((key) => {
    if (scores[key] !== undefined) scores[key] += 1;
  });
  let winner = "elias";
  let max = -1;
  Object.entries(scores).forEach(([key, value]) => {
    if (value > max) {
      max = value;
      winner = key;
    }
  });
  return winner;
}
