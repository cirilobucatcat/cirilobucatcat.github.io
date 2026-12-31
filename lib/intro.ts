const SEEN_KEY = "cj-lab-intro";

/**
 * Runs before the page paints. The intro plays once per session, on a plain visit to the home page:
 * not for links to a section, not after landing on another page, and not with reduced motion.
 */
export const INTRO_SCRIPT = `(function(){var d=document.documentElement,s=false;try{s=!!sessionStorage.getItem("${SEEN_KEY}");sessionStorage.setItem("${SEEN_KEY}","1")}catch(e){}
if(s||location.pathname!=="/"||location.hash||matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.intro="off"})()`;
