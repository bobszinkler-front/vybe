# VYBE

Saját fejlesztésű, _webes zenelejátszó_ alkalmazás.

**A projekt kezdetben lokálisan, böngészőben futó alkalmazás lesz. Később teljes értékű webalkalmazássá fejleszthető.**

A fejlesztés egyben tanulási projekt is:

- **HTML, CSS, JavaScript** alapoktól
- **TypeScript, React, Next.js** és backend technolókiákig



---



### 1. Projekt célja

Egy modern, _reszponzív zenelejátszó_ létrehozása, amely a fejlesztés során fokozatosan _új funkciókkal és technológiákkal_ bővül.



Zenelejátszó, amely képes:

- Helyi zenefájlok lejátszása
- Zeneszámok és albumok kezelése
- Saját lejátszási listák létrehozása
- Kedvenc zeneszámok mentése
- Zene keresése és szűrése
- Lejátszási előzmények kezelése
- Hangbeállítások módosítása
- Később: felhasználói fiókok és online zenei könyvtár kezelése



---



### 2. Tervezett funkciók

2.1 - *Alapvető zenelejátszás*

- Play / Pause
- Next / Previous
- Volume control
- Mute
- Lejátszási pozíció módosítás
- Aktuális és teljes lejátszási idő megjelenítése
- Shuffle mod
- Repeat mod
- Automatikus továbblépés a következő számra

2.2 - *Zenei könyvtár*

2.3 - *Lejátszási listák*

2.4 - *Kedvencek és személyes könyvtár*

2.5 - *Haladó funkciók*



---



### 3. Zenei források

Első verzió: **Local Music**

- A projekt saját *music/* mappájába helyezett MP3 hangfájlok

Későbbi verzió: **Felhasználói fájlok**

- Saját zenefile-ok kiválasztása
- Metaadatok feldolgozása
- Albumképek kezelése

Távlati verzió: **Online zenei könyvtár**

- Saját szerveren tárolt zenék
- Online zenei adatbázis
- Felhasználói könyvtárak
- Szerveroldali filekezelés



---



### 4. Felhasználói felület

**Tervezett főbb felületek:**

Felület:		Funkció:

*Sidebar*		Navigáció

*Home*		Kezdőlap

*Library*		Zenei kényvtár

*Albums*		Albumok

*Artists*		Előadók

*Playlists*		Lejátszási listák

*Favorites*		Kedvencek

*Search*		Keresés

*Player*		Lejátszóvezérlő

*Settings*		Beállítások



**Lejátszó vezérlősáv**

A felület alsó részén elhelyezkedő állandó vezérlősáv tartalmazza:

- Aktuális zene albumborítója
- Zeneszám címe
- Előadó neve
- Play / Pause gomb
- Előző és következő szám gombját
- Progress bart
- Hangerőszabályzót
- Shuffle és Repeat vezérlőket



### 5. Technológiai stack

**A projekt technológiai fejlesztése fokozatosan történik!**



HTML - Szemantikus struktúra

CSS - Design, layout, reszponzivitás

JS - Alkalmazáslogika

TS - Típusbiztos fejlesztés

React - Komponensalapú frontend

Next.js - Opcionális alkalmazáskeretrendszer

Node.js - Backend

PostgreSQL - Adatbázis



**További technológiák:**

- Git – verziókezelés
- GitHub – projekt tárolása és követése
- VSCode – fejlesztőkörnyezet
- Web Audio API – hangfeldolgozás és equalizer
- LocalStorage – helyi adatok mentése
- IndexedDB – későbbi összetettebb helyi adattárolás



---



### 6. Fejlesztési mérföldkövek

### PHASE 1 - HTML & CSS

- Projektstruktúra kialakítása

- HTML alapstruktúra

- Sidebar

- Fő tartalmi terület

- Zeneszámok listázása

- Alsó lejátszósáv

- CSS változók

- Flexbox és Grid

- Reszponzív kialakítás

- Sötét téma

**Eredmény:** *teljes statikus felhasználói felület*



### PHASE 2 - JavaScript Fundamentals

- DOM manipuláció

- Event Listenerek

- Függvények

- Array és Object kezelés

- ES6+

- HTMLAudioElement

- Play / Pause

- Next / Previous

- Hangerőszabályzás

- Progress bar

- Shuffle / Repeat

**Eredmény:** *működő zenelejátszó*



### PHASE 03 – Advanced JavaScript

- ES Modules.
- Import / Export.
- Async / Await.
- Promise.
- JSON.
- LocalStorage.
- Dinamikus renderelés.
- Event Delegation.
- Keresés és szűrés.
- Kedvencek.
- Playlist kezelés.
- Hibakezelés.

**Eredmény:** *funkcionálisan összetettebb alkalmazás*



### PHASE 04 – TypeScript

- TypeScript konfiguráció.
- Alaptípusok.
- Interface és Type.
- Function típusok.
- Union Types.
- Generics.
- DOM típusozás.
- Audio API típusozás.
- JavaScript-modulok fokozatos átírása.

**Eredmény:** *TypeScript-alapú alkalmazás*



### PHASE 05 – React

- React alapok.
- JSX / TSX.
- Komponensek.
- Props.
- useState.
- useEffect.
- useRef.
- Custom Hooks.
- Context API.
- Központi lejátszóállapot.
- Komponensalapú architektúra.

**Eredmény:** *React + TypeScript zenelejátszó*



### PHASE 06 – Advanced Frontend

- Web Audio API.
- Equalizer.
- Audio Visualizer.
- Billentyűparancsok.
- Drag & Drop.
- Animációk.
- PWA.
- Offline működés.

**Eredmény:** *haladó frontend alkalmazás*



### PHASE 07 – Next.js (opcionális)

- Next.js alapok.
- App Router.
- Layout és Page.
- Server és Client Components.
- API végpontok.
- Környezeti változók.
- Szerveroldali adatkezelés.



---



### 7. Fejlesztési alapelvek

1. Minden technológiát a megfelelő sorrendben tanulunk.
2. Az új ismereteket azonnal beépítjük a projektbe.
3. Nem használunk olyan megoldásokat, amelyeket még nem értünk.
4. A kód legyen átlátható, moduláris és újrafelhasználható.
5. A korábbi mérföldkövek működőképesek maradjanak.
6. Minden jelentős fejlesztést Git commitban rögzítünk.
7. A dokumentációt folyamatosan frissítjük.
8. A JavaScript-verziót úgy építjük fel, hogy később TypeScriptre és Reactre lehessen migrálni.



**Javaslat:** ezt tekintsük a projekt alapdokumentumának. Következőként készítsük el külön a `ROADMAP.md` fájlt, amelyben már a konkrét fejlesztési feladatokat, azok sorrendjét és teljesítési feltételeit követjük.