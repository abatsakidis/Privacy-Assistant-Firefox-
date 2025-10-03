// Very lightweight content script: scans requests (via DOM elements) and neutralizes or reports suspicious URLs.


(function(){
const send = (resource)=>{
browser.runtime.sendMessage({type:'resource-scan', resource}).then(res=>{
if(res && res.blocked){
console.log('[PA] blocked resource', resource);
}
}).catch(()=>{});
}


// intercept creation of elements that could load trackers
const origCreate = Document.prototype.createElement;
Document.prototype.createElement = function(tagName, options){
const el = origCreate.call(this, tagName, options);
const attach = () => {
try{
if(el.src) send(el.src);
if(el.href) send(el.href);
}catch(e){}
}
// watch for src/href changes
const observer = new MutationObserver(()=>attach());
observer.observe(el, {attributes:true});
return el;
}


// scan existing elements
const all = [...document.querySelectorAll('script, img, iframe, link')];
all.forEach(el=>{ if(el.src) send(el.src); if(el.href) send(el.href); });


// quick heuristic: remove invisible iframes used for tracking
const iframes = document.querySelectorAll('iframe');
iframes.forEach(f=>{
try{
const rect = f.getBoundingClientRect();
if(rect.width===0 && rect.height===0) {
// neutralize
f.parentNode && f.parentNode.removeChild(f);
console.log('[PA] removed invisible iframe');
}
}catch(e){}
});


})();