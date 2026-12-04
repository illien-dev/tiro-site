## Eco · keyword report: Tiro

**Project:** Web del producto Tiro, una app de escritorio gratuita y de código abierto para Windows y Mac que escribe lo que dictas en la aplicación donde estabas escribiendo, sin muletillas, con todo funcionando en tu equipo.  
**Audience:** Personas que escriben todo el día y preferirían hablar (oficina, soporte, ventas, escritores, desarrolladores), muchas no técnicas, que quieren escribir con la voz en cualquier programa de su PC con Windows o de su Mac.

**Research:** 229 autocomplete queries (en google 128, es google 101), 14 competitors.
**Search results** (top 10): dictation software for mac [en]: 10 page; dictation software for windows [en]: 8 page; free dictation software [en]: 10 page; voice typing for windows [en]: 4 page; dictado por voz gratis [es]: 9 page; dictado por voz para pc [es]: 5 page; dictado por voz para windows [es]: 6 page; programa de dictado por voz [es]: 9 page.
dictado por voz gratis / programa de dictado por voz: 4 shared results.
Your position in those results before the changes: dictation software for mac [en]: not in the first 10; dictation software for windows [en]: not in the first 8; free dictation software [en]: not in the first 10; voice typing for windows [en]: not in the first 4; dictado por voz gratis [es]: not in the first 9; dictado por voz para pc [es]: not in the first 5; dictado por voz para windows [es]: not in the first 6; programa de dictado por voz [es]: not in the first 9.

**Keyword map:** 8 primary, 14 secondary, 12 long-tail, 11 discarded.

| Keyword | Lang | Tier | Placed in |
|---|---|---|---|
| dictation software for mac | en | primary | body, lead |
| dictation software for windows | en | primary | h2, jsonld, meta, og, title |
| free dictation software | en | primary | body, jsonld, meta, og, title |
| voice typing for windows | en | primary | body, h1 |
| dictado por voz gratis | es | primary | body, og, title |
| dictado por voz para pc | es | primary | body, lead |
| dictado por voz para windows | es | primary | h1, meta, og |
| programa de dictado por voz | es | primary | body, h2, lead |
| offline speech to text | en | secondary | body, h3 |
| speech to text for windows | en | secondary | body |
| superwhisper alternative | en | secondary | body |
| voice dictation for windows | en | secondary | - |
| voice dictation software | en | secondary | body |
| voice typing for mac | en | secondary | body |
| wispr flow alternative | en | secondary | body, h3 |
| alternativa wispr flow | es | secondary | h3 |
| dictado por voz en mac | es | secondary | body |
| dictado por voz sin conexión | es | secondary | body, h3 |
| escribir con la voz en pc | es | secondary | - |
| escribir con la voz en windows | es | secondary | - |
| software de dictado por voz | es | secondary | body |
| voz a texto para pc | es | secondary | body |

long-tail: 6/12 · dictation software for writers, dictation software for word, voice typing windows 11 not working, mac dictation not working, dictation software open source, ai dictation for meetings, dictado por voz para word, dictado por voz windows 11 no funciona, como escribir hablando en el ordenador, programa 

Dropped [en]: voice typing online (Tiro es una app de escritorio, no una web: prometer 'online' sería falso.); dictation software for lawyers (5 apariciones, pero quien lo busca quiere Dragon Legal o dictado jurídico con transcripción de grabaciones; Tiro no tiene vocabulario legal ni nada que diga eso.); dictation app for iphone (Tiro solo corre en Windows y Mac; no hay app de iPhone, iPad ni Android.); typing hurts (Las sugerencias son dolor físico ('forearm', 'wrists', 'fingers'): búsquedas médicas; la web no tiene una respuesta verdadera sobre salud.); voice dictation meaning (4 apariciones, pero es una definición; quien lo busca no quiere instalar nada.); dragon naturally speaking alternative (Pocas sugerencias (3) y la tabla no compara con Dragon; nombrarlo exigiría una comparación nueva y comprobada.)

Dropped [es]: dictado por voz online (Tiro es una app de escritorio, no una web: prometer 'online' sería falso.); voz a texto sin internet (Sin sugerencias; la forma que la gente escribe es 'dictado por voz sin conexión'.); dictar texto para copiar (Son textos de dictado escolar ('texto para dictar a niños de tercer grado').); dictado por voz whatsapp (Muchas sugerencias, pero casi todas del teclado del móvil (Gboard, Samsung, Xiaomi); Tiro no está en el móvil.); programa para dictar por voz (Solo 2 apariciones y las mismas palabras que 'programa de dictado por voz' (11); dos primarios casi iguales competirían.)

**Changes:**
- `dist/index.html`: primary + secondary placements 9/23 → 22/23; long-tail 3/6 → 4/6
  - title: "Tiro: voice typing for Windows and Mac" → "Free dictation software for Windows and Mac | Tiro"
  - meta: "Voice typing for Windows and Mac in any app. What you say never leaves your computer. Free and open source." → "Talk and Tiro types clean text in any app, with no account and no word limit. Free dictation software for Windows and Mac that run"
  - lead: "Voice typing for Windows and Mac in any app. What you say never leaves your computer." → "Voice typing and dictation software for Mac and Windows, in any app. What you say never leaves your computer."
  - headings renamed: 3
- `dist/es/index.html`: primary + secondary placements 5/19 → 17/19; long-tail 0/6 → 2/6
  - title: "Tiro: dictado por voz para Windows y Mac" → "Dictado por voz gratis para Windows y Mac | Tiro"
  - meta: "Escribir con la voz en Mac y en Windows, en cualquier aplicación, sin que nada salga de tu equipo. Gratis y de" → "Habla y Tiro escribe texto limpio en cualquier aplicación, sin cuenta ni límite de palabras. Dictado por voz para Windows y Mac qu"
  - lead: "Escribir con la voz en Mac y en Windows, en cualquier aplicación, sin que nada salga de tu equipo." → "Programa de dictado por voz para PC y Mac, en cualquier aplicación. Lo que dices nunca sale de tu equipo."
  - headings renamed: 3

**Outside the repo:** none

**Lighthouse** (average of 2 pages; before: local build, after: local build): performance 71 → 100, accessibility 97 → 97, best-practices 81 → 81, seo 100 → 100.
Lab metrics, slowest page: LCP 1.5 s, CLS 0.00, TBT 0 ms (TBT is the lab stand-in for INP).
- color-contrast (ceiling): Every flagged text passes at rest (typed line 10.7:1, live words 6.7:1, 'sent' label about 8:1); axe samples it mid-animation (fade in or out), so no colour change fixes it, and changing those animations is the owner's call, listed in Pending.
- first-contentful-paint (ceiling): 1.5 s on simulated slow 4G, inside the good range (under 1.8 s); the one render-blocking request left is the 52 KB stylesheet, and inlining it measured slower here because the local antivirus strips compression from the HTML.
Measured on the local build: is-on-https and redirects-http are decided by the production host.
Field data (real Chrome users): not read. The numbers above are lab estimates.

**Humanization:** Quirón used · 18/23 en, 17/23 es features in the human band; 0 FAIL; converged; cold read 60/62: one keyword-stuffed FAQ phrase reverted in both languages

**Verification:** primary + secondary placements 39/42, 0 placements lost, 0 flags.

**What is proven:**
- In the files: 14 → 25 of the 34 researched phrases are in the text.
- Against the 14 competitor pages read: 0 carry "voice typing for windows" [en] in the title or H1; yours already did.
- Against the 14 competitor pages read: 2 carry "dictation software for windows" [en] in the title or H1; yours does now.
- Against the 14 competitor pages read: 1 carry "dictation software for mac" [en] in the title or H1; yours does now.
- Against the 14 competitor pages read: 1 carry "free dictation software" [en] in the title or H1; yours does now.
- Against the 14 competitor pages read: 2 carry "dictado por voz para windows" [es] in the title or H1; yours already did.
- Against the 14 competitor pages read: 1 carry "dictado por voz para pc" [es] in the title or H1; yours does now.
- Against the 14 competitor pages read: 0 carry "programa de dictado por voz" [es] in the title or H1; yours does now.
- Against the 14 competitor pages read: 1 carry "dictado por voz gratis" [es] in the title or H1; yours does now.
- Subtopics those pages share (a heading in one, in the text of two or more): yours covered 18 of 40, now 20. Not covered: google docs, faster than, don t, every app, win h, windows app, aqua voice, cualquier app.
- On the published site: not checked.

**Pending:**
- La web aún no está desplegada (tiro.illien.dev no resuelve): todo se midió sobre el build local. El seguimiento de posiciones (paso 9: eco.py track y Search Console) se hace después de desplegar.
- Contraste (accesibilidad 97 → 100 en / y /es/): decisión del dueño. Los tres textos marcados pasan en reposo; fallan solo a mitad de animación: la frase que se teclea en la tarjeta 'funciona en cualquier aplicación' (se desvanece al final del bucle), las palabras que entran en el widget del hero y la etiqueta 'enviado' de la tarjeta de teclas (invisible el 46% del bucle). Arreglarlo exige cambiar esas animaciones.
- En este equipo Kaspersky inyecta su script y su CSS en cada página y quita la compresión del HTML. La línea base incluye esa inyección (de ahí el rendimiento 62/80); la medición final bloquea su dominio con unlighthouse.config.ts. Comprobar compresión, caché y HTTPS en producción tras desplegar.
- El parser de resultados de eco descarta los de microsoft.com como enlaces del buscador; en 'voice typing for windows' y 'dictado por voz para windows/pc' las páginas de soporte de Microsoft son resultados reales y no se cuentan.
- Not done: commit, push, pull request.
