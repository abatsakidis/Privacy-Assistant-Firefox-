// Lightweight background service: maintains a simple tracker list and counts blocked hits per host.


const trackerHints = [
// simple heuristics / substrings — extendable via options
'googlesyndication', 'doubleclick', 'analytics', 'facebook.net', 'facebook.com', 'adsystem', 'adservice', 'scorecardresearch', 'tracking', 'tracker', 'hotjar', 'matomo', 'mixpanel'
];


// increment blocked count per site
async function incrementBlocked(host){
const key = 'blockedCounts';
const state = await browser.storage.local.get(key);
const counts = state[key] || {};
counts[host] = (counts[host] || 0) + 1;
await browser.storage.local.set({[key]:counts});
}


// message interface from content scripts
browser.runtime.onMessage.addListener(async (msg, sender) => {
if(msg.type === 'resource-scan' && sender.tab){
const host = new URL(sender.tab.url).hostname;
if(msg.resource && trackerHints.some(h=>msg.resource.includes(h))){
await incrementBlocked(host);
return {blocked:true};
}
}
});


// on installation populate defaults
browser.runtime.onInstalled.addListener(() => {
browser.storage.local.set({trackerHints});
});