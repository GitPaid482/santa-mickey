/** localStorage key that remembers a visitor who said they are a grown-up. */
export const GROWN_UP_KEY = "santa-mickey-grown-up";

/**
 * Add this to the end of the site address to skip the grown-up question,
 * for example https://santamickey.com/?grown-up
 * Handy for sending the site straight to a parent or an event planner.
 */
export const BYPASS_PARAM = "grown-up";

/** Where the "I'm a kid" button sends children. */
export const KIDS_URL = "https://www.santa.com/kids";

/** id of the element that wraps the whole site, so the gate can make it untouchable. */
export const SITE_WRAPPER_ID = "site";

/** Runs before the first paint so returning grown-ups, and people with the bypass link, never see the gate. */
export const grownUpGateScript = `(function(){try{var d=document.documentElement,k="${GROWN_UP_KEY}";if(new URLSearchParams(location.search).has("${BYPASS_PARAM}")){d.setAttribute("data-grown-up","");localStorage.setItem(k,"1")}else if(localStorage.getItem(k)==="1")d.setAttribute("data-grown-up","")}catch(e){}})()`;
