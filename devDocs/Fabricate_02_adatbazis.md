# Adatbázis tervezés és adatmodell – FabricateDB (Sablon- és dokumentumszerkesztő rendszer)

| **Készítette:**              | Parragh Péter                                          |
| :--------------------------- | :----------------------------------------------------- |
| **Évfolyam / Szakma:**       | 13. évfolyam, Szoftverfejlesztő és -tesztelő technikus |
| **Projekt / Rendszer neve:** | Fabricate                                              |
| **Értékelő szaktanárok:**    | Bencze István és ifj. Bencze István                    |
| **Dátum és verzió:**         | 2026.11.17 \| Verzió: 1.0.0                            |

---

## 1. Technológiaválasztás indoklása

A **FabricateDB** rendszer adattárolási rétegéhez relációs adatbázis-kezelő rendszert (**MySQL / MariaDB**) választottam. A választást az alábbi műszaki szempontok indokolják:

* **ACID elvek teljesülése:** Egy dokumentumsablon (`template`) mentésekor vagy törlésekor a hozzá tartozó összes szöveges (`template_text_field`) és képi (`template_image_field`) mezőnek egyszerre, konzisztens módon kell rögzülnie vagy törlődnie. Az atomiság és konzisztencia garantálja, hogy ne maradjanak félkész, hibás elrendezésű sablonok.
* **Tranzakciókezelés:** Az InnoDB tárolómotor támogatja a tranzakciókat (`BEGIN`, `COMMIT`, `ROLLBACK`), így összetett sablonmódosítások során fellépő hiba esetén az adatbázis visszaállítható az eredeti állapotba.
* **Relációk és hivatkozási integritás:** A sablonok és az azokhoz tartozó elrendezési elemek szigorú hierarchikus viszonyban állnak egymással. Az idegen kulcsok (`FOREIGN KEY`) és a kaszkádolt törlési szabályok (`ON DELETE CASCADE`) adatbázis szinten védik az adatok épségét az árva rekordoktól.
* **Pontos adattípus-kezelés:** A grafikai elemek pozicionálásához (`num_X`, `num_Y`) elengedhetetlen a fixpontos tizedes tört (`DECIMAL(8,2)`) típus használata a lebegőpontos kerekítési hibák elkerülése érdekében.

---

## 2. Konceptuális adatmodell

A rendszer működéséhez szükséges főbb üzleti entitások és azok logikai kapcsolatai az alábbiak:

* **Felhasználó (`user`):** A rendszer regisztrált felhasználóit (szerkesztőit) reprezentálja, beleértve a hitelesítési adataikat és a szoftverhasználathoz szükséges licenckulcsot.
* **Sablon (`template`):** A felhasználók által létrehozott dokumentum- vagy grafikai sablonok alapadatait (oldalméret: szélesség és magasság) és a készítő felhasználó azonosítóját tárolja.
* **Sablon képi mező (`template_image_field`):** Egy adott sablonon elhelyezett képek pozícióját (X, Y koordináták), méretét, oldalszámát, igazítását és elérési útvonalát (URL) rögzíti.
* **Sablon szöveges mező (`template_text_field`):** Egy adott sablonon elhelyezett szövegdobozok pozícióját, méretét, oldalszámát, mezőtípusát, valamint tipográfiai jellemzőit (betűtípus, betűméret, igazítás) tárolja.

**Logikai kapcsolatok összefoglalása:**
* Egy felhasználó (`user`) több sablont (`template`) is létrehozhat és szerkeszthet (`1:N`).
* Egy sablon (`template`) több képi mezőt (`template_image_field`) tartalmazhat különböző oldalakon és pozíciókban (`1:N`).
* Egy sablon (`template`) több szöveges mezőt (`template_text_field`) tartalmazhat (`1:N`).

---

## 3. Logikai adatmodell és 3NF normalizáció

### 3.1. A harmadik normálforma (3NF) levezetése

Az adatbázis-séma tervezése során a redundancia minimalizálása és a beszúrási, módosítási, valamint törlési anomáliák kiküszöbölése érdekében a táblákat **harmadik normálformába (3NF)** hoztam:

1. **Első normálforma (1NF):** Minden tábla rendelkezik egyedi, atomi elsődleges kulccsal (`userID`, illetve `ID`), és minden mező oszthatatlan értéket tárol. Egy sablon mezői nem egyetlen JSON vagy szöveges oszlopban összevonva szerepelnek, hanem külön rekordokként a `template_image_field` és `template_text_field` táblákban.
2. **Második normálforma (2NF):** A séma 1NF-ben van, és mivel minden tábla egyoszlopos szurrogált elsődleges kulccsal rendelkezik, minden nem-kulcs attribútum teljes funkcionális függésben áll a teljes elsődleges kulcstól (nincsenek részleges függőségek).
3. **Harmadik normálforma (3NF):** A séma 2NF-ben van, és minden tranzitív függőséget megszüntettem; a nem-kulcs attribútumok kizárólag az adott tábla elsődleges kulcsától függenek, egymástól nem.
   * *Példa:* A `template` tábla nem tárolja a szerkesztő felhasználó nevét, e-mail címét vagy licenckulcsát, kizárólag az `editor_id` idegen kulcsot. Így ha egy felhasználó megváltoztatja az e-mail címét a `user` táblában, az nem okoz módosítási anomáliát a sablonoknál. Hasonlóképpen a mezők táblái sem ismétlik a sablon oldalméretét (`page_width`, `page_height`), hanem a `template_id` kulcson keresztül hivatkoznak rá.

### 3.2. Relációtípusok definiálása

* **1:N (Egy a többhöz) kapcsolatok:**
  * `user` (1) $\rightarrow$ `template` (N): Egy felhasználóhoz több sablon tartozhat (`user.userID` $\rightarrow$ `template.editor_id`).
  * `template` (1) $\rightarrow$ `template_image_field` (N): Egy sablonhoz több képi elem tartozhat (`template.ID` $\rightarrow$ `template_image_field.template_id`).
  * `template` (1) $\rightarrow$ `template_text_field` (N): Egy sablonhoz több szöveges elem tartozhat (`template.ID` $\rightarrow$ `template_text_field.template_id`).
* **N:M (Több a többhöz) kapcsolat tervezett bővítése:**
  * *(Megjegyzés a mestermunka további fejlesztéséhez: Amennyiben a rendszerben megjelenik a sablonok csoportos megosztása vagy címkézése, a `template` és a `user` / `tag` táblák között egy `template_collaborators` vagy `template_tags` kapcsolótáblával valósítható meg az `N:M` reláció.)*

---

## 4. Fizikai adatmodell (ERD)

### 4.1. Entitás-kapcsolat diagram

```mermaid
erDiagram
    USER ||--o{ TEMPLATE : "szerkeszt (editor_id)"
    TEMPLATE ||--o{ TEMPLATE_IMAGE_FIELD : "tartalmaz (template_id)"
    TEMPLATE ||--o{ TEMPLATE_TEXT_FIELD : "tartalmaz (template_id)"

    USER {
        int userID PK
        varchar user_email UK
        varchar user_name UK
        varchar user_password
        varchar license_key UK
    }

    TEMPLATE {
        int ID PK
        int page_width
        int page_height
        int editor_id FK
    }

    TEMPLATE_IMAGE_FIELD {
        int ID PK
        int template_id FK
        int page_num
        decimal num_X
        decimal num_Y
        int field_width
        int field_height
        varchar url
        varchar alignment
    }

    TEMPLATE_TEXT_FIELD {
        int ID PK
        int template_id FK
        int page_num
        decimal num_X
        decimal num_Y
        int field_width
        int field_height
        varchar field_type
        varchar font_name
        int font_size
        varchar alignment
    }
```
|**Mező neve**|**Adattípus**|**Kulcs**|**Kényszerek**|**Leírás**|
|---|---|---|---|---|
|`userID`|`INT(11)`|**PK**|`AUTO_INCREMENT`, `NOT NULL`|Felhasználó egyedi azonosítója|
|`user_email`|`VARCHAR(100)`|-|`NOT NULL`, `UNIQUE`|Bejelentkezési és kapcsolattartási e-mail cím|
|`user_name`|`VARCHAR(100)`|-|`NOT NULL`, `UNIQUE`|Egyedi felhasználónév|
|`user_password`|`VARCHAR(100)`|-|`NOT NULL`|Titkosított (hashelt) jelszó|
|`license_key`|`VARCHAR(100)`|-|`NOT NULL`, `UNIQUE`|Szoftverhasználati licenckulcs|

#### 2. `template` (Sablonok)

|**Mező neve**|**Adattípus**|**Kulcs**|**Kényszerek**|**Leírás**|
|---|---|---|---|---|
|`ID`|`INT(11)`|**PK**|`AUTO_INCREMENT`, `NOT NULL`|Sablon egyedi azonosítója|
|`page_width`|`INT(11)`|-|`NOT NULL`|Sablon oldalának szélessége (pl. px vagy mm)|
|`page_height`|`INT(11)`|-|`NOT NULL`|Sablon oldalának magassága (pl. px vagy mm)|
|`editor_id`|`INT(11)`|**FK**|`NOT NULL`, `ON DELETE RESTRICT`|Hivatkozás a készítő felhasználóra (`user.userID`)|

#### 3. `template_image_field` (Sablon képi mezők)

|**Mező neve**|**Adattípus**|**Kulcs**|**Kényszerek**|**Leírás**|
|---|---|---|---|---|
|`ID`|`INT(11)`|**PK**|`AUTO_INCREMENT`, `NOT NULL`|Képi mező egyedi azonosítója|
|`template_id`|`INT(11)`|**FK**|`NOT NULL`, `ON DELETE CASCADE`|Hivatkozás a szülő sablonra (`template.ID`)|
|`page_num`|`INT(11)`|-|`NOT NULL`, `DEFAULT 1`|Oldalszám, amelyen a kép elhelyezkedik|
|`num_X`|`DECIMAL(8, 2)`|-|`NOT NULL`|Vízszintes pozíció (X koordináta)|
|`num_Y`|`DECIMAL(8, 2)`|-|`NOT NULL`|Függőleges pozíció (Y koordináta)|
|`field_width`|`INT(11)`|-|`NOT NULL`|Képmező szélessége|
|`field_height`|`INT(11)`|-|`NOT NULL`|Képmező magassága|
|`url`|`VARCHAR(250)`|-|`NOT NULL`|Képfájl elérési útvonala vagy URL-je|
|`alignment`|`VARCHAR(50)`|-|`NOT NULL`|Igazítás módja (pl. `left`, `center`, `right`)|

#### 4. `template_text_field` (Sablon szöveges mezők)

| **Mező neve**           | **Adattípus**            | **Kulcs** | **Kényszerek**                  | **Leírás**                                                |
| ----------------------- | ------------------------ | --------- | ------------------------------- | --------------------------------------------------------- |
| `ID`                    | `INT(11)`                | **PK**    | `AUTO_INCREMENT`, `NOT NULL`    | Szöveges mező egyedi azonosítója                          |
| `template_id`           | `INT(11)`                | **FK**    | `NOT NULL`, `ON DELETE CASCADE` | Hivatkozás a szülő sablonra (`template.ID`)[cite: 1]      |
| `page_num`[cite: 1]     | `INT(11)`[cite: 1]       | -         | `NOT NULL`, `DEFAULT 1`         | Oldalszám, amelyen a szöveg elhelyezkedik                 |
| `num_X`[cite: 1]        | `DECIMAL(8, 2)`[cite: 1] | -         | `NOT NULL`                      | Vízszintes pozíció (X koordináta)                         |
| `num_Y`[cite: 1]        | `DECIMAL(8, 2)`[cite: 1] | -         | `NOT NULL`                      | Függőleges pozíció (Y koordináta)                         |
| `field_width`[cite: 1]  | `INT(11)`[cite: 1]       | -         | `NOT NULL`                      | Szövegdoboz szélessége                                    |
| `field_height`[cite: 1] | `INT(11)`[cite: 1]       | -         | `NOT NULL`                      | Szövegdoboz magassága                                     |
| `field_type`[cite: 1]   | `VARCHAR(50)`[cite: 1]   | -         | `NOT NULL`                      | Mező típusa (pl. statikus szöveg, dinamikus változó)      |
| `font_name`[cite: 1]    | `VARCHAR(50)`[cite: 1]   | -         | `NOT NULL`                      | Alkalmazott betűtípus neve (pl. `Arial`, `Roboto`)        |
| `font_size`[cite: 1]    | `INT(11)`[cite: 1]       | -         | `NOT NULL`                      | Betűméret (pt/px)                                         |
| `alignment`[cite: 1]    | `VARCHAR(50)`[cite: 1]   | -         | `NOT NULL`                      | Szövegigazítás (pl. `left`, `center`, `right`, `justify`) |

## 5. Hivatkozás a sémadefinícióra

A `fabricatedb` adatbázis teljes struktúráját, a táblák létrehozó (`CREATE TABLE`) utasításait, az egyedi indexeket (`UNIQUE`) és az idegen kulcsok hivatkozási szabályait (`FOREIGN KEY`) tartalmazó futtatható SQL szkript a projekt gyökérkönyvtárában található az alábbi útvonalon:

- **Fájl elérési útja:** `database/schema.sql`
