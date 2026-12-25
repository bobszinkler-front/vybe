# VYBE – Development Roadmap

A projekt részletes fejlesztési és tanulási ütemterve.

**Projekt:** VYBE  
**Fejlesztési környezet:** VSCode  
**Kezdő technológiák:** HTML5, CSS3, Vanilla JavaScript  
**Későbbi technológiák:** TypeScript, React, Next.js, Node.js, PostgreSQL

---

# PHASE 00 – Project Setup

**Cél:** A fejlesztési környezet és a projekt alapjainak kialakítása.

- [x] Projektmappa létrehozása.
- [x] VSCode projekt megnyitása.
- [x] Alapvető mappastruktúra létrehozasa.
- [x] `index.html` létrehozása.
- [x] `style.css` létrehozása.
- [x] `main.js` létrehozása.
- [x] README.md létrehozása.
- [x] ROADMAP.md létrehozása.
- [x] Git inicializálása.
- [x] GitHub repository létrehozása.
- [x] Első commit.

**Teljesítési feltétel:** A projekt lokálisan fut, a Git működik, és a GitHub repository tartalmazza az alapfájlokat.

---

# PHASE 01 – HTML5 Structure

**Cél:** A zenelejátszó teljes HTML-struktúrájának kialakítása.

### 1.1. Dokumentumstruktúra

- [x] HTML5 dokumentum létrehozása.
- [x] Metaadatok beállítása.
- [x] Viewport beállítása.
- [x] CSS és JavaScript összekapcsolása.
- [x] Favicon beállítása.

### 1.2. Alkalmazás elrendezése

- [x] Main container (.app-container)
- [x] Sidebar (.sidebar)
- [x] Main content (.main)
- [x] Header (.header)
- [x] Content Area (.content-area)
- [x] Player section (.player)
- [ ] Footer, ha szükséges. (egyenlőre nem szükséges)

### 1.3. Navigáció

- [x] Home navigáció.
- [x] Library navigáció.
- [x] Albums navigáció.
- [x] Artists navigáció.
- [x] Playlists navigáció.
- [x] Favorites navigáció.

**Cél:** A VYBE oldalsávjának navigációs rendszerét építjük fel HTML segítségével.

### 1.4. Tartalmi elemek

- [x] Albumkártyák. (Elkészítettük a VYBE kezdőlapján található Featured Albums szekció HTML-struktúráját.)
- [x] Zeneszámok listája. (Elkészítettük a VYBE kezdőlapján található „Recently Played” szekciót.)
- [x] Előadói információk. (Elkészítettük a Popular Artists szekciót, amelyben az előadók képpel és névvel jelennek meg.)
- [x] Lejátszási lista elemek. (Elkészítettük a Lejátszási lista szekciót, ahol a kedvenc listák képpel és névvel jelennek meg.)
- [ ] Keresőmező. (később ...)
- [x] Lejátszóvezérlő elemei. (Elkészültek a player vezérlői)

### 1.5. Szemantika és hozzáférhetőség

- [x] Szemantikus HTML-elemek használata.
- [x] Gombok megfelelő használata.
- [x] Label elemek.
- [x] Alt attribútumok.
- [x] ARIA attribútumok szükség szerint.

**Teljesítési feltétel:** A teljes alkalmazás HTML-struktúrája elkészült, a funkciók még nem működnek.

---

# PHASE 02 – CSS3 Design System

**Cél:** A teljes felhasználói felület vizuális kialakítása.

### 2.1. Alapbeállítások

- [ ] CSS Reset.
- [ ] CSS Custom Properties.
- [ ] Színpaletta.
- [ ] Tipográfia.
- [ ] Spacing rendszer.
- [ ] Border radius rendszer.
- [ ] Shadow rendszer.

### 2.2. Layout

- [ ] Flexbox.
- [ ] CSS Grid.
- [ ] Sidebar kialakítása.
- [ ] Main content kialakítása.
- [ ] Header kialakítása.
- [ ] Player bar kialakítása.

### 2.3. Komponensek

- [ ] Gombok.
- [ ] Albumkártyák.
- [ ] Zeneszámlista.
- [ ] Navigációs elemek.
- [ ] Keresőmező.
- [ ] Progress bar.
- [ ] Volume slider.

### 2.4. Interakciós megjelenés

- [ ] Hover állapotok.
- [ ] Focus állapotok.
- [ ] Active állapotok.
- [ ] Transition effektek.
- [ ] Alapvető animációk.

### 2.5. Reszponzivitás

- [ ] Desktop nézet.
- [ ] Tablet nézet.
- [ ] Mobilnézet.
- [ ] Sidebar mobilos viselkedése.
- [ ] Player bar mobilos elrendezése.

**Teljesítési feltétel:** Egy teljes, reszponzív és vizuálisan egységes zenelejátszó felület.

---

# PHASE 03 – JavaScript Fundamentals

**Cél:** A statikus felület működő alkalmazássá alakítása.

### 3.1. JavaScript alapok

- [ ] Variables: let, const.
- [ ] Data Types.
- [ ] Operators.
- [ ] Conditions.
- [ ] Loops.
- [ ] Functions.
- [ ] Arrow Functions.
- [ ] Scope.
- [ ] Arrays.
- [ ] Objects.
- [ ] Array Methods.
- [ ] Destructuring.
- [ ] Template Literals.

### 3.2. DOM és eseménykezelés

- [ ] DOM kiválasztás.
- [ ] DOM módosítás.
- [ ] Event Listeners.
- [ ] Event Object.
- [ ] Event Bubbling.
- [ ] Event Delegation.
- [ ] Form kezelés.

### 3.3. Zenelejátszás – HTMLAudioElement

- [ ] Audio objektum létrehozása.
- [ ] Zenefájl betöltése.
- [ ] Play.
- [ ] Pause.
- [ ] Next.
- [ ] Previous.
- [ ] Volume.
- [ ] Mute.
- [ ] Current Time.
- [ ] Duration.
- [ ] Seek.
- [ ] Progress Bar.
- [ ] Ended Event.
- [ ] Error Event.

### 3.4. Lejátszási logika

- [ ] Aktuális zeneszám kezelése.
- [ ] Zeneszámok közötti váltás.
- [ ] Shuffle.
- [ ] Repeat.
- [ ] Automatikus továbblépés.
- [ ] Lejátszási állapot kezelése.

**Teljesítési feltétel:** A zenelejátszó minden alapvető lejátszási funkciója működik.

---

# PHASE 04 – Advanced JavaScript

**Cél:** A projekt belső logikájának és adatkezelésének fejlesztése.

### 4.1. Modern JavaScript

- [ ] ES Modules.
- [ ] Import / Export.
- [ ] Classes.
- [ ] Map és Set.
- [ ] Spread és Rest.
- [ ] Optional Chaining.
- [ ] Nullish Coalescing.

### 4.2. Aszinkron működés

- [ ] Callback alapok.
- [ ] Promise.
- [ ] Async / Await.
- [ ] Fetch API.
- [ ] Try / Catch.
- [ ] JSON feldolgozás.

### 4.3. Zenei adatkezelés

- [ ] Külön zenei adatmodul létrehozása.
- [ ] Zeneszámok objektumainak kialakítása.
- [ ] Albumadatok kezelése.
- [ ] Előadók kezelése.
- [ ] Dinamikus zeneszámlista.
- [ ] Keresés.
- [ ] Szűrés.
- [ ] Rendezés.

### 4.4. Felhasználói funkciók

- [ ] Kedvencek.
- [ ] Playlist létrehozás.
- [ ] Playlist törlés.
- [ ] Playlist átnevezés.
- [ ] Zeneszám hozzáadása playlisthez.
- [ ] Zeneszám eltávolítása playlistből.
- [ ] Lejátszási előzmények.

### 4.5. Helyi adattárolás

- [ ] LocalStorage.
- [ ] JSON.stringify.
- [ ] JSON.parse.
- [ ] Kedvencek mentése.
- [ ] Playlist mentése.
- [ ] Lejátszási beállítások mentése.
- [ ] Adatok visszatöltése alkalmazásindításkor.

### 4.6. Kódstruktúra

- [ ] JavaScript modulok szétválasztása.
- [ ] Player modul.
- [ ] UI modul.
- [ ] Data modul.
- [ ] Storage modul.
- [ ] Search modul.
- [ ] Egységes kódstruktúra kialakítása.

**Teljesítési feltétel:** Az alkalmazás dinamikusan kezeli a zenei könyvtárat, a lejátszási listákat és a felhasználói beállításokat.

---

# PHASE 05 – TypeScript Migration

**Cél:** A Vanilla JavaScript alkalmazás fokozatos átállítása TypeScriptre.

### 5.1. TypeScript alapok

- [ ] TypeScript telepítése.
- [ ] tsconfig.json.
- [ ] Primitive Types.
- [ ] Arrays.
- [ ] Objects.
- [ ] Interfaces.
- [ ] Type Aliases.
- [ ] Union Types.
- [ ] Literal Types.
- [ ] Functions.
- [ ] Generics.
- [ ] Type Narrowing.

### 5.2. Projekt migráció

- [ ] Zenei adatmodellek típusozása.
- [ ] Player típusozása.
- [ ] Audio API típusozása.
- [ ] UI modulok átírása.
- [ ] Storage modul átírása.
- [ ] Hibák javítása.
- [ ] JavaScript fájlok fokozatos kiváltása.

**Teljesítési feltétel:** Az alkalmazás TypeScript-alapokon működik, a korábbi funkciók elvesztése nélkül.

---

# PHASE 06 – React + TypeScript

**Cél:** A projekt modern, komponensalapú újraépítése.

### 6.1. React alapok

- [ ] React projekt inicializálása Vite segítségével.
- [ ] JSX / TSX.
- [ ] Function Components.
- [ ] Props.
- [ ] Conditional Rendering.
- [ ] Lists és Keys.
- [ ] Event Handling.
- [ ] useState.
- [ ] useEffect.
- [ ] useRef.

### 6.2. Komponensarchitektúra

- [ ] Sidebar komponens.
- [ ] Header komponens.
- [ ] AlbumCard komponens.
- [ ] TrackList komponens.
- [ ] TrackItem komponens.
- [ ] Player komponens.
- [ ] Playlist komponens.
- [ ] Search komponens.
- [ ] Settings komponens.

### 6.3. Haladó React

- [ ] Custom Hooks.
- [ ] Context API.
- [ ] useReducer.
- [ ] Központi Player Context.
- [ ] Központi zenei könyvtár.
- [ ] Komponensek közötti adatkommunikáció.
- [ ] React Router.
- [ ] Hibakezelés.

### 6.4. Alkalmazás migrációja

- [ ] Korábbi JavaScript funkciók átültetése.
- [ ] Lejátszó újraépítése.
- [ ] Playlist kezelés.
- [ ] Kedvencek kezelése.
- [ ] Keresés.
- [ ] LocalStorage integráció.
- [ ] UI optimalizálás.

**Teljesítési feltétel:** A zenelejátszó React + TypeScript alkalmazásként működik.

---

# PHASE 07 – Advanced Frontend

**Cél:** Haladó multimédiás és felhasználói funkciók fejlesztése.

### 7.1. Web Audio API

- [ ] AudioContext.
- [ ] MediaElementAudioSourceNode.
- [ ] GainNode.
- [ ] BiquadFilterNode.
- [ ] AnalyserNode.
- [ ] Equalizer.
- [ ] Audio Visualizer.

### 7.2. Felhasználói élmény

- [ ] Billentyűparancsok.
- [ ] Drag & Drop.
- [ ] Playlist sorrend módosítása.
- [ ] Animációk.
- [ ] Loading állapotok.
- [ ] Error állapotok.
- [ ] Toast értesítések.

### 7.3. PWA

- [ ] Web App Manifest.
- [ ] Service Worker.
- [ ] Telepíthetőség.
- [ ] Offline működés.
- [ ] Cache kezelés.

**Teljesítési feltétel:** Haladó frontend funkciókkal rendelkező alkalmazás.

---

# PHASE 08 – Next.js (Optional)

**Cél:** A React alkalmazás Next.js-alapú architektúrára alakítása, ha a projekt szerveroldali funkciói ezt indokolják.

- [ ] Next.js telepítése.
- [ ] App Router.
- [ ] Layout.
- [ ] Pages.
- [ ] Server Components.
- [ ] Client Components.
- [ ] Routing.
- [ ] Route Handlers.
- [ ] Server Actions.
- [ ] Environment Variables.
- [ ] Szerveroldali adatkezelés.

**Teljesítési feltétel:** A frontend Next.js környezetben működik.

---

# PHASE 09 – Backend & Database

**Cél:** Saját backend és adatbázis kialakítása.

### 9.1. Node.js

- [ ] Node.js alapok.
- [ ] npm.
- [ ] Express.js vagy más backend keretrendszer.
- [ ] REST API.
- [ ] HTTP metódusok.
- [ ] Request / Response.
- [ ] Middleware.
- [ ] Hibakezelés.

### 9.2. PostgreSQL

- [ ] PostgreSQL telepítése.
- [ ] Adatbázis létrehozása.
- [ ] Táblák létrehozása.
- [ ] SQL alapok.
- [ ] CRUD műveletek.
- [ ] Kapcsolatok.
- [ ] Primary Key.
- [ ] Foreign Key.
- [ ] Indexek.
- [ ] Adatbázis-integráció.

### 9.3. Felhasználói rendszer

- [ ] Regisztráció.
- [ ] Bejelentkezés.
- [ ] Jelszó biztonságos tárolása.
- [ ] Session vagy token alapú hitelesítés.
- [ ] Felhasználói profil.
- [ ] Jogosultságkezelés.

### 9.4. Zenei adatok szerveroldali kezelése

- [ ] Zeneszámok adatbázisa.
- [ ] Albumok adatbázisa.
- [ ] Előadók adatbázisa.
- [ ] Kedvencek mentése.
- [ ] Playlist mentése.
- [ ] Lejátszási előzmények.
- [ ] Zenei fájlok szerveroldali tárolása.
- [ ] API integráció.

**Teljesítési feltétel:** Többfelhasználós, adatbázissal rendelkező zenei alkalmazás.

---

# PHASE 10 – Testing & Deployment

**Cél:** Az alkalmazás tesztelése és éles környezetbe helyezése.

- [ ] Unit testing.
- [ ] Integration testing.
- [ ] E2E testing.
- [ ] Hibák javítása.
- [ ] Teljesítményoptimalizálás.
- [ ] Accessibility ellenőrzés.
- [ ] SEO, ahol releváns.
- [ ] Production build.
- [ ] Hosting.
- [ ] Domain beállítása.
- [ ] Éles alkalmazás tesztelése.

**Teljesítési feltétel:** Az alkalmazás online elérhető és stabilan működik.

---

# Fejlesztési szabályok

1. Egyszerre egy mérföldkövön dolgozunk.
2. Egy feladatot csak akkor jelölünk késznek, ha megértettük és teszteltük.
3. Minden új technológiát gyakorlati feladaton keresztül tanulunk.
4. Nem másolunk be olyan kódot, amelynek működését nem értjük.
5. A meglévő funkciókat minden nagyobb átalakítás után ellenőrizzük.
6. Minden jelentős fejlesztési szakasz végén Git commit készül.
7. A dokumentációt folyamatosan frissítjük.
8. A technológiák sorrendje módosítható, ha a projekt fejlődése indokolja.

---

# Aktuális fejlesztési állapot

**Jelenlegi fázis:** PHASE 00 – Project Setup

**Következő feladat:** Projektstruktúra létrehozása és Git inicializálása.

**Projekt státusza:** Planning / Not Started
