# Adatbázis tervezés és adatmodell – Fabricate (Felhasználó- és licenckezelő séma)
**Készítő neve:** Parragh Péter
**Évfolyam / Szakma:** 13. évfolyam, Szoftverfejlesztő és -tesztelő technikus
**Értékelő szaktanárok:** Bencze István és ifj. Bencze István
**Dátum és verzió:** 2026. dec. 15 | Verzió: v1.0.0
---

## 1. Technológiaválasztás indoklása

A **Fabricate** rendszer licenc- és eszközkezelési adattárolási rétegéhez relációs adatbázis-kezelő rendszert (**MySQL / MariaDB**, a dump alapján `10.4.32-MariaDB`) választottam. A választást az alábbi műszaki szempontok indokolják:

- **ACID elvek és tranzakciókezelés:** Az `InnoDB` tárolómotor támogatja a tranzakciókat (`START TRANSACTION`, `COMMIT`, `ROLLBACK`), így a licenc- és aktiválási műveletek konzisztens módon hajthatók végre.
- **Relációk és hivatkozási integritás:** A felhasználók (`user`), licencek (`license`), eszközök (`device`) és aktiválások (`activation`) közötti kapcsolatok idegen kulcsokkal (`FOREIGN KEY`) vannak rögzítve. Az `activation` táblánál `ON DELETE CASCADE` és `ON UPDATE CASCADE` érvényesül, míg a `license` táblánál `fk_license_owner` esetén `ON UPDATE CASCADE` (alapértelmezett `RESTRICT` törlési viselkedéssel) védi a hivatkozási integritást.
- **Egyediségi kényszerek:** Az e-mail cím (`user.email`), a felhasználónév (`user.name`), a licenckulcs (`license.license_key`), a hardverazonosító-hash (`device.hardware_id_hash`), valamint a `(license_id, device_id)` páros (`uq_activation_license_device`) egyedisége adatbázis-szinten érvényesül.

---

## 2. Konceptuális adatmodell

A mellékelt sémadefiníció alapján a rendszer főbb üzleti entitásai és azok kapcsolatai az alábbiak:

- **Felhasználó (`user`):** A rendszer felhasználóit tárolja az azonosítójukkal, e-mail címükkel, egyedi nevükkel, `bcrypt` jelszó-hashükkel és létrehozási időbélyegükkel.
- **Licenc (`license`):** A kiadott licenceket rögzíti egyedi licenckulccsal, tulajdonos (`owner_id`) hivatkozással, státusszal (`active`, `cancelled`), engedélyezett maximális eszközszámmal (`max_devices`), valamint létrehozási és lemondási időpontokkal.
- **Eszköz (`device`):** A regisztrált eszközöket az elnevezésükkel és egyedi hardverazonosító-hashükkel (`hardware_id_hash`) reprezentálja.
- **Aktiválás (`activation`):** Egy adott licenc és egy adott eszköz kapcsolatát rögzíti az aktiválás és utolsó használat időpontjával, valamint az `is_active` jelzővel.

**Logikai kapcsolatok összefoglalása:**
- Egy felhasználó (`user`) több licenchez (`license`) kapcsolódhat tulajdonosként (`user.id` $\rightarrow$ `license.owner_id`).
- Egy licenc (`license`) több aktiváláshoz (`activation`) tartozhat (`license.id` $\rightarrow$ `activation.license_id`).
- Egy eszköz (`device`) több aktiváláshoz (`activation`) tartozhat (`device.id` $\rightarrow$ `activation.device_id`).

---

## 3. Logikai adatmodell és 3NF normalizáció

### 3.1. A harmadik normálforma (3NF) levezetése

A séma a harmadik normálforma (3NF) elveit követi:

1. **Első normálforma (1NF):** Minden tábla atomi oszlopokkal és `AUTO_INCREMENT` elsődleges kulccsal (`id`) rendelkezik; az aktiválások külön táblában (`activation`) szerepelnek.
2. **Második normálforma (2NF):** Minden tábla egyoszlopos elsődleges kulccsal (`id`) bír, így minden nem-kulcs attribútum a teljes elsődleges kulcstól függ.
3. **Harmadik normálforma (3NF):** A `license` tábla `owner_id` idegen kulccsal hivatkozik a `user` táblára, így nem duplikálja a felhasználó e-mail címét vagy nevét; az `activation` tábla pedig `license_id` és `device_id` kulcsokkal kapcsolja össze a licencet és az eszközt.

### 3.2. Relációtípusok definiálása

- **1:N (Egy a többhöz) kapcsolatok:**
  - `user.id` $\rightarrow$ `license.owner_id` (`ON UPDATE CASCADE`)
  - `license.id` $\rightarrow$ `activation.license_id` (`ON DELETE CASCADE`, `ON UPDATE CASCADE`)
  - `device.id` $\rightarrow$ `activation.device_id` (`ON DELETE CASCADE`, `ON UPDATE CASCADE`)
- **N:M (Több a többhöz) kapcsolat megvalósítása:**
  - A `license` és a `device` közötti több-a-többhöz kapcsolatot az `activation` kapcsolótábla valósítja meg, amelyet a `uq_activation_license_device` egyedi kulcs (`license_id`, `device_id`) tesz egyedivé.

---

## 4. Fizikai adatmodell (ERD)

### 4.1. Entitás-kapcsolat diagram

```mermaid
erDiagram
    USER ||--o{ LICENSE : "owner_id"
    LICENSE ||--o{ ACTIVATION : "license_id"
    DEVICE ||--o{ ACTIVATION : "device_id"

    USER {
        int id PK
        varchar email UK
        varchar name UK
        varchar password_hash
        datetime created_at
    }

    LICENSE {
        int id PK
        varchar license_key UK
        int owner_id FK
        enum status
        int max_devices
        datetime created_at
        datetime cancelled_at
    }

    DEVICE {
        int id PK
        varchar device_name
        varchar hardware_id_hash UK
    }

    ACTIVATION {
        int id PK
        int license_id FK
        int device_id FK
        datetime activated_at
        datetime last_used_at
        tinyint is_active
    }
```

#### 1. `user` (Felhasználók)

| **Mező neve** | **Adattípus** | **Kulcs** | **Kényszerek** | **Leírás** |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `int(10) unsigned` | **PK** | `NOT NULL`, `AUTO_INCREMENT` | Felhasználó egyedi azonosítója |
| `email` | `varchar(255)` | - | `NOT NULL`, `UNIQUE` | Felhasználó e-mail címe |
| `name` | `varchar(100)` | - | `NOT NULL`, `UNIQUE` | Egyedi felhasználónév |
| `password_hash` | `varchar(255)` | - | `NOT NULL`, `COMMENT 'bcrypt'` | Titkosított (`bcrypt`) jelszó-hash |
| `created_at` | `datetime` | - | `NOT NULL`, `DEFAULT current_timestamp()` | Létrehozás időpontja |

#### 2. `license` (Licencek)

| **Mező neve** | **Adattípus** | **Kulcs** | **Kényszerek** | **Leírás** |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `int(10) unsigned` | **PK** | `NOT NULL`, `AUTO_INCREMENT` | Licenc egyedi azonosítója |
| `license_key` | `varchar(255)` | - | `NOT NULL`, `UNIQUE` | Egyedi licenckulcs |
| `owner_id` | `int(10) unsigned` | **FK** | `NOT NULL`, `ON UPDATE CASCADE` | Hivatkozás a tulajdonosra (`user.id`) |
| `status` | `enum('active','cancelled')` | - | `NOT NULL`, `DEFAULT 'active'` | Licenc állapota |
| `max_devices` | `int(10) unsigned` | - | `NOT NULL`, `DEFAULT 1` | Engedélyezett maximális eszközszám |
| `created_at` | `datetime` | - | `NOT NULL`, `DEFAULT current_timestamp()` | Létrehozás időpontja |
| `cancelled_at` | `datetime` | - | `DEFAULT NULL` | Lemondás időpontja |

#### 3. `device` (Eszközök)

| **Mező neve** | **Adattípus** | **Kulcs** | **Kényszerek** | **Leírás** |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `int(10) unsigned` | **PK** | `NOT NULL`, `AUTO_INCREMENT` | Eszköz egyedi azonosítója |
| `device_name` | `varchar(255)` | - | `NOT NULL` | Eszköz megnevezése |
| `hardware_id_hash` | `varchar(255)` | - | `NOT NULL`, `UNIQUE` | Egyedi hardverazonosító-hash |

#### 4. `activation` (Aktiválások)

| **Mező neve** | **Adattípus** | **Kulcs** | **Kényszerek** | **Leírás** |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `int(10) unsigned` | **PK** | `NOT NULL`, `AUTO_INCREMENT` | Aktiválás egyedi azonosítója |
| `license_id` | `int(10) unsigned` | **FK** | `NOT NULL`, `UNIQUE(license_id, device_id)`, `ON DELETE CASCADE`, `ON UPDATE CASCADE` | Hivatkozás a licencre (`license.id`) |
| `device_id` | `int(10) unsigned` | **FK** | `NOT NULL`, `UNIQUE(license_id, device_id)`, `ON DELETE CASCADE`, `ON UPDATE CASCADE` | Hivatkozás az eszközre (`device.id`) |
| `activated_at` | `datetime` | - | `NOT NULL`, `DEFAULT current_timestamp()` | Aktiválás időpontja |
| `last_used_at` | `datetime` | - | `DEFAULT NULL` | Utolsó használat időpontja |
| `is_active` | `tinyint(1)` | - | `NOT NULL`, `DEFAULT 1` | Aktiválás aktív állapota |

---

## 5. Hivatkozás a sémadefinícióra

A `fabricate` adatbázis teljes struktúráját, a táblák létrehozó (`CREATE TABLE`) utasításait, az egyedi indexeket (`UNIQUE`) és az idegen kulcsok hivatkozási szabályait (`FOREIGN KEY`) tartalmazó SQL szkript:

- **Fájl elérési útja:** `DB/schema.sql`