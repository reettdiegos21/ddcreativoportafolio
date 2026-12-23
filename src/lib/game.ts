/** Opens the optional "Protect the Idea" overlay from anywhere (Interlude, 404, footer). */
export const GAME_EVENT = 'btc:open-game'

export function openGame() {
  window.dispatchEvent(new Event(GAME_EVENT))
}
