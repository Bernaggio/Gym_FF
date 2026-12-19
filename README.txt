CESTA NA 85 - aplikace do telefonu (PWA)

Obsah: index.html, manifest.webmanifest, sw.js, ikony (png). Žádná instalace ani build, je to statická stránka.

NASAZENÍ PŘES GITHUB + VERCEL (stejně jako španělská appka)
1. Na GitHubu vytvoř nový repozitář (např. cesta-na-85) a nahraj do něj všechny soubory z této složky do kořene.
2. Na vercel.com dej Add New > Project, vyber repozitář, Framework Preset: Other, nic dalšího neměň, Deploy.
3. Vercel ti dá adresu (https://cesta-na-85.vercel.app). Otevři ji v telefonu.

(Alternativa: GitHub Pages. V repozitáři Settings > Pages > Deploy from branch > main, složka root.)

PŘIDÁNÍ NA PLOCHU
- iPhone (Safari): Sdílet > Přidat na plochu.
- Android (Chrome): menu ⋮ > Nainstalovat aplikaci / Přidat na plochu.

POSTUP SE ULOŽÍ JEN V TELEFONU (localStorage). Z odkazu v Claude ho převedeš takto: ve staré verzi Start > Exportovat, zkopíruj text, v nové aplikaci Start > vlož > Načíst. Postup z prohlížeče a z aplikace na ploše může být na iPhonu oddělený, proto se zálohou před přechodem.
