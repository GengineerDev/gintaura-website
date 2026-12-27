/** Kept in the visitor's browser only, and unrelated to the cookie choice. */
export const THEME_KEY = "gintaura-theme";

/**
 * Runs before the page is painted, so a returning visitor who chose dark never
 * sees a light flash. Everyone else gets the light theme.
 */
export const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="dark")document.documentElement.dataset.theme="dark"}catch{}`;
