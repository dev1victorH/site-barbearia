const KEY = "ps-intro-v1";

/**
 * A cortina de entrada toca uma única vez por sessão.
 * Um script no <head> (INTRO_SCRIPT em routes/__root.tsx, mesma chave) põe a classe
 * intro-on no <html> antes da primeira pintura, para a cortina já nascer na tela;
 * aqui o efeito da cortina confirma a decisão e marca a sessão.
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
