# KOMPLEX EGYÉNI PROJEKTFELADAT KIÍRÁS
### Webes szoftver rendszer tervezése és fejlesztői rendszerterve
**Féléves tervezési projektfeladat és szakmai bemutató**

- **Évfolyam / Szakma:** 13. évfolyam, Szoftverfejlesztő és -tesztelő technikus

- **Értékelő szaktanárok:** Bencze István és ifj. Bencze István

- **Integrált tantárgyak:**

  - *Adatbázis-kezelés*

  - *Backend fejlesztés (Node.js & Express)*

  - *Frontend fejlesztés (React.js)*

- **Munkaforma:** Egyéni projektmunka

- **Kiadás dátuma:** 2026. szeptember 20.

- **Előzetes konzultációs és visszajelzési mérföldkő:** **2026. november 16–20.** (szaktantermi órák keretében)

- **Végleges dokumentáció leadási határideje:** 2026. december 15. 23:59

- **Szakmai bemutatók (prezentációk) időszaka:** 2026. december 16–20. (tanórai beosztás szerint)
### Értékelési rendszer áttekintése:
1. **Fejlesztői dokumentáció:** Mind a három tantárgy féléves komplex témazáró (TZ) értékelésébe **30 ponttal (30%)** számít be.

2. **Órai témazáró dolgozat:** Mind a három tantárgyból **70 pontot (70%)** ér.

3. **Szakmai bemutató (Prezentáció):** Különálló, önálló gyakorlati érdemjegyként kerül értékelésre.
## 1. A feladat jellege, célja és a témaválasztás
### HANGSÚLYOZOTTAN TERVEZÉSI FELADAT!
A jelen féléves projekt keretében Önnek **NEM kell működő szoftverkódot (JavaScript / React logikát)** implementálnia. A feladat célja egy teljes körű, professzionális szintű **Fejlesztői Rendszerterv és Részletes Specifikáció** önálló összeállítása, amely hitelesen modellezi és visszatükrözi egy modern full-stack webalkalmazás tervezési fázisait.

*Megjegyzés az adatbázishoz:* Bár alkalmazáskódot nem kell írni, a relációs adatbázis megtervezett fizikai szerkezetét rögzítő DDL SQL szkript (schema.sql CREATE TABLE utasításokkal) a terv kötelező mellékletét képezi.

A szoftver tényleges programozása a következő (tavaszi) félév feladata lesz a most elkészülő rendszerterv alapján.

A feladat közvetlen felkészülést nyújt Önnek a leendő **szoftverfejlesztői szakmai vizsgaremek (mestermunka)** tervezési és dokumentációs fázisára, megalapozva a professzionális szoftverfejlesztői munkakörben elvárt architektúra-tervezési és specifikációs rutint.
### 1.1. Egyéni témaválasztás és kapcsolat a hivatalos mestermunkával
- **Szabad témaválasztás:** Nincsenek előre kijelölt, kötelező témakörök; a tervezendő szoftverrendszer célterületét Ön választja meg.

- **Mestermunka orientáció és határidők:** Kifejezetten javasoljuk, hogy a témaválasztás során vegye figyelembe a szakmai záróvizsgára szánt leendő mestermunkáját (vizsgaremekét).**Kiemelt figyelmeztetés az iskola munkarendjéhez kapcsolódóan:**Az intézményi rend szerint a **hivatalos mestermunka témaválasztás és -leadás határideje még a jelen féléves projektfeladat december 15-i leadási határideje előtt lezárul!**Ezt a tervezés során feltétlenül vegye figyelembe: **a tényleges iskolai mestermunka-leadási határidő lejárta után a témán már semmilyen körülmények között nem lehet módosítani!** Éppen ezért kiemelten célszerű a féléves feladatban már azt a végleges koncepciót kidolgozni, amellyel a szakmai záróvizsgára készül.

- **Hibajavítási lehetőség a mestermunkához kapcsolódóan:**Amennyiben a féléves projektfeladat témája egyben az Ön leendő mestermunkája is, és a december 15-én leadott **dokumentáció hibákat, hiányosságokat vagy javítandó pontokat tartalmaz, azt a féléves értékelést követően (a tavaszi félév során) természetesen javíthatja, finomíthatja és kiegészítheti.** Az értékelés lezárulta után tehát a terv szakmai tartalma korrigálható, **kizárólag a jóváhagyott témát és célrendszert nem lehet már megváltoztatni.**

- **Minimális technológiai komplexitás:** Bármely témát választhat, feltéve, hogy indokolja a modern, háromrétegű webes architektúrát (React frontend, Node.js/Express backend és SQL adatbázis), valamint tartalmaz legalább 4–5 összefüggő táblát és kapcsolódó REST API végpontokat.
## 2. Konzultációs mérföldkő (Köztes visszajelzési lehetőség)
Figyelemmel arra, hogy a hivatalos iskolai mestermunka-témaválasztási határidő megelőzi a féléves projektleadást, a konzultációs időszak:

- **Időpont:** **2026. november 16–20.** (a szaktantermi órák keretében)

- **A konzultáció jellege és előnye:** Lehetősége van a szaktanárokkal (Bencze István, ifj. Bencze István) átnézetni az addig elkészült adatbázismodellt (ERD), API végponttáblázatot vagy UI vázlatokat. Így még a hivatalos mestermunka-választás és a projekt végleges leadása előtt közvetlen szakmai visszajelzést kaphat, és a leadásig (december 15.) hátralévő hetekben magabiztosan javíthatja, finomíthatja rendszertervét.

- **Fontos szabályzat:** Aki erre az időpontra még nem tudja vagy nem kívánja bemutatni a munkaközi változatát, **azt semmilyen hátrány vagy pontlevonás nem éri**. Ugyanakkor vegye figyelembe: a konzultációs időszak lezárulta után **további előzetes véleményezésre már nem lesz lehetőség**, kizárólag a december 15-i végleges verzió hivatalos értékelése történik meg.
## 3. A Fejlesztői dokumentáció moduláris szerkezete
Mivel valós szoftverfejlesztői rendszerspecifikációról van szó, a dokumentációt **4 különálló Markdown (.md) fájlra** tagozva kell elkészítenie a docs/ mappán belül.
### 3.1. Alapkövetelmény: Hivatalos fejléc MINDEN fájl elején
Mind a négy fájlt az alábbi, tiszta szerkezetű fejléccel kell kezdenie:

* ****Készítő neve:**** [Vezetéknév Keresztnév]* ****Évfolyam / Szakma:**** 13. évfolyam, Szoftverfejlesztő és -tesztelő technikus* ****Értékelő szaktanárok:**** Bencze István és ifj. Bencze István* ****Dátum és verzió:**** 2026. december 15. | Verzió: v1.0.0
### 3.2. A négy kötelező dokumentum tartalmi specifikációja
#### 1. Fájl: [rendszernev]_01_bevezetes.md (Rendszeráttekintés és követelmények)
- Hivatalos fejléc az Ön adataival.

- **Cél és problémafelvetés:** Milyen valós üzleti vagy szervezési igényt old meg a szoftver?

- **Felhasználói szerepkörök (Actors):** Szerepkörök definiálása (pl. Vendég, Regisztrált Ügyfél, Raktáros, Rendszeradminisztrátor).

- **Követelményspecifikáció:**

  - Funkcionális követelmények (rendszerezett lista prioritásokkal).

  - Nem-funkcionális követelmények (válaszidő, biztonság, reszponzivitás).

- **Globális Use Case Diagram:** Mermaid formátumban vagy képként beágyazva.

- **Rendszerarchitektúra vázlat:** A három réteg közötti adatfolyam bemutatása:[React Kliens (SPA)] <---> [Node.js/Express REST API] <---> [SQL Adatbázis]
#### 2. Fájl: [rendszernev]_02_adatbazis.md (Adatbázis tervezés és adatmodell)
- Hivatalos fejléc az Ön adataival.

- **Technológiaválasztás indoklása:** Relációs SQL (MySQL / MariaDB) előnyei az adott feladathoz (ACID elvek, tranzakciókezelés, relációk szerepe).

- **Konceptuális modell:** Az entitások és kapcsolatok logikai leírása.

- **Logikai adatmodell és 3NF normalizáció:**

  - Legalább 4–5 összefüggő tábla megtervezése. A mestermunkában ennél több tábla használata az elvárt, ezt utólag még módosíthatja.

  - A harmadik normálforma (3NF) levezetése (anomáliák kiküszöbölése).

  - Relációtípusok definiálása: kötelező legalább egy 1:N és legalább egy kapcsolótáblás N:M viszony.

- **Fizikai modell (ERD):** Táblák, mezők, adattípusok, elsődleges kulcsok (PK), idegen kulcsok (FK) és kényszerek (NOT NULL, UNIQUE, ON DELETE CASCADE/RESTRICT).

- **Hivatkozás a sémadefinícióra:** Hivatkozás a projekt gyökerében lévő database/schema.sql állományra.
#### 3. Fájl: [rendszernev]_03_backend.md (Backend architektúra és REST API)
- Hivatalos fejléc az Ön adataival.

- **Technológiai elemzés:** Node.js és Express.js választásának indoklása (eseményhurok, nem blokkoló I/O, middleware lánc).

- **Mappastruktúra és rétegzettség:** Controller – Service – Route – Middleware rétegek elválasztásának bemutatása.

- **REST API Végpont-specifikációs táblázat:**

  - HTTP metódus (GET, POST, PUT, DELETE)

  - Végpont útvonala (pl. /api/v1/termekek/:id)

  - Bemenet (Query params, URL params, Request Body JSON)

  - Visszatérési válasz struktúra (200 OK, 201 Created minta JSON)

  - Hibakezelés és státuszkódok (400, 401, 403, 404, 500)

- **Szekvencia diagram (UML):** Legalább egy kulcsfontosságú aszinkron folyamat bemutatása (pl. bejelentkezés token kiadással vagy megrendelés rögzítése).
#### 4. Fájl: [rendszernev]_04_frontend.md (Frontend architektúra és felhasználói felület)
- Hivatalos fejléc az Ön adataival.

- **Technológiai elemzés:** React.js előnyei (komponens-alapúság, virtuális DOM, kliensoldali routing).

- **Állapot kezelési stratégia:** A tervezett adatáramlás leírása (useState, useEffect, useContext vagy állapotkezelő könyvtár).

- **Komponensfa hierarchia:** UI komponensek egymásba ágyazódásának áttekintése.

- **UI Drótvázak (Wireframes):**

  - Legalább 3 főbb képernyőterv (pl. Főoldal/Irányítópult, Összetett Adatlista szűréssel, Űrlap/Rögzítő nézet).

  - Vizuális visszajelzések megtervezése: töltési állapotok (spinner), hibaüzenetek és megerősítő modális dialógusok.
## 4. Leadási követelmények és Git konvenciók
- **Leadási platform:** GitHub

- **Repository típusa:** **Privát (Private)** repository.

- **Oktatói hozzáférés biztosítása (Kötelező):** A privát repository beállításaiban kötelezően hívja meg **Bencze István** oktatót a hivatalos GitHub azonosítójával.

- **Végső határidő:** **2026. december 15. 23:59**
### 4.1. Kötelező repository elnevezés
A repository nevének szigorúan követnie kell az alábbi formátumot:

- **Formátum:** vezeteknev_keresztnev_feleves_projekt

- **Szabályok:** Kizárólag kisbetűk, ékezetek nélkül, szavak között aláhúzásjel (_).

- **Mintapélda:** minta_pal_feleves_projekt
### 4.2. A repository kötelező fájl- és mappastruktúrája
A fájlnevekben a [rendszernev] helyére a választott szoftver rövid, ékezetmentesített, kisbetűs neve kerüljön (pl. logistock_01_bevezetes.md):

minta_pal_feleves_projekt/├── docs/│   ├── [rendszernev]_01_bevezetes.md│   ├── [rendszernev]_02_adatbazis.md│   ├── [rendszernev]_03_backend.md│   ├── [rendszernev]_04_frontend.md│   └── images/                     (Opcionális: beágyazott képek, ha nem beágyazott Mermaid kódot használ)├── database/│   └── schema.sql                  (A tervezett DDL táblalétrehozó SQL szkript)└── README.md                       (Projekt-összefoglaló, linkek a docs/ fájlokra)
## 5. Értékelési rendszer
A féléves teljesítmény értékelése két különálló pilléren nyugszik:

+-------------------------------------------------------------------------+|                         FÉLÉVES ÉRTÉKELÉSI RENDSZER                     |+------------------------------------+------------------------------------+|    1. FÉLÉVES KOMPLEX TÉMAZÁRÓ     |        2. SZAKMAI BEMUTATÓ         ||         (Összesen: 100 pont)       |         (Önálló érdemjegy)         ||                                    |                                    ||  - Fejlesztői Terv:      30 pont   |  - 8-10 perces szakmai előadás     ||  - Órai TZ Dolgozat:     70 pont   |  - Prezentációs diasor             ||  (Mindhárom tantárgyban érvényes)  |  - Fejlesztői nyelv és válaszok    |+------------------------------------+------------------------------------+
### Kiemelt alapelv: Professzionális fejlesztői nyelvhasználat
Mind a dokumentációban, mind a szóbeli bemutatón kiemelt értékelési szempont a szoftverfejlesztői szakkifejezések pontos, szabványos használata. Kérjük, hogy leendő szoftverfejlesztőhöz méltóan kerülje a laikus, köznapi megfogalmazásokat (pl. „adatokat küldünk a szerverre”, „kapcsolódik a tábla”).

Helyette alkalmazza a precíz terminológiát (pl. *„aszinkron HTTP POST kérés JSON adattörzzsel”*, *„idegen kulcs kényszer referenciális integritással”*, *„állapotváltozás által kiváltott újrarenderelés”*, *„3NF normalizálás az adatredundancia megszüntetésére”*).
### I. RÉSZ: Fejlesztői Rendszerterv Értékelése (Maximum 30 pont)
A 4 dokumentációs fájlból és az SQL sémából álló rendszerterv 30 ponttal számít be a féléves témazáró eredményébe:

| **Kategória** | **Értékelési szempontok** | **Max. pont** |
| --- | --- | --- |
| **1. Rendszerkoncepció & Bevezetés** (..._01_bevezetes.md) | Minden fájlban meglévő hivatalos fejléc; üzleti célok és szerepkörök definiálása; funkcionális és nem-funkcionális követelmények listája; Use Case diagram és architektúra vázlat. | **5 pont** |
| **2. Adatbázis Tervezés & Sématerv** (..._02_adatbazis.md és schema.sql) | SQL technológia indoklása; 3NF levezetése; legalább 4–5 összefüggő tábla (1:N és N:M kapcsolatokkal); szintaktikailag helyes database/schema.sql DDL szkript (PK, FK, CASCADE megszorításokkal). | **8 pont** |
| **3. Backend & REST API Specifikáció** (..._03_backend.md) | Node.js és Express indoklása; rétegzett struktúra; részletes REST API végponttáblázat (metódusok, URI-k, JSON struktúrák, státuszkódok); UML szekvencia diagram. | **8 pont** |
| **4. Frontend Felület & UI Tervek** (..._04_frontend.md) | React architektúra és állapotkezelési koncepció indoklása; komponensfa hierarchia; igényes képernyő-drótvázak a főbb nézetekről és vizuális állapotokról (loading/error). | **5 pont** |
| **5. Szakmai Nyelvhasználat, Git & Struktúra** | Professzionális szoftverfejlesztői terminológia; a megadott repository névadási szabály (vezeteknev_keresztnev_feleves_projekt) és a 4 fájlos mappa-nomenklatúra betartása; privát beállítás és oktatói hozzáférés. | **4 pont** |
| **Összesen:** |  | **30 pont** |
### II. RÉSZ: A Szakmai Bemutató (Prezentáció) – Önálló Érdemjegy
A szóbeli bemutató nem a témazáró pontszámát növeli, hanem egy **önálló gyakorlati érdemjegyként** kerül rögzítésre.

- **Időtartam:** 8–10 perc előadás + 3–5 perc szaktanári reflexió és kérdések.

- **Eszköz:** Digitális diasor (PowerPoint, Canva, PDF).

- **Tartalmi pontok:**

  1. A rendszer célja és a célközönség (1–2 perc)

  2. Architektúra és technológiaválasztás (2 perc)

  3. Adatbázis modell (ERD) és kapcsolatok (3 perc)

  4. Dinamika és felülettervek: Use Case, szekvenciadiagram, drótvázak (2 perc)

  5. Szakmai válaszok a szaktanárok kérdéseire

- **Főbb értékelési elvek:** Fejlesztői szókincs helyes használata, a tervezői döntések magabiztos szakmai alátámasztása, időgazdálkodás és tiszta prezentáció.
### 6. Beszámítás a három tantárgy féléves témazárójába
A Fejlesztői Dokumentációra kapott pontszám (max. 30 pont) mind a három tantárgy féléves témazáró (TZ) értékelésébe közvetlenül beszámít:

- **Adatbázis-kezelés:** Féléves TZ = Dokumentáció (max. 30 pont) + Órai adatbázis dolgozat (max. 70 pont)

- **Backend fejlesztés:** Féléves TZ = Dokumentáció (max. 30 pont) + Órai backend dolgozat (max. 70 pont)

- **Frontend fejlesztés:** Féléves TZ = Dokumentáció (max. 30 pont) + Órai frontend dolgozat (max. 70 pont)

Tantárgyi Témazáró Összpontszám (max. 100 pont)} = Dokumentáció Pontszáma (max. 30) + Órai Témazáró Dolgozat Pontszáma (max. 70)

**Érdemjegyek határai (a 100 pontos összesített eredmény alapján):**

- **85 – 100 pont:** Jeles (5)

- **70 – 84 pont:** Jó (4)

- **55 – 69 pont:** Közepes (3)

- **40 – 54 pont:** Elégséges (2)

- **0 – 39 pont:** Elégtelen (1)

**Késedelmi szabályzat:** Határidőn túli leadás esetén naponta **3 pont levonás** jár a dokumentáció pontszámából. **2026. december 18. 23:59 után** a dokumentációt már nem áll módunkban elfogadni (0 pont), ami közvetlenül hiányozni fog mindhárom tantárgy 100 pontos témazáró eredményéből.
