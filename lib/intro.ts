const SEEN_KEY = "cj-lab-intro";
export const MOTION_KEY = "cj-lab-motion";

/**
 * Runs before the page paints. The intro plays once per session, on a plain visit to the home page:
 * not for links to a section, not after landing on another page, and not with motion reduced or paused.
 */
export const INTRO_SCRIPT = `(function(){var d=document.documentElement,s=false;try{if(localStorage.getItem("${MOTION_KEY}")==="paused"){d.dataset.motion="paused";s=true}}catch(e){}try{s=s||!!sessionStorage.getItem("${SEEN_KEY}");sessionStorage.setItem("${SEEN_KEY}","1")}catch(e){}
if(s||location.pathname!=="/"||location.hash||matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.intro="off"})()`;
