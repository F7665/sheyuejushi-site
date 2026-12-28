(function(){
var root=document.documentElement,key="sheyue-theme";
function read(){try{var v=localStorage.getItem(key);if(v==="dark"||v==="light")return v;}catch(e){}return matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}
function apply(t,save){root.setAttribute("data-theme",t);try{if(save)localStorage.setItem(key,t);}catch(e){}var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==="dark"?"#101310":"#f3f0e7";var b=document.getElementById("themeToggle");if(b){b.textContent=t==="dark"?"切换至浅色":"切换至深色";b.setAttribute("aria-label",t==="dark"?"切换浅色主题":"切换深色主题");b.setAttribute("aria-pressed",t==="dark"?"true":"false");}}
apply(read(),false);
var b=document.getElementById("themeToggle");
if(!b){b=document.createElement("button");b.id="themeToggle";b.type="button";b.className="theme-toggle";var n=document.querySelector("header nav");if(n)n.appendChild(b);else{b.style.cssText="position:fixed;right:18px;top:18px;z-index:100";document.body.appendChild(b);}}
b.addEventListener("click",function(){apply(root.getAttribute("data-theme")==="dark"?"light":"dark",true);});
addEventListener("storage",function(e){if(e.key===key&&(e.newValue==="dark"||e.newValue==="light"))apply(e.newValue,false);});
var mq=matchMedia("(prefers-color-scheme: dark)"),change=function(e){try{if(!localStorage.getItem(key))apply(e.matches?"dark":"light",false);}catch(x){}};if(mq.addEventListener)mq.addEventListener("change",change);else if(mq.addListener)mq.addListener(change);
})();