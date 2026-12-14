
---
**Készítő neve:** Szabó Márton
**Évfolyam / Szakma:** 13. évfolyam, Szoftverfejlesztő és -tesztelő technikus
**Értékelő szaktanárok:** Bencze István és ifj. Bencze István
**Dátum és verzió:** 2026. dec. 14 | Verzió: v1.1.0
---

## Jelmagyarázat és fogalomtár
- A-FK - Asztali funkcionális követelmény
- W-FK - Webes funkcionális követelmény
- A+W-FK - Webes ÉS asztali funkcionális követelmény
- A-NFK - Asztali nemfunkcionális követelmény
- W-NFK - Webes nemfunkcionális követelmény
- A+W-NFK - Webes ÉS asztali nemfunkcionális követelmény
- hivatalos dokumentum - Dokumentum amelyen aláírás, vagy pecsét található


## Cél
---
Egy asztali alkalmazás létrehozása, amellyel a felhasználó képes pdf dokumentumokat (akár egyesével, akár tömegesen) szerkeszteni, tartalmát dinamikusan változtatni. A program lokálisan logolja, hogy melyik felhasználó mikor, melyik fájlt módosította, továbbá a dokumentum meta tagjei közé is beszúrásra kerül egy stamp, ami jelzi, hogy a dokumentum módosítva lett. A webes felület a licensekulcs beszerzésére, valamint annak ellenőrzésére szolgál belépés után, hogy a felhasználó láthassa, hány eszköz van bejelentkezve az ő licensekulcsával.

## Felhasználói szerepkörök
---
- Vendég (web) - Láthatja a weboldalt, regisztrálhat és license-t igényelhet
- Felhasználó (web) - Bejelentkezés után letöltheti az asztali alkalmazást, továbbá ellenőrizheti hány eszközön van aktiválva a licencekulcsa
- Felhasználó (Asztali) - Képes szerkeszteni dokumentumokat
- Admin (Asztali) - Látja az alkalmazás logjait, hogy ki mikor, melyik fájlt módosította, továbbá képes felhasználókat létrehozni egyazon licencekulcs alá

## Követelményspecifikáció
---
- Funkcionális követelmények:

| Azonosító | Követelmény                                                                                            | Prioritás |
| --------- | ------------------------------------------------------------------------------------------------------ | --------- |
| A+W-FK-01     | A felhasználó tudja aktiválni a szoftvert, licensekulcs segítségével                                   | Magas     |
| A-FK-01     | A felhasználó képes feltölteni egy, vagy több pdf dokumentumot                                         | Magas     |
| A-FK-02     | A program képes beolvasni a feltöltött dokumentumokat, kategorizálni az elemeit (textbox, kép, vektor) | Magas     |
| A-FK-03     | A program képes megállapítani a beolvasott elemek helyét és tartalmát, és cserélni azokat              | Magas     |
| A-FK-04     | A felhasználó képes feltölteni **EGY** excel fájlt                                                     | Magas     |
| A-FK-05     | A program képes beolvasni az excel fájlt, és eltárolni ideiglenesen a benne lévő adatokat              | Magas     |
| A-FK-06     | A program képes párosítani az excel mezőket a pdf megfelelő elemeivel                                  | Magas     |
| A-FK-07     | A program képes kicserélni több dokumentum tartalmát az excelben lévő adatok alapján                   | Magas     |
| A-FK-08     | Az elkészült pdf-ek letölthetőek .zip formátumban                                                      | Magas     |
| A-FK-09     | A program logolja a pdf-ben történt módosításokat egy naplófájlba                                       | Közepes   |
| A-FK-10     | A program képes felismerni a hivatalos dokumentumokat                                                  | Magas     |
| A-FK-11     | A program egy "bélyeget" nyom a hivatalosnak érzékelt dokumentumokra, hogy módosítva lettek            | Magas     |
| A-FK-12            | Egy licensekulccsal, egy gépre több felhasználó is létrehozható az admin által                                                                                                       | Közepes          |
| W-FK-01            | A weboldal  termékismertetője megjelenik                                                                                                       | Magas          |
| W-FK-02                   | A weboldalon görgetéssel megjelennek a tutorial tartalmak                                                                                                                        | Magas               |
| W-FK-03                          | A vendég és felhasználó is képes a weboldal tartalmának elérésére, oldalak közötti váltásra                                                                                                                                                          | Magas                    |
| W-FK-04                                 | A vendég képes regisztrálni, ezzel felhasználóvá válni                                                                                                                                                                                                                                                     | Magas                         |
| W-FK-05                                        | A felhasználó képes a license kulcs beszerzésére                                                                                                                                                                                                                                                                                | Magas                              |
| W-FK-06                                               | A felhasználó képes letölteni az asztali alkalmazást                                                                                                                                                                                                                                                                                                                                       | Magas                                   |
| W-FK-07                                                      | A felhasználó képes megtekinteni, mely eszközökön van használva a licensekulcs (eszköz neve + utolsó használat ideje)                                                                                                                                                                                                                                                                                                                                                                                           | Közepes                                        |
| W-FK-08                                                             | A felhasználó képes deaktiválni a licensekulcsát a kívánatlan eszközökön                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Közepes                                               |
| W-FK-09                                                                    | A felhasználó képes lemondani licensekulcsát                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Magas                                                      |
| W-FK-10                                                                    | A felhasználó képes kijelentkezni                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Közepes                                                      |
- Nem funkcionális követelmények:

| Azonosító | Követelmény | Prioritás |
| --------- | ----------- | --------- |
| A-NFK - 01  | A program 100 dokumentum/mp gyorsasággal dolgozzon fel dokumentumokat            | Közepes          |
| A+W-NFK - 01           | Az API válaszideje nem több mint 0.1mp                                                                                 | Alacsony                 |
| A-NFK-02                       | Az asztali alkalmazási vizuális elemei reszponzívak                                                                                                                       | Magas                         |
| W-NFK - 01                   | A weboldal betöltési ideje nem több mint 2mp                                                                                                                       | Közepes                         |
| W-NFK-02                             | A weboldal grafikus elemei a reszponzivitás követelményeinek eleget tesznek                                                                                                                                                                   | Magas                                |

## UseCase diagram

A Mermaidnek nincs natív Use Case diagramtípussal, ezért a diagram folyamatábra-szintaxissal készült. Az aktorok téglalapként, a használati esetek ellipszisként jelennek meg, a rendszerhatárt a két alrendszer kerete jelöli.

Az általánosítás azt jelenti, hogy a származtatott aktor örökli az ős összes használati esetét: a regisztrált felhasználó a vendégét, az admin az asztali felhasználóét.
Az «include» kötelezően végrehajtódó részfolyamatot jelöl. Például minden tartalomcsere naplózásra kerül, és lefut a hivatalos dokumentumok ellenőrzése.
Az «extend» opcionális kiterjesztést jelöl: az eszköz deaktiválása az eszközlista nézetéből indítható.

``` mermaid
flowchart LR
    V["👤 Vendég"]
    FW["👤 Felhasználó (web)"]
    FA["👤 Felhasználó (asztali)"]
    AD["👤 Admin (asztali)"]

    subgraph WEB["Fabricate webes felület"]
        W1(["Termékismertető megtekintése"])
        W2(["Útmutató megtekintése"])
        W3(["Regisztráció"])
        W4(["Bejelentkezés"])
        W5(["Licenckulcs beszerzése"])
        W6(["Asztali alkalmazás letöltése"])
        W7(["Eszközök megtekintése"])
        W8(["Eszköz deaktiválása"])
        W9(["Licenc lemondása"])
        W10(["Kijelentkezés"])
    end

    subgraph DESK["Fabricate asztali alkalmazás"]
        A0(["Szoftver aktiválása licenckulccsal"])
        A1(["PDF dokumentumok megnyitása"])
        A2(["Elemek beolvasása és kategorizálása"])
        A3(["Elemek tartalmának cseréje"])
        A4(["Excel fájl megnyitása"])
        A5(["Excel mezők párosítása a PDF elemeivel"])
        A6(["Tömeges tartalomcsere"])
        A7(["Eredmény exportálása .zip-be"])
        A8(["Módosítás naplózása"])
        A9(["Hivatalos dokumentum felismerése és bélyegzése"])
        A10(["Felhasználó létrehozása a licenc alá"])
        A11(["Napló megtekintése"])
    end

    V --- W1 & W2 & W3
    FW --- W4 & W5 & W6 & W7 & W8 & W9 & W10
    FW -. "általánosítás" .-> V
    FA --- A0 & A1 & A3 & A4 & A6 & A7
    AD --- A10 & A11
    AD -. "általánosítás" .-> FA

    W8 -. "«extend»" .-> W7
    A1 -. "«include»" .-> A2
    A6 -. "«include»" .-> A5
    A3 -. "«include»" .-> A8
    A6 -. "«include»" .-> A8
    A3 -. "«include»" .-> A9
    A6 -. "«include»" .-> A9
```




## 	 Rendszerarchitektúra vázlat

A rendszer háromrétegű webes architektúrára épül: React SPA kliens ⟷ Node.js/Express REST API ⟷ MySQL/MariaDB adatbázis. Ezt egészíti ki az asztali alkalmazás, amely a REST API-t kizárólag a licenc aktiválására és érvényességének ellenőrzésére használja. A PDF- és Excel-feldolgozás, valamint a módosítási napló a felhasználó gépén, helyben történik, így a feldolgozott dokumentumok nem hagyják el a gépet.

``` mermaid
flowchart LR
    subgraph BROWSER["Felhasználó böngészője"]
        SPA["React kliens (SPA)<br/>TypeScript, React Router"]
    end

    subgraph PC["Felhasználó gépe"]
        DESK["Asztali alkalmazás<br/>PDF- és Excel-feldolgozás"]
        LOCAL[("Helyi fájlrendszer<br/>PDF, Excel, .zip export,<br/>módosítási napló")]
    end

    subgraph SERVER["Szerver"]
        API["Node.js / Express REST API<br/>/api/v1<br/>Route → Middleware → Controller → Service → Model"]
        DB[("MySQL / MariaDB<br/>user, plan, license,<br/>device, activation")]
    end

    SPA <-- "HTTPS, aszinkron REST kérések<br/>JSON adattörzs, JWT Bearer token" --> API
    DESK <-- "HTTPS, REST: licenc aktiválása,<br/>érvényesség ellenőrzése" --> API
    API <-- "SQL lekérdezések, tranzakciók<br/>(mysql2 connection pool)" --> DB
    DESK <-- "helyi I/O" --> LOCAL
```

