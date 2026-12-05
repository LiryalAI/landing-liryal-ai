export const THEME_KEY = "liryal-theme";

/**
 * El sitio arranca en tema claro (la clase `tone-light` ya viene en el HTML).
 * Este script inline, antes del primer pintado, solo la quita si el visitante
 * eligió antes el tema oscuro. Así no hay parpadeo.
 */
export const themeInitScript = `try{if(localStorage.getItem('${THEME_KEY}')==='dark'){document.documentElement.classList.remove('tone-light')}}catch(e){}`;
