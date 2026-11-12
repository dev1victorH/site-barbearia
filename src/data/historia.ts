/**
 * Textos da página "Nossa história", adaptados do post da Sonely no Instagram
 * (enviado pelo Victor em 12/11/2026). Os anos não foram informados, então os
 * capítulos usam marcos em vez de datas; só "13 anos na Galeria Central" é dado real.
 */
export const INSTAGRAM_HANDLE = "barbearia_paulo_e_sonely";
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;

export type Drawing = "tesoura" | "navalha" | "cadeira" | "fachada" | "coracao";

export interface Chapter {
  mark: string;
  title: string;
  text: string;
  drawing: Drawing;
}

export const STORY_INTRO = {
  kicker: "Nossa história",
  title: ["Paulo", "& Sonely"],
  lead: "26 anos de profissão. Uma vida inteira de histórias, sonhos e muito trabalho.",
};

export const chapters: Chapter[] = [
  {
    mark: "O começo",
    title: "Dentro de casa",
    text: "Nossa história começou de um jeito simples. Primeiro, na nossa cozinha. Depois, num comodozinho que construímos para trabalhar juntos e dar os primeiros passos nesse caminho que virou parte da nossa vida.",
    drawing: "tesoura",
  },
  {
    mark: "A antiga rodoviária",
    title: "Mal cabia uma pessoa",
    text: "Veio a chance de trabalhar no centro da cidade, de comissão, na antiga rodoviária. Um espaço minúsculo, mas nós dois estávamos ali, dividindo o mesmo sonho. Foram muitos aprendizados, desafios e pessoas que marcaram a nossa trajetória.",
    drawing: "navalha",
  },
  {
    mark: "O ponto próprio",
    title: "Conquista e recomeço",
    text: "Depois de muito trabalho, conquistamos o nosso próprio ponto. Até que a prefeitura precisou do local e tivemos que sair. Foram dias de preocupação, procurando uma nova loja sem saber como seria o próximo capítulo.",
    drawing: "fachada",
  },
  {
    mark: "13 anos",
    title: "A Galeria Central",
    text: "Mas encontramos um novo caminho. Foi aqui, na Galeria Central, que recomeçamos. Já são 13 anos neste espaço, construindo ainda mais histórias, amizades e confiança.",
    drawing: "cadeira",
  },
  {
    mark: "Hoje",
    title: "As pessoas que caminham conosco",
    text: "Temos clientes ao nosso lado desde o comecinho, da época da cozinha, do comodozinho e da rodoviária, que continuam aqui até hoje. Isso não tem preço. É uma honra imensa fazer parte da vida de vocês.",
    drawing: "coracao",
  },
];

export const FOUNDERS = {
  quote:
    "A maior conquista não está apenas nas paredes da barbearia. Está nas pessoas que caminham conosco.",
  thanks:
    "A cada cliente que confiou, voltou, indicou e fez parte dessa caminhada: muito obrigado. Nossa história continua, e é uma alegria ter vocês fazendo parte dela.",
  signature: "Com carinho, Paulo e Sonely",
};
