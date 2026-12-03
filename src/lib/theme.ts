export const THEME_KEY = "liryal-theme";

/** Script inline para aplicar el tema guardado antes del primer pintado (evita parpadeo). */
/**
 * Script inline (antes del primer pintado): usa la elección guardada y, si no hay,
 * la preferencia del sistema operativo. Así no hay parpadeo.
 */
export const themeInitScript = `try{var t=localStorage.getItem('${THEME_KEY}');if(t==='light'||(!t&&window.matchMedia('(prefers-color-scheme: light)').matches)){document.documentElement.classList.add('tone-light')}}catch(e){}`;
