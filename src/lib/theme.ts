/** localStorage key for the theme choice: "light", "dark", or absent for the system setting. */
export const THEME_KEY = "lisan-theme";

/**
 * Runs in <head> before the first paint, so the page never flashes the wrong theme.
 * It resolves the stored choice (or the system setting) to data-theme on <html>,
 * and follows system changes while the choice is "system".
 */
export const THEME_SCRIPT = `(function(){try{var d=document.documentElement,m=window.matchMedia("(prefers-color-scheme: dark)");function a(){var t=null;try{t=localStorage.getItem(${JSON.stringify(THEME_KEY)})}catch(e){}if(t!=="light"&&t!=="dark")t=m.matches?"dark":"light";d.setAttribute("data-theme",t);d.style.colorScheme=t}a();m.addEventListener("change",a);window.addEventListener("storage",a)}catch(e){}})()`;
