# VYBE -- Development Roadmap

A VYBE fejlesztési és tanulási ütemterve.

**Projekt:** VYBE -- személyes, lokális zenelejátszó\
**Környezet:** VSCode\
**Kezdő technológiák:** HTML5, CSS3, Vanilla JavaScript\
**Későbbi technológiák:** TypeScript, React; további technológiák csak
szükség esetén

------------------------------------------------------------------------

# PHASE 00 -- Project Setup

**Cél:** A fejlesztési környezet és a projekt alapjainak előkészítése.

-   [x] Projektmappa létrehozása.
-   [x] VSCode projekt megnyitása.
-   [x] Alapvető projektfájlok létrehozása.
-   [x] README.md létrehozása.
-   [x] ROADMAP.md létrehozása.
-   [x] Git inicializálása.
-   [x] GitHub repository létrehozása.
-   [x] Első commit.

**Teljesítési feltétel:** A projekt és a verziókezelés rendelkezésre
áll.

------------------------------------------------------------------------

# PHASE 01 -- Minimal HTML Structure

**Cél:** Csak az első verzióhoz szükséges HTML-elemek létrehozása. A
korábbi, összetett felületet nem kell továbbépíteni.

## 1.1. Alapdokumentum

-   [ ] HTML5 dokumentum ellenőrzése.
-   [ ] Metaadatok és viewport beállítása.
-   [ ] CSS és JavaScript összekapcsolása.
-   [ ] Alapvető szemantikus struktúra.

## 1.2. Lejátszófelület

-   [ ] Egyszerű alkalmazáskonténer.
-   [ ] Zenei lista területe.
-   [ ] Add Music gomb és fájlválasztó.
-   [ ] Aktuális zeneszám adatai.
-   [ ] Play / Pause gomb.
-   [ ] Previous / Next gombok.
-   [ ] Lejátszási pozíció és időadatok.
-   [ ] Hangerőszabályzó.

## 1.3. Hozzáférhetőség és ellenőrzés

-   [ ] Szemantikus HTML-elemek.
-   [ ] Gombok megfelelő type attribútuma.
-   [ ] Űrlapvezérlők címkézése.
-   [ ] Képek megfelelő alt attribútuma, ha van kép.
-   [ ] Szükséges ARIA-címkék.
-   [ ] HTML-struktúra ellenőrzése.

**Teljesítési feltétel:** A minimális lejátszófelület HTML-struktúrája
elkészült, funkciók nélkül.

------------------------------------------------------------------------

# PHASE 02 -- Minimal CSS

**Cél:** Egyszerű, jól olvasható és használható felület. Nem cél a
teljes design rendszer vagy az összetett reszponzív felület.

## 2.1. Alapstílusok

-   [ ] Egyszerű CSS reset.
-   [ ] Alap háttér- és szövegszínek.
-   [ ] A VYBE fő színpalettájának beállítása.
-   [ ] Betűtípus és alapvető méretek.
-   [ ] Alapvető térközök és lekerekítések.

## 2.2. Elrendezés

-   [ ] Fő konténer kialakítása.
-   [ ] Zenei lista elrendezése.
-   [ ] Lejátszóvezérlő elrendezése.
-   [ ] Borítókép és zeneszámadatok elhelyezése.

## 2.3. Alapvető állapotok

-   [ ] Gombok alapstílusa.
-   [ ] Hover és focus állapotok.
-   [ ] Lejátszott vagy kijelölt zeneszám vizuális jelzése.
-   [ ] Alapvető mobilnézet ellenőrzése.

**Teljesítési feltétel:** A lejátszó egyszerű, áttekinthető és
használható megjelenést kap.

------------------------------------------------------------------------

# PHASE 03 -- JavaScript Fundamentals

**Cél:** A JavaScript alapjainak megtanulása és alkalmazása a lejátszó
működésének kialakításához.

## 3.1. JavaScript alapok

-   [ ] const és let.
-   [ ] Alapvető adattípusok.
-   [ ] Operátorok.
-   [ ] Feltételek.
-   [ ] Ciklusok.
-   [ ] Függvények.
-   [ ] Arrow function.
-   [ ] Scope.
-   [ ] Tömbök.
-   [ ] Objektumok.
-   [ ] Alapvető tömbmetódusok.
-   [ ] Template literals.

## 3.2. DOM és eseménykezelés

-   [ ] DOM-elemek kiválasztása.
-   [ ] Tartalom és attribútumok módosítása.
-   [ ] Eseménykezelők.
-   [ ] Click esemény.
-   [ ] Űrlap és fájlválasztó eseményei.
-   [ ] Dinamikus HTML-elemek létrehozása.

## 3.3. Zenefájlok kiválasztása

-   [ ] Fájlok kiválasztása az input type=file segítségével.
-   [ ] Több fájl kiválasztásának engedélyezése.
-   [ ] Hangfájlok szűrése.
-   [ ] A kiválasztott fájlok adatainak megismerése.
-   [ ] A kiválasztott zenék megjelenítése a listában.
-   [ ] Zeneszám kiválasztása a listából.

## 3.4. Alapvető zenelejátszás

-   [ ] HTMLAudioElement megismerése.
-   [ ] Zenefájl betöltése.
-   [ ] Play.
-   [ ] Pause.
-   [ ] Aktuális zeneszám kezelése.
-   [ ] Previous.
-   [ ] Next.
-   [ ] Hangerőszabályzás.
-   [ ] Némítás.
-   [ ] Aktuális lejátszási idő.
-   [ ] Teljes időtartam.
-   [ ] Lejátszási pozíció módosítása.
-   [ ] Progress bar frissítése.
-   [ ] Következő szám indítása a lejátszás végén.
-   [ ] Alapvető hibakezelés.

**Teljesítési feltétel:** A felhasználó zenefájlokat választ ki,
listából számot indít, és használni tudja az alapvető
lejátszóvezérlőket.

------------------------------------------------------------------------

# PHASE 04 -- JavaScript és helyi adattárolás

**Cél:** A kód rendezése és a zenei könyvtár használhatóságának
továbbfejlesztése.

## 4.1. JavaScript modulok

-   [ ] ES Modules.
-   [ ] Import és Export.
-   [ ] Kód szétválasztása felelősségi körök szerint.
-   [ ] Player és UI logika elkülönítése.

## 4.2. Zenei adatok

-   [ ] Zeneszámok adatmodellje.
-   [ ] Fájl és megjelenített metaadatok elkülönítése.
-   [ ] A zenei lista dinamikus frissítése.
-   [ ] Keresés cím és előadó alapján.
-   [ ] Rendezés, ha szükséges.

## 4.3. Tartós helyi könyvtár

-   [ ] Böngésző fájlhozzáférési lehetőségeinek megismerése.
-   [ ] IndexedDB alapok.
-   [ ] Kiválasztott zenék tartós kezelésének megtervezése.
-   [ ] Könyvtár visszaállítása újraindítás után.
-   [ ] Hiányzó vagy már nem elérhető fájlok kezelése.

**Teljesítési feltétel:** A zenei könyvtár használhatóbbá válik, és a
kiválasztott zenék újbóli elérésének megoldása elkészül.

------------------------------------------------------------------------

# PHASE 05 -- Későbbi kényelmi funkciók

**Cél:** Csak az alaplejátszó elkészülte után szükséges funkciók
hozzáadása.

-   [ ] Kedvencek.
-   [ ] Shuffle.
-   [ ] Repeat.
-   [ ] Saját playlistek.
-   [ ] Metaadatok és albumborítók kezelése.
-   [ ] Billentyűparancsok.

**Teljesítési feltétel:** A kiválasztott kiegészítő funkciók stabilan
működnek.

------------------------------------------------------------------------

# PHASE 06 -- TypeScript

**Cél:** A már ismert JavaScript-kód fokozatos továbbfejlesztése
TypeScript használatával.

-   [ ] TypeScript és konfiguráció megismerése.
-   [ ] Alaptípusok.
-   [ ] Tömbök és objektumok típusozása.
-   [ ] Type és Interface.
-   [ ] Függvények típusozása.
-   [ ] Union típusok.
-   [ ] DOM és Audio API típusozása.
-   [ ] A projekt fokozatos átírása.

**Teljesítési feltétel:** A lejátszó TypeScript-alapokon is működik.

------------------------------------------------------------------------

# PHASE 07 -- React

**Cél:** A projekt komponensalapú újraépítése, miután a JavaScript és
TypeScript alapjai már stabilak.

-   [ ] React alapok.
-   [ ] JSX / TSX.
-   [ ] Komponensek.
-   [ ] Props.
-   [ ] Listák és feltételes renderelés.
-   [ ] Eseménykezelés.
-   [ ] useState.
-   [ ] useEffect.
-   [ ] useRef.
-   [ ] A lejátszó komponensekre bontása.
-   [ ] Központi lejátszóállapot kialakítása.

**Teljesítési feltétel:** A VYBE React + TypeScript alkalmazásként
működik, az alapvető lejátszási funkciók megtartásával.

------------------------------------------------------------------------

# PHASE 08 -- Opcionális további fejlesztések

Ezek csak akkor kerülnek elő, ha a használat vagy a tanulási cél
indokolja.

-   [ ] Web Audio API és equalizer.
-   [ ] Audio visualizer.
-   [ ] Drag & Drop.
-   [ ] PWA és offline működés.
-   [ ] Next.js.
-   [ ] Backend és adatbázis.
-   [ ] Online könyvtár vagy eszközök közötti szinkronizálás.

------------------------------------------------------------------------

# Fejlesztési szabályok

1.  Egyszerre egy feladaton dolgozunk.
2.  Először a legegyszerűbb működő megoldást készítjük el.
3.  A kódot én írom; a segítség magyarázatból, ellenőrzésből és
    hibakeresésből áll.
4.  Nem lépünk tovább, amíg az aktuális feladatot nem értem.
5.  Nem vezetünk be előre olyan technológiát, amelyre még nincs szükség.
6.  Minden nagyobb mérföldkő végén tesztelünk és Git commitot készítünk.
7.  A README és a ROADMAP a tényleges állapotot tükrözi.

------------------------------------------------------------------------

# Aktuális fejlesztési állapot

**Aktuális cél:** A VYBE egyszerű, lokális zenelejátszóként történő
újratervezése.

**Következő feladat:** A minimális HTML-struktúra meghatározása és
kialakítása.

**Státusz:** Újratervezés / Minimal VYBE 1.0
