(function(){
var root=document.documentElement,key="sheyue-theme";
var moon='<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
var sun='<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6"/></svg>';
function read(){try{var v=localStorage.getItem(key);if(v==="dark"||v==="light")return v;}catch(e){}return matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}
function apply(t,save){root.setAttribute("data-theme",t);try{if(save)localStorage.setItem(key,t);}catch(e){}var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==="dark"?"#101310":"#f3f0e7";var b=document.getElementById("themeToggle");if(b){b.innerHTML=moon+sun;b.setAttribute("aria-label",t==="dark"?"切换浅色主题":"切换深色主题");b.setAttribute("title",t==="dark"?"切换至浅色主题":"切换至深色主题");b.setAttribute("aria-pressed",t==="dark"?"true":"false");}}
apply(read(),false);
var b=document.getElementById("themeToggle");
if(!b){b=document.createElement("button");b.id="themeToggle";b.type="button";var n=document.querySelector("header nav");if(n)n.appendChild(b);else{b.style.cssText="position:fixed;right:18px;top:18px;z-index:100";document.body.appendChild(b);}}
b.className="ico-btn theme-toggle";b.innerHTML=moon+sun;
b.addEventListener("click",function(){apply(root.getAttribute("data-theme")==="dark"?"light":"dark",true);});
addEventListener("storage",function(e){if(e.key===key&&(e.newValue==="dark"||e.newValue==="light"))apply(e.newValue,false);});
var mq=matchMedia("(prefers-color-scheme: dark)"),change=function(e){try{if(!localStorage.getItem(key))apply(e.matches?"dark":"light",false);}catch(x){}};if(mq.addEventListener)mq.addEventListener("change",change);else if(mq.addListener)mq.addListener(change);
})();