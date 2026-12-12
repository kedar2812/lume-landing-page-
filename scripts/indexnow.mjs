// Tells Bing and the other IndexNow engines (which ChatGPT search and Copilot lean on) that pages changed.
// Run after a deploy: node scripts/indexnow.mjs [path ...]   (no paths: every page in the live sitemap)
// The key is public by design: the engines check it against the file of the same name at the site's root.
const HOST = "lumecrm.in";
const KEY = "fc1acd4810140fe250c3d246f3b35842";
const given = process.argv.slice(2).map((p) => `https://${HOST}${p}`);
const map = given.length ? "" : await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = given.length ? given : [...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const file = await fetch(`https://${HOST}/${KEY}.txt`);
if (!file.ok) throw new Error(`The key file isn't live yet (HTTP ${file.status}): deploy first.`);
const r = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`${urlList.length} pages sent: HTTP ${r.status} ${await r.text()}`);
process.exitCode = r.ok ? 0 : 1;
