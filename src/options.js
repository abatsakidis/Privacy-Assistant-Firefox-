async function load(){
const s = await browser.storage.local.get(['trackerHints','blockedCounts']);
const hints = s.trackerHints || [];
document.getElementById('hints').value = hints.join(',');
document.getElementById('counts').textContent = JSON.stringify(s.blockedCounts || {}, null, 2);
}


async function save(){
const raw = document.getElementById('hints').value;
const arr = raw.split(',').map(x=>x.trim()).filter(Boolean);
await browser.storage.local.set({trackerHints:arr});
alert('Saved');
}


async function reset(){
await browser.storage.local.set({trackerHints: [
'googlesyndication','doubleclick','analytics','facebook.net','facebook.com','adsystem','adservice','tracking'
]});
load();
alert('Reset');
}


document.getElementById('save').addEventListener('click',save);
document.getElementById('reset').addEventListener('click',reset);


load();