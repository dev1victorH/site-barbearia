const KEY = "ps-intro-v1";

/**
 * A cortina de entrada toca uma única vez por sessão.
 * A decisão é tomada no cliente, dentro do efeito: antes da hidratação a tela já é
 * carvão puro (a foto do hero e os textos começam invisíveis), então não há flash
 * do hero nem divergência de hidratação.
 */
export function shouldPlayIntro(): boolean {
  try {
    return sessionStorage.getItem(KEY) !== "done";
  } catch {
    return true;
  }
}

export function markIntroPlayed() {
  try {
    sessionStorage.setItem(KEY, "done");
  } catch {
    /* sem sessionStorage: a cortina toca de novo na próxima carga */
  }
}
