# VYBE

**VYBE** egy személyes, lokális zenelejátszó, amelyben a saját
zenefájljaimat gyűjthetem és hallgathatom.

A projekt célja egy egyszerű, jól használható zenelejátszó elkészítése,
miközben fokozatosan megtanulom a webfejlesztéshez szükséges
technológiákat.

## 1. Projekt célja

Egy olyan saját zenelejátszó létrehozása, amelyben én választom ki a
számítógépemen található zenefájlokat, majd egy közös könyvtárból
lejátszhatom őket.

**Első cél:** működő lokális zenelejátszó néhány alapfunkcióval. Nem cél
egy Spotify-szerű, összetett platform létrehozása.

## 2. VYBE 1.0 -- Alapfunkciók

-   Zenefájlok kézi kiválasztása és hozzáadása.
-   A hozzáadott zeneszámok megjelenítése egyszerű listában.
-   Aktuális zeneszám címe, előadója és borítóképe, ha rendelkezésre
    áll.
-   Play / Pause.
-   Előző / Következő szám.
-   Lejátszási pozíció megjelenítése és módosítása.
-   Aktuális és teljes lejátszási idő.
-   Hangerőszabályzás.

A támogatott hangformátumok a böngésző lejátszási képességeitől
függenek.

## 3. Későbbi lehetőségek

Ezek nem részei az első verziónak. Csak az alaplejátszó stabil működése
után kerülnek elő:

-   A zenekönyvtár megőrzése újraindítás után.
-   Kedvencek és saját playlistek.
-   Keresés és rendezés.
-   Shuffle és Repeat.
-   Metaadatok és albumborítók kezelése.
-   Billentyűparancsok.
-   Távlati lehetőségként online könyvtár vagy eszközök közötti
    szinkronizálás.

## 4. Működési elv

Az első verzió böngészőben futó alkalmazás lesz.

1.  A felhasználó az **Add Music** gombbal kiválaszt egy vagy több
    zenefájlt a számítógépéről.
2.  A kiválasztott fájlok bekerülnek az aktuális munkamenet zenei
    listájába.
3.  A felhasználó kiválaszt egy számot, és elindítja a lejátszást.

A böngésző fájlhozzáférési korlátai miatt a kiválasztott fájlok tartós
elérését külön kell megoldani. Ennek egyik későbbi lehetősége az
IndexedDB.

## 5. Technológiai terv

  Technológia   Szerepe
  ------------- ----------------------------------------------------
  HTML          A lejátszó szerkezete
  CSS           Egyszerű, letisztult felület
  JavaScript    Fájlkezelés, lejátszás és alkalmazáslogika
  TypeScript    A JavaScript későbbi típusbiztos továbbfejlesztése
  React         Későbbi komponensalapú újraépítés, ha indokolt
  Next.js       Opcionális, csak ha a projekt később igényli

A kezdeti verzióhoz nincs szükség backendre vagy adatbázisra.

## 6. Fejlesztési alapelvek

1.  Először a szükséges minimumot készítem el.
2.  Egyszerre csak egy kis feladaton dolgozom.
3.  A kódot magam írom meg; segítséget magyarázathoz, ellenőrzéshez és
    hibakereséshez használok.
4.  Nem építek be olyan technológiát, amelynek az alapjait még nem
    értem.
5.  A JavaScript tanulása fontosabb, mint a korai vizuális finomítás.
6.  A felület maradjon egyszerű és könnyen karbantartható.
7.  A nagyobb mérföldkövek végén ellenőrzöm a működést és Git commitot
    készítek.
8.  A dokumentáció mindig a projekt tényleges állapotát tükrözze.

## 7. VYBE 1.0 -- Készültségi feltételek

-   Zenefájlokat tudok kiválasztani a számítógépemről.
-   A kiválasztott számok megjelennek a listában.
-   Bármelyik szám elindítható.
-   Működik a Play / Pause, Previous és Next.
-   Működik a hangerő és a lejátszási pozíció módosítása.
-   A lejátszó helyesen kezeli a szám végét és az alapvető hibákat.
