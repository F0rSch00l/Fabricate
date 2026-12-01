# Git inicializálása
``` git
git branch -M main
git remote add origin https://github.com/F0rSch00l/Fabricate.git
```

## Első push
`git push -u origin main`

## Második push-tól kezdve
`git push`

# Mikor push, mikor commit?

## Mikor commitoljunk?
- Amikor egy része kész a kódnak és működik
- Amikor végeztünk arra a session-re, akár működik a kód, akár nem

### Hogyan commitoljunk?
- `git add *`
- `git commit -m "Üzenet"`

#### Mi legyen a commit üzenete?
- Az aktuálisan működő - vagy nem működő - programrész leírása (pl.: Weboldal header)
- Működik-e vagy sem?
- Ha nem, akkor mi a hiba, mivel érdemes folytatni a következő session-ben?

## Mikor pusholjunk?
- Ha megvagyunk arra a session-re, és nem tudjuk pontosan  mikor folytatjuk
- Ha megvagyunk arra a session-re, és 1 óránál később fogjuk folytatni

## Példa
Weboldalra kész a fejléc, működnek a navigációk. Üres oldalakra, de működnek.
Ricsi commit-tol, ezzel az üzenettel: "Fejléc navigációk működnek". Ezután Ricsi elkezdi a login oldalt készíteni, de nem fejezi be.
Azzal otthagyja arra a napra, hogy "Akkor bazdmeg". Ricsi ír egy commit-ot: "Login oldal elkezdve, Kész: email mező, Hiányzik: jelszó mező, üres profilkép, keret, bejelentkezés gomb". Ezután Ricsi felpusholja a projektet githubra, mert egy ideig nem fog már hozzányúlni.