# Backend architektúra és REST API – Fabricate

**Készítő neve:** Parragh Péter
**Évfolyam / Szakma:** 13. évfolyam, Szoftverfejlesztő és -tesztelő technikus
**Értékelő szaktanárok:** Bencze István és ifj. Bencze István
**Dátum és verzió:** 2026. dec. 14 | Verzió: v1.1.0

---

## 1. Technológiai elemzés

A **Fabricate** szerveroldali alkalmazásának fejlesztéséhez a **Node.js** futtatókörnyezetet és az **Express.js** keretrendszert választottam.

- **Eseményhurok (Event Loop) és nem blokkoló I/O:** A Node.js egyszálú, eseményvezérelt architektúrája az aszinkron, nem blokkoló I/O műveletek révén (pl. a felhasználói adatok, licencek és eszközaktiválások egyidejű adatbázis-lekérdezése) magas egyidejű kérésszám mellett is alacsony válaszidőt és kiszámítható erőforrás-felhasználást biztosít.
- **Middleware lánc (Express.js):** Az Express moduláris felépítése lehetővé teszi a HTTP kérések feldolgozási láncának (middleware pipeline) tiszta szétválasztását. A JSON törzs értelmezése, a CORS szabályok, a JWT alapú felhasználó-hitelesítés, a licencstátusz ellenőrzése és a központi hibakezelés egymástól független, újrafelhasználható rétegekben valósul meg.
- **JSON-natív adatfeldolgozás:** Mivel a kliensalkalmazás a felhasználói, licenc- és eszközaktiválási adatokat (`license_key`, `hardware_id_hash`, `max_devices`, `is_active`) JSON struktúrában küldi és fogadja, a JavaScript alapú backend natívan, extra szerializációs réteg nélkül képes ezeket feldolgozni.

---

## 2. Mappastruktúra és rétegzettség

Az alkalmazás a **Separation of Concerns (feladatkörök szétválasztása)** elvét követve rétegzett architektúrában épül fel:

```text
backend/
├── src/
│   ├── config/          # MySQL adatbázis kapcsolat (connection pool) és       környezeti változók
│   ├── middlewares/     # JWT hitelesítés (authMiddleware), bemenet-validáció, hibakezelő
│   ├── routes/          # API útvonalak (authRoutes, licenseRoutes, activationRoutes)
│   ├── controllers/     # HTTP kérések fogadása, paraméterek kinyerése, válaszok küldése
│   ├── services/        # Üzleti logika, tranzakciókezelés (eszközregisztráció + aktiválás, max_devices ellenőrzés)
│   ├── models/          # Adatbázis lekérdezések (user, license, device, activation)
│   └── app.js           # Express alkalmazás inicializálása és middleware-ek bekötése
├── .env                 # Környezeti változók (DB adatok, JWT_SECRET)
├── package.json         # Függőségek (express, mysql2, jsonwebtoken, bcrypt)
└── server.js            # Szerver belépési pontja
```

### Rétegek feladatai

1. **Route réteg:** Meghatározza a végpontok URL-jeit és HTTP metódusait, valamint beköti a védett végpontok elé a hitelesítő middleware-eket.
2. **Middleware réteg:** Előfeldolgozza a beérkező kérést (pl. `Authorization` fejlécben érkező JWT token dekódolása, `req.user` csatolása, bemeneti adatok formai ellenőrzése).
3. **Controller réteg:** Kezeli a HTTP-specifikus feladatokat (`req`, `res`, `next`), meghívja a megfelelő Service metódust, és összeállítja a HTTP státuszkódot, valamint a JSON választ. Nem tartalmaz közvetlen SQL lekérdezéseket.
4. **Service réteg:** Magába foglalja az üzleti logikát (pl. jogosultság ellenőrzése `owner_id` alapján, a licenc `status` és `max_devices` korlátjának vizsgálata, valamint az eszköz és az aktiválás tranzakcionális mentése).

---

## 3. REST API Végpont-specifikáció

Az API alap útvonala: `/api/v1`

### 3.1. Végpontok áttekintő táblázata

| **Metódus** | **Végpont útvonala** | **Leírás** | **Hitelesítés** |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/user/register` | Új felhasználó regisztrációja (`email`, `name`, `password`) | Nyilvános |
| `POST` | `/api/v1/user/login` | Bejelentkezés és JWT token igénylése | Nyilvános |
| `GET` | `/api/v1/getLicenses` | A bejelentkezett felhasználó licenceinek listázása | Védett (Bearer Token) |
| `GET` | `/api/v1/licenses/:id` | Egy licenc lekérése az aktivált eszközökkel együtt | Védett (Bearer Token) |
| `POST` | `/api/v1/createLicense` | Új licenc létrehozása a felhasználóhoz (`owner_id`) | Védett (Bearer Token) |
| `PUT` | `/api/v1/licenses/:id/cancel` | Meglévő licenc lemondása (`status = 'cancelled'`, `cancelled_at`) | Védett (Bearer Token) |
| `POST` | `/api/v1/activations` | Eszköz aktiválása adott licenckulccsal (`license_key`, `hardware_id_hash`) | Védett (Bearer Token) |
| `PATCH` | `/api/v1/activations/:id/deactivate` | Eszközaktiválás deaktiválása (`is_active = 0`) | Védett (Bearer Token) |

### 3.2. Részletes bemeneti és kimeneti minták

#### Példa 1: Licenc lekérdezése az aktivált eszközökkel együtt (`GET /api/v1/licenses/:id`)

- **Bemenet (Headers):** `Authorization: Bearer <JWT_TOKEN>`
- **Bemenet (URL Params):** `id` (integer, pl. `12`)
- **Sikeres válasz (`200 OK`):**

```json
{
  "success": true,
  "data": {
    "id": 12,
    "license_key": "FAB-94K2-88LM-2026",
    "owner_id": 4,
    "status": "active",
    "max_devices": 3,
    "created_at": "2026-12-10T14:20:00.000Z",
    "cancelled_at": null,
    "activations": [
      {
        "id": 31,
        "license_id": 12,
        "device_id": 7,
        "device_name": "Péter MacBook Pro",
        "hardware_id_hash": "a3f5e9c1b84d2019f7e6c4b2a1098d7e6f5c4b3a21908f7e6d5c4b3a2109f8e7",
        "activated_at": "2026-12-10T14:25:12.000Z",
        "last_used_at": "2026-12-14T19:40:05.000Z",
        "is_active": 1
      }
    ]
  }
}
```

#### Példa 2: Eszköz aktiválása licenckulccsal (`POST /api/v1/activations`)

- **Bemenet (Headers):** `Authorization: Bearer <JWT_TOKEN>`
- **Bemenet (Request Body JSON):**

```json
{
  "license_key": "FAB-94K2-88LM-2026",
  "device_name": "Munkahelyi PC",
  "hardware_id_hash": "9f8e7d6c5b4a3210fedcba9876543210abcdef1234567890abcdef1234567890"
}
```

- **Sikeres válasz (`201 Created`):**

```json
{
  "success": true,
  "message": "Az eszköz aktiválása sikeresen megtörtént.",
  "data": {
    "id": 32,
    "license_id": 12,
    "device_id": 8,
    "activated_at": "2026-12-14T20:25:00.000Z",
    "last_used_at": null,
    "is_active": 1
  }
}
```

#### Példa 3: Licenc lemondása (`PUT /api/v1/licenses/:id/cancel`)

- **Bemenet (Headers):** `Authorization: Bearer <JWT_TOKEN>`
- **Bemenet (URL Params):** `id` (integer, pl. `12`)
- **Sikeres válasz (`200 OK`):**

```json
{
  "success": true,
  "message": "A licenc sikeresen lemondva.",
  "data": {
    "id": 12,
    "license_key": "FAB-94K2-88LM-2026",
    "owner_id": 4,
    "status": "cancelled",
    "max_devices": 3,
    "created_at": "2026-12-10T14:20:00.000Z",
    "cancelled_at": "2026-12-14T20:30:00.000Z"
  }
}
```

---

## 4. Hibakezelés és HTTP státuszkódok

A rendszer központi hibakezelő middleware-t (`errorHandler`) alkalmaz, amely minden hibát egységes JSON struktúrában ad vissza a kliensnek:

| **Státuszkód** | **Jelentés** | **Előfordulás oka a rendszerben** |
| :--- | :--- | :--- |
| **`200 OK`** | A kérés sikeres | A kérés feldolgozása hiba nélkül lefutott (pl. adatok lekérdezése vagy licenc lemondása). |
| **`201 Created`** | Erőforrás létrehozva | Új felhasználó, licenc vagy eszközaktiválás sikeresen rögzítésre került az adatbázisban. |
| **`400 Bad Request`** | Érvénytelen kérés | Hiányzó kötelező mezők (pl. `email`, `license_key`, `hardware_id_hash`), érvénytelen formátum vagy lemondott (`cancelled`) licenc aktiválási kísérlete. |
| **`401 Unauthorized`** | Hitelesítés szükséges | Hiányzó, érvénytelen vagy lejárt JWT token az `Authorization` fejlécben, illetve hibás e-mail/jelszó páros bejelentkezéskor. |
| **`403 Forbidden`** | Hozzáférés megtagadva | A felhasználó olyan licencet próbál lekérdezni vagy módosítani, amelynek nem ő a tulajdonosa (`owner_id !== req.user.id`), vagy elérte a `max_devices` korlátot. |
| **`404 Not Found`** | Nem található | A megadott végpont nem létezik, vagy a keresett licenc, eszköz, illetve aktiválás nem található az adatbázisban. |
| **`409 Conflict`** | Ütközés | Már létező `email`, `name`, `license_key` vagy ugyanarra a `(license_id, device_id)` párosra történő duplikált aktiválás. |
| **`500 Internal Server Error`** | Szerveroldali hiba | Váratlan futásidejű kivétel vagy adatbázis-tranzakciós hiba. |

**Hiba válasz minta JSON (`403 Forbidden` esetén):**

```json
{
  "success": false,
  "error": {
    "code": "MAX_DEVICES_EXCEEDED",
    "message": "A licenc elérte a maximálisan aktiválható eszközök számát."
  }
}
```

---

## 5. Szekvencia diagram (UML)

```mermaid
sequenceDiagram
    autonumber
    actor Kliens as Kliens Alkalmazás
    participant Route as ActivationRouter
    participant Auth as AuthMiddleware
    participant Ctrl as ActivationController
    participant Svc as ActivationService
    participant DB as MySQL (fabricate)

    Kliens->>+Route: POST /api/v1/activations (Bearer Token + JSON)
    Route->>+Auth: Token ellenőrzése
    
    alt Érvénytelen vagy hiányzó token
        Auth-->>Kliens: 401 Unauthorized
    else Érvényes token
        Auth-->>-Route: next() (req.user = { id })
        Route->>+Ctrl: activateDevice(req, res, next)
        Ctrl->>+Svc: registerAndActivate(userId, activationData)
        
        Svc->>+DB: START TRANSACTION
        Svc->>DB: SELECT * FROM license WHERE license_key = ?
        DB-->>Svc: Licenc adatai (id, owner_id, status, max_devices)
        
        alt Licenc nem létezik, cancelled vagy elérte a max_devices limitet
            Svc->>DB: ROLLBACK
            Svc-->>Ctrl: Üzleti hiba dobása (400 / 403 / 404)
            Ctrl-->>Kliens: 400 / 403 / 404 JSON hibaüzenet
        else Licenc érvényes és van szabad hely
            Svc->>DB: INSERT INTO device (device_name, hardware_id_hash) ON DUPLICATE KEY UPDATE...
            DB-->>Svc: device.id
            Svc->>DB: INSERT INTO activation (license_id, device_id, is_active)
            DB-->>Svc: Új activation.id
            
            alt Adatbázis hiba történik
                Svc->>DB: ROLLBACK
                Svc-->>Ctrl: Hiba dobása (500)
                Ctrl-->>Kliens: 500 Internal Server Error
            else Minden művelet sikeres
                Svc->>DB: COMMIT
                DB-->>-Svc: Tranzakció véglegesítve
                Svc-->>-Ctrl: Létrehozott aktiválás adatai
                Ctrl-->>-Route: HTTP 201 Created + JSON
                Route-->>-Kliens: 201 Created (Aktiválás ID és visszaigazolás)
            end
        end
    end
```