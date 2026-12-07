document.querySelectorAll("[data-year]").forEach(n=>n.textContent=new Date().getFullYear());
const menu=document.querySelector(".menu-toggle");
if(menu)menu.addEventListener("click",()=>{const nav=document.querySelector(".site-header nav");const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close menu":"Open menu")});
const themeButton=document.querySelector(".theme-toggle"),root=document.documentElement;
const storedTheme=(()=>{try{return localStorage.getItem("uifetti-theme")}catch{return null}})();
const preferredDark=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches;
function setTheme(theme,save){root.dataset.theme=theme;root.style.colorScheme=theme;if(themeButton){themeButton.querySelector("span").textContent=theme==="dark"?"☀":"☾";themeButton.setAttribute("aria-label",theme==="dark"?"Switch to light mode":"Switch to dark mode");themeButton.title=theme==="dark"?"Switch to light mode":"Switch to dark mode"}if(save){try{localStorage.setItem("uifetti-theme",theme)}catch{}}}
setTheme(storedTheme==="dark"||storedTheme==="light"?storedTheme:(preferredDark?"dark":"light"),false);
if(themeButton)themeButton.addEventListener("click",()=>setTheme(root.dataset.theme==="dark"?"light":"dark",true));
document.addEventListener("click",async e=>{const b=e.target.closest("[data-copy]");if(!b)return;const target=document.getElementById(b.dataset.copy);if(!target)return;try{await navigator.clipboard.writeText(target.textContent);b.textContent="Copied";setTimeout(()=>b.textContent="Copy code",1400)}catch{b.textContent="Select code to copy"}});
