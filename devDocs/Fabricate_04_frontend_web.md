# Frontend architektúra és felhasználói felület

| **Készítette:**              | Csordás Richárd                                          |
| :--------------------------- | :----------------------------------------------------- |
| **Évfolyam / Szakma:**       | 13. évfolyam, Szoftverfejlesztő és -tesztelő technikus |
| **Projekt / Rendszer neve:** | Fabricate                                              |
| **Értékelő szaktanárok:**    | Bencze István és ifj. Bencze István                    |
| **Dátum és verzió:**         | 2026.11.30 \| Verzió: 1.0.0                            |

## Technológiai elemzés

A projekt frontend rétege **React.js** (és TypeScript) alapokra épül. A keretrendszer (könyvtár) választását az alábbi kulcsfontosságú technológiai előnyök indokolják:

### Komponens-alapúság (Component-Based Architecture)
* **Újrafelhasználhatóság:** A felhasználói felület (UI) független, elszigetelt és újrafelhasználható építőelemekre van bontva. A projektben a globális elemek elkülönülnek az oldalspecifikus nézetektől, így nem szükséges azokat minden oldalon újra megírni.
* **Karbantarthatóság:** Mivel minden komponens saját logikával és megjelenéssel rendelkezik, a hibakeresés és a kód későbbi bővítése  lokálisan történhet anélkül, hogy az alkalmazás többi részét veszélyeztetné.

### Virtuális DOM (Virtual DOM)
* **Optimalizált teljesítmény:** A React a valódi böngészőbeli DOM-ról egy könnyűsúlyú másolatot (Virtuális DOM) tart fenn a memóriában. Amikor egy komponens állapota megváltozik, a React először ezen a virtuális fán végzi el a módosításokat.
* **Diffing algoritmus:** A keretrendszer összehasonlítja az új és a korábbi virtuális DOM-ot, és kizárólag a ténylegesen megváltozott elemeket frissíti a valódi DOM-ban. Ez minimalizálja a költséges böngészőbeli újrarajzolásokat (reflow/repaint), ami gyors és akadásmentes felhasználói élményt biztosít.

### Kliensoldali routing (Client-Side Routing)
* **SPA (Single Page Application) működés:** A hagyományos weboldalakkal ellentétben – ahol minden aloldalra kattintáskor a szerver új HTML dokumentumot küld – a kliensoldali útválasztás segítségével a böngésző újratöltése nélkül válthatunk a nézetek között.
* **Gyors navigáció és megmaradó állapot:** Az oldalváltás azonnali, miközben a keretrendszer folyamatosan a memóriában marad.

A React egyirányú adatáramlást (*one-way data flow*) alkalmaz: az adatok a szülő komponensektől a gyermek komponensek felé haladnak `props` (tulajdonságok) formájában. A projekt méretéhez és funkcióihoz igazodva az alábbi többszintű állapotkezelési stratégia javasolt:

## Állapot kezelési stratégia

### useState
* **Felhasználási terület:** Olyan adatok tárolása, amelyek csak egyetlen komponensen belül relevánsak.
* **Példák a projektben:** 
  * A `Login.tsx` és `Register.tsx` űrlapmezőinek (e-mail, jelszó) aktuális értékei és validációs hibaüzenetei.
  * A `Navbar.tsx` mobilnézeti menüjének nyitott/zárt állapota.
  * A `Demo.tsx` interaktív felületének belső vezérlői.

### useEffect
* **Felhasználási terület:** Külső rendszerekkel való szinkronizáció, API hívások indítása, eseményfigyelők feliratkozása.
* **Példák a projektben:**
  * Hitelesítési token ellenőrzése a `localStorage`-ból az alkalmazás indulásakor (`App.tsx`).

### useContext
* **Felhasználási terület:** Olyan adatok kezelése, amelyekre az alkalmazás több, egymástól távol eső pontján is szükség van, elkerülve a *prop drilling*-et (adatok felesleges átadását több köztes komponensen keresztül).
* **Példák a projektben:**
  * **AuthContext:** A bejelentkezett felhasználó adatainak és jogosultságainak tárolása. Ezt használja a `Login.tsx` (belépéskor), a `Navbar.tsx` (profilmenü vagy belépés gomb megjelenítéséhez) és a `Demo.tsx` (funkciók eléréséhez).
  * **ThemeContext (opcionális):** Sötét/világos mód globális kezelése.

## Komponensfa hierarchia

```text
  src/
 ├── main.tsx (Belépési pont - React DOM gyökér és index.css betöltése)
 │    └── App.tsx (Fő alkalmazás konténer, Globális Context-ek és Router konfiguráció)
 │         │
 │         ├── components/ (Újrafelhasználható, globális elrendezési elemek)
 │         │    ├── Navbar.tsx (Állandó felső navigációs sáv - használja: assets/Logo.png)
 │         │    └── Footer.tsx (Állandó lábléc - kiegészítő információk és linkek)
 │         │
 │         └── pages/ (Aktív URL/Route alapján dinamikusan renderelt nézetek)
 │              ├── Homepage.tsx (Főoldal)
 │              ├── Guide.tsx (Részletes útmutató)
 │              ├── Demo.tsx (Interaktív kipróbálási felület)
 │              ├── Login.tsx (Bejelentkezési űrlap és hitelesítési logika)
 │              └── Register.tsx (Regisztrációs űrlap és validáció)
 │
 ├── assets/ (Statikus médiafájlok és képek: Logo.png)
 ├── types/ (Megosztott TypeScript interfészek és típusdefiníciók)
 └── index.css (Globális stíluslap)
```

## UI Drótvázak

![Home](/devDocs/Web%20Wireframes/MainPage.png)
![Demo](/devDocs/Web%20Wireframes/DemoPage.png)
![Login](/devDocs/Web%20Wireframes/LoginPage.png)

## Spinner

<div class="spinner-ring" role="status" aria-label="Betöltés"></div>

<style>
  .spinner-ring {
    --size: 36px;
    --border: 3px;
    --color: #2563eb;
    --track: rgba(37, 99, 235, 0.2);

    width: var(--size);
    height: var(--size);
    border: var(--border) solid var(--track);
    border-top-color: var(--color);
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }
</style>