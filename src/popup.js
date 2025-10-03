const logOut = (t) => {
const el = document.getElementById('log-output');
el.textContent = `[${new Date().toLocaleTimeString()}] ${t}\n` + el.textContent;
}


async function getActiveTab() {
const tabs = await browser.tabs.query({active:true,currentWindow:true});
return tabs[0];
}


async function refreshStatus(){
const tab = await getActiveTab();
const site = new URL(tab.url).hostname;
document.getElementById('site').textContent = site;


const res = await browser.storage.local.get('blockedCounts')
const counts = res.blockedCounts || {};
document.getElementById('blocked-count').textContent = counts[site] || 0;
logOut('Refreshed status for ' + site);
}


async function toggleSiteRules(){
const tab = await getActiveTab();
const site = new URL(tab.url).hostname;
const key = `siteRules_${site}`;
const obj = await browser.storage.local.get(key);
const enabled = obj[key] === undefined ? true : !obj[key];
await browser.storage.local.set({[key]:enabled});
logOut(`${enabled? 'Enabled' : 'Disabled'} site rules for ${site}`);
refreshStatus();
}


async function clearCookies(){
const tab = await getActiveTab();
const site = new URL(tab.url);
try{
const cs = await browser.cookies.getAll({domain: site.hostname});
await Promise.all(cs.map(c=>browser.cookies.remove({url:(site.protocol + '//' + site.hostname + (c.path||'/')), name:c.name})))
logOut(`Cleared ${cs.length} cookies for ${site.hostname}`);
}catch(e){
logOut('Cookie clear error: ' + e.message);
}
}


async function openOptions(){
await browser.runtime.openOptionsPage();
}


document.getElementById('toggle-site').addEventListener('click',toggleSiteRules);
document.getElementById('clear-cookies').addEventListener('click',clearCookies);
document.getElementById('open-options').addEventListener('click',openOptions);


refreshStatus();