CESTA NA 85 - aplikace do telefonu se synchronizací

Soubory: index.html, api/sync.js, package.json, manifest.webmanifest, sw.js, ikony.
Nahraj je všechny do kořene GitHub repozitáře (složka api musí zůstat jako api/sync.js) a Vercel nasadí.

SYNCHRONIZACE POSTUPU (jednorázové nastavení ve Vercelu)
1. Vercel > tvůj projekt > záložka Storage > Create Database > Upstash (Redis) > Free plan > Connect to project.
   Vercel sám přidá proměnné prostředí (KV_REST_API_URL a KV_REST_API_TOKEN, nebo UPSTASH_REDIS_REST_*).
2. Settings > Environment Variables > přidej SYNC_KEY a jako hodnotu zvol vlastní heslo/frázi (aspoň 12 znaků).
3. Deployments > tři tečky u posledního nasazení > Redeploy (proměnné se načtou až po novém nasazení).
4. V telefonu otevři appku, záložka Start > Synchronizace > vlož stejné heslo > Zapnout.
   Totéž udělej na každém dalším zařízení. Pak se postup sám propisuje, kdykoli jsi online
   (po změně, při návratu do aplikace a jednou za minutu). Offline se vše ukládá v zařízení a odešle se později.

PŘENOS STARÉHO POSTUPU: Start > Záloha > vlož text zálohy > Načíst.
