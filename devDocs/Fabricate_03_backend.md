# Backend architektúra és REST API – Fabricate

| **Készítette:** | Parragh Péter |
| :--- | :--- |
| **Évfolyam / Szakma:** | 13. évfolyam, Szoftverfejlesztő és -tesztelő technikus |
| **Projekt / Rendszer neve:** | Fabricate |
| **Értékelő szaktanárok:** | Bencze István és ifj. Bencze István |
| **Dátum és verzió:** | 2026.11.17 \| Verzió: 1.0.0 |

---

## 1. Technológiai elemzés

A **Fabricate** szerveroldali alkalmazásának fejlesztéséhez a **Node.js** futtatókörnyezetet és az **Express.js** keretrendszert választottam.

* **Eseményhurok (Event Loop) és nem blokkoló I/O:** A Node.js egyszálú, eseményvezérelt architektúrája az aszinkron, nem blokkoló I/O műveletek révén (pl. a sablonok és a hozzájuk tartozó szöveges/képi mezők egyidejű adatbázis-lekérdezése) magas egyidejű kérésszám mellett is alacsony válaszidőt és kiszámítható erőforrás-felhasználást biztosít.
* **Middleware lánc (Express.js):** Az Express moduláris felépítése lehetővé teszi a HTTP kérések feldolgozási láncának (middleware pipeline) tiszta szétválasztását. A JSON törzs értelmezése, a CORS szabályok, a JWT alapú felhasználó-hitelesítés, a licenckulcs ellenőrzése és a központi hibakezelés egymástól független, újrafelhasználható rétegekben valósul meg.
* **JSON-natív adatfeldolgozás:** Mivel a frontend szerkesztőfelület a sablonok koordinátáit (`num_X`, `num_Y`), méreteit és mezőlistáit JSON struktúrában küldi és fogadja, a JavaScript alapú backend natívan, extra szerializációs réteg nélkül képes ezeket feldolgozni.

---

## 2. Mappastruktúra és rétegzettség

Az alkalmazás a **Separation of Concerns (feladatkörök szétválasztása)** elvét követve rétegzett architektúrában épül fel:

```text
backend/
├── src/
│   ├── config/          # MySQL adatbázis kapcsolat (connection pool) és környezeti változók
│   ├── middlewares/     # JWT hitelesítés (authMiddleware), bemenet-validáció, hibakezelő
│   ├── routes/          # API útvonalak (authRoutes, templateRoutes, fieldRoutes)
│   ├── controllers/     # HTTP kérések fogadása, paraméterek kinyerése, válaszok küldése
│   ├── services/        # Üzleti logika, tranzakciókezelés (sablon + mezők mentése)
│   ├── models/          # Adatbázis lekérdezések (user, template, text/image field)
│   └── app.js           # Express alkalmazás inicializálása és middleware-ek bekötése
├── .env                 # Környezeti változók (DB adatok, JWT_SECRET)
├── package.json         # Függőségek (express, mysql2, jsonwebtoken, bcrypt)
└── server.js            # Szerver belépési pontja
```

### Rétegek feladatai

1. **Route réteg:** Meghatározza a végpontok URL-jeit és HTTP metódusait, valamint beköti a védett végpontok elé a hitelesítő middleware-eket.
    
2. **Middleware réteg:** Előfeldolgozza a beérkező kérést (pl. `Authorization` fejlécben érkező JWT token dekódolása, `req.user` csatolása, bemeneti adatok formai ellenőrzése).
    
3. **Controller réteg:** Kezeli a HTTP-specifikus feladatokat (`req`, `res`, `next`), meghívja a megfelelő Service metódust, és összeállítja a HTTP státuszkódot, valamint a JSON választ. Nem tartalmaz közvetlen SQL lekérdezéseket.
    
4. **Service réteg:** Magába foglalja az üzleti logikát (pl. jogosultság ellenőrzése, hogy a felhasználó a saját sablonját módosítja-e `editor_id` alapján, valamint a sablon és a mezők tranzakcionális mentése).
    

## 3. REST API Végpont-specifikáció

Az API alap útvonala: `/api/v1`

### 3.1. Végpontok áttekintő táblázata

| **Metódus** | **Végpont útvonala**    | **Leírás**                                               | **Hitelesítés**       |
| ----------- | ----------------------- | -------------------------------------------------------- | --------------------- |
| `POST`      | `/api/v1/user/register` | Új felhasználó regisztrációja licenckulccsal             | Nyilvános             |
| `POST`      | `/api/v1/user/login`    | Bejelentkezés és JWT token igénylése                     | Nyilvános             |
| `GET`       | `/api/v1/templates`     | A bejelentkezett felhasználó sablonjainak listázása      | Védett (Bearer Token / Hordozó Token) |
| `GET`       | `/api/v1/templates/:id` | Egy sablon lekérése az összes szöveges és képi mezőjével | Védett (Bearer Token / Hordozó Token / Hordozó Token) |
| `POST`      | `/api/v1/templates`     | Új sablon létrehozása (oldalmérettel és mezőkkel)        | Védett (Bearer Token / Hordozó Token) |
| `PUT`       | `/api/v1/templates/:id` | Meglévő sablon és mezőinek módosítása                    | Védett (Bearer Token / Hordozó Token) |
| `DELETE`    | `/api/v1/templates/:id` | Sablon törlése (kaszkádolt mezőtörléssel)                | Védett (Bearer Token / Hordozó Token) |

### 3.2. Részletes bemeneti és kimeneti minták

#### Példa 1: Sablon lekérdezése mezőkkel együtt (`GET /api/v1/templates/:id`)

- **Bemenet (Headers):** `Authorization: Bearer <JWT_TOKEN>`
    
- **Bemenet (URL Params):** `id` (integer, pl. `12`)
    
- **Sikeres válasz (`200 OK`):**
    

JSON

```
{
  "success": true,
  "data": {
    "ID": 12,
    "page_width": 1920,
    "page_height": 1080,
    "editor_id": 4,
    "image_fields": [
      {
        "ID": 31,
        "template_id": 12,
        "page_num": 1,
        "num_X": 120.50,
        "num_Y": 85.00,
        "field_width": 400,
        "field_height": 300,
        "url": "[https://cdn.fabricate.hu/uploads/logo.png](https://cdn.fabricate.hu/uploads/logo.png)",
        "alignment": "center"
      }
    ],
    "text_fields": [
      {
        "ID": 54,
        "template_id": 12,
        "page_num": 1,
        "num_X": 120.50,
        "num_Y": 420.00,
        "field_width": 600,
        "field_height": 80,
        "field_type": "heading",
        "font_name": "Roboto",
        "font_size": 32,
        "alignment": "left"
      }
    ]
  }
}
```

#### Példa 2: Új sablon létrehozása (`POST /api/v1/templates`)

- **Bemenet (Headers):** `Authorization: Bearer <JWT_TOKEN>`
    
- **Bemenet (Request Body JSON):**
    

JSON

```
{
  "page_width": 800,
  "page_height": 600,
  "image_fields": [
    {
      "page_num": 1,
      "num_X": 50.00,
      "num_Y": 50.00,
      "field_width": 200,
      "field_height": 150,
      "url": "[https://cdn.fabricate.hu/uploads/banner.jpg](https://cdn.fabricate.hu/uploads/banner.jpg)",
      "alignment": "left"
    }
  ],
  "text_fields": [
    {
      "page_num": 1,
      "num_X": 50.00,
      "num_Y": 230.00,
      "field_width": 500,
      "field_height": 60,
      "field_type": "dynamic_title",
      "font_name": "Arial",
      "font_size": 24,
      "alignment": "center"
    }
  ]
}
```

- **Sikeres válasz (`201 Created`):**
    

JSON

```
{
  "success": true,
  "message": "A sablon és a hozzá tartozó mezők sikeresen létrejöttek.",
  "data": {
    "ID": 13,
    "page_width": 800,
    "page_height": 600,
    "editor_id": 4
  }
}
```

#### Példa 3: Sablon módosítása (`PUT /api/v1/templates/:id`)

- **Bemenet (Headers):** `Authorization: Bearer <JWT_TOKEN>`
    
- **Bemenet (URL Params):** `id` (integer, pl. `13`)
    
- **Bemenet (Request Body JSON):**
    

JSON

```
{
  "page_width": 1024,
  "page_height": 768
}
```

- **Sikeres válasz (`200 OK`):**
    

JSON

```
{
  "success": true,
  "message": "A sablon adatai sikeresen frissítve.",
  "data": {
    "ID": 13,
    "page_width": 1024,
    "page_height": 768,
    "editor_id": 4
  }
}
```

## 4. Hibakezelés és HTTP státuszkódok

A rendszer központi hibakezelő middleware-t (`errorHandler`) alkalmaz, amely minden hibát egységes JSON struktúrában ad vissza a kliensnek:

| **Státuszkód**                  | **Jelentés**          | **Előfordulás oka a rendszerben**                                                                                                                                     |
| ------------------------------- | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **200 OK**                      | A kérés sikeres       | Ha hiba nélkül lefut a kérés a backend szerveren akkor szokott megjelenni, ha hiba van az ez után lévő státuszkódokkal találkozhatunk.                                |
| **`400 Bad Request`**           | Érvénytelen kérés     | Hiányzó kötelező mezők (pl. `page_width`, `font_name`), érvénytelen koordináta formátum vagy hibás licenckulcs regisztrációkor.                                       |
| **`401 Unauthorized`**          | Hitelesítés szükséges | Hiányzó, érvénytelen vagy lejárt JWT token a kérés `Authorization` fejlécében, illetve hibás jelszó bejelentkezéskor.                                                 |
| **`403 Forbidden`**             | Hozzáférés megtagadva | A bejelentkezett felhasználó olyan sablont (`template`) próbál megtekinteni, módosítani vagy törölni, amelynek nem ő a tulajdonosa (`editor_id !== req.user.userID`). |
| **`404 Not Found`**             | Nem található         | A megadott végpont nem létezik, vagy a keresett azonosítójú sablon (`:id`) nem található az adatbázisban.                                                             |
| **`500 Internal Server Error`** | Szerveroldali hiba    | Váratlan futásidejű kivétel vagy adatbázis-tranzakciós hiba.                                                                                                          |

**Hiba válasz minta JSON (`403 Forbidden` esetén):**

JSON

```
{
  "success": false,
  "error": {
    "code": "FORBIDDEN_ACCESS",
    "message": "Nincs jogosultsága a megadott sablon módosításához."
  }
}
```

## 5. Szekvencia diagram (UML)


```mermaid
sequenceDiagram
    autonumber
    actor Kliens as Frontend Szerkesztő
    participant Route as TemplateRouter
    participant Auth as AuthMiddleware
    participant Ctrl as TemplateController
    participant Svc as TemplateService
    participant DB as MySQL (fabricatedb)

    Kliens->>+Route: POST /api/v1/templates (Bearer Token + JSON)
    Route->>+Auth: Token ellenőrzése
    
    alt Érvénytelen vagy hiányzó token
        Auth-->>Kliens: 401 Unauthorized
    else Érvényes token
        Auth-->>-Route: next() (req.user = { userID })
        Route->>+Ctrl: createTemplate(req, res, next)
        Ctrl->>+Svc: createWithFields(userID, templateData)
        
        Svc->>+DB: BEGIN TRANSACTION
        Svc->>DB: INSERT INTO template (page_width, page_height, editor_id)
        DB-->>Svc: Új template.ID
        
        opt Vannak képi mezők (image_fields)
            Svc->>DB: INSERT INTO template_image_field (...)
        end
        
        opt Vannak szöveges mezők (text_fields)
            Svc->>DB: INSERT INTO template_text_field (...)
        end
        
        alt Adatbázis hiba történik
            Svc->>DB: ROLLBACK
            Svc-->>Ctrl: Hiba dobása (500)
            Ctrl-->>Kliens: 500 Internal Server Error
        else Minden beszúrás sikeres
            Svc->>DB: COMMIT
            DB-->>-Svc: Tranzakció véglegesítve
            Svc-->>-Ctrl: Létrehozott sablon adatai
            Ctrl-->>-Route: HTTP 201 Created + JSON
            Route-->>-Kliens: 201 Created (Sablon ID és visszaigazolás)
        end
    end
```