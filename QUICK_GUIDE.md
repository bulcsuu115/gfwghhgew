# 🚀 GYORS ÚTMUTATÓ - Bomba Hatástalanítás

## 📌 VÁLTOZÁSOK - v2.0

### ✅ MI VÁLTOZOTT?
- **VEZETÉKEK MODUL EGYSZERŰSÍTVE!**
  - ❌ **NINCS TOVÁBB** szériaszám függés (páros/páratlan)
  - ✅ **CSAK** színalapú szabályok
  - ✅ Könnyebb megjegyezni és használni!

---

## 🎮 HOGYAN JÁTSZUNK?

### 1️⃣ Indítás
1. Nyisd meg az `index.html` fájlt
2. Kattints a **START** gombra
3. Az időzítő elindul: **5 perc**
4. **3 hibát** követhetsz el maximum!

### 2️⃣ Bomba Forgatása
- **Egérrel húzd** a bombát → Forgasd
- **FORGAT gomb** → Automatikus forgatás
- **6 oldal** van, nézd meg mindegyiket!

### 3️⃣ Modulok Megoldása
- **12 modul** összesen
- Minden oldal 3-3 modult tartalmaz
- Zöld keret = megoldott modul ✅
- Minden hiba = 1 piros X ❌

---

## 🎯 MODULOK GYORS REFERENCIA

### 🔌 1. VEZETÉKEK (ELŐL) - EGYSZERŰSÍTETT!
**Cél:** Vágd el a helyes vezetéket!

**Szabályok:**
- 3 vezeték: Nincs piros? → 2. | Utolsó fehér? → Utolsó | Több kék? → Utolsó kék | Különben → Utolsó
- 4 vezeték: 2+ piros? → Utolsó piros | Utolsó sárga? → Első | 1 kék? → Első | 2+ sárga? → Utolsó
- 5 vezeték: Utolsó fekete? → 4. | 1 piros+2+ sárga? → Első | Nincs fekete? → 2.
- 6 vezeték: Nincs sárga? → 3. | 1 sárga+2+ fehér? → 4. | Nincs piros? → Utolsó

**📖 Részletek:** `WIRES_MANUAL.md`

---

### 🔴 2. GOMB (ELŐL) - 🔧 JAVÍTOTT!
**Cél:** Nyomd meg VAGY tartsd lenyomva a gombot!

**✅ NYOMD MEG (gyors kattintás):**
- Kék + "ABORT"
- Piros + "HOLD"
- Kék + bármilyen más (PRESS, DETONATE)

**⏱️ TARTSD (500ms+):**
- Fehér (bármilyen felirat)
- Sárga (bármilyen felirat)
- Piros + NEM "HOLD" (PRESS, DETONATE, ABORT)

**💡 Ha tartod:** LED szám (1/4/5) → Engedd el amikor az időben szerepel!
Példa: LED=4 → 2:04, 2:14, 2:24 ✅

---

### ⌨️ 3. BILLENTYŰZET (FELÜL)
**Cél:** Nyomd meg mind a 12 szimbólumot SORRENDBEN!

**Sorrend:** ☆ → ¶ → Ω → Ϙ → ☃ → Ӭ → ɶ → ψ → ¿ → λ → Ѭ → Ѽ

**Tipp:** A szimbólumok **random** helyeken vannak, de a sorrend mindig ugyanaz!

---

### 🔘 4. SIMON SAYS (ALUL)
**Cél:** Ismételd a színszekvenciát 8 körig!

1. Kattints a **START** gombra
2. Figyeld a villogó színeket
3. Ismételd meg a sorrendet
4. Minden kör után 1 új szín adódik hozzá
5. 8 kör = megoldva! ✅

---

### 📡 5. RÁDIÓ FREKVENCIA (ELŐL) - EGYSZERŰSÍTVE!
**Cél:** Hangold be a helyes frekvenciát!

🎚️ **Játékmenet:**
- Nagy zöld kijelző: **3.5 MHz**
- 4 gomb a hangoláshoz:
  - ◀◀ = -0.2 MHz (nagy lépés)
  - ◀ = -0.1 MHz (kis lépés)
  - ▶ = +0.1 MHz (kis lépés)
  - ▶▶ = +0.2 MHz (nagy lépés)
- Tartomány: **3.5 - 5.5 MHz**
- **1 tizedesjegy** - könnyebb!

📊 **EGYSZERŰ KÉPLET:**
```
Frekvencia = 3.5 + (számjegyek összege × 0.1)
```

**Példa:** Soros szám `AB4C2D`
- Számjegyek: 4+2=6
- 3.5 + (6 × 0.1) = 3.5 + 0.6 = **4.1 MHz** ✅

**Másik példa:** `XE5K9L`
- Számjegyek: 5+9=14
- 3.5 + (14 × 0.1) = 3.5 + 1.4 = **4.9 MHz** ✅

---

### 📡 6. MORSE KÓD (FELÜL)
**Cél:** Dekódold a Morse üzenetet!

**Lehetséges szavak:**
- SOS, HELLO, BOMB, HELP, CODE, WIRE, BOOM, SAFE, TIME, TICK

**Morse ABC:**
- A = `.-` | E = `.` | H = `....` | S = `...` | T = `-`
- B = `-...` | O = `---` | M = `--` stb.

**Tipp:** Írd le a Morse kódot és dekódold betűnként!

---

### 🔀 7. KAPCSOLÓK (FELÜL)
**Cél:** Állítsd be a 4 kapcsolót a helyes konfigurációra!

- ON vagy OFF állapotok
- Próbálgatással találd meg a helyes kombinációt
- **16 lehetőség** van (2^4)

**Tipp:** Módszeresen próbálj: 0000, 0001, 0010, stb.

---

### 🔑 8. JELSZÓ (HÁTUL) - 👍 EGYSZERŰSÍTVE!
**Cél:** Találd ki az 5 betűs jelszót!

**CSAK 12 EGYSZERŰ SZÓ:**
WATER, HOUSE, LIGHT, WORLD, FIRST, GREAT,
SOUND, SMALL, MAGIC, BLAST, CODES, THING

**KEVESEBB BETŰ:** 4 betű pozíciónként (régen 6!)

**Módszer:**
1. Kattints a betűkre → Változtatod őket
2. Minden pozíción **4 lehetőség** van (könnyebb!)
3. Próbálj ismert szavakat a listából
4. ELLENŐRIZ gomb → Beküldés

---

### 🗺️ 9. LABIRINTUS (HÁTUL) - 🔥 EXTRÉM NEHÉZ!
**Cél:** Navigálj a piros körtől a zöld négyzetre (7,7)!

🔥 **EXTRÉM VESZÉLYES:**
- **8x8-as rács** - Nagyobb pálya!
- **LÁTHATATLAN FALAK** vannak!
- Ha falba ütközöl → **STRIKE** ❌
- **26 lépés** a megoldáshoz! 🔥🔥
- **6x FEL mozgás** - BRUTALIS!
- Használd: ▲ ▼ ◀ ▶

**🔥🔥 MEGOLDÁS - 26 LÉPÉS:**
1. J  2. L  3. **F** 🔄  4. J  5. J
6. L  7. L  8. **F** 🔄  9. **F** 🔄  10. J
11. L  12. L  13. **F** 🔄  14. **F** 🔄  15. J
16-19. 4x L  20. J  21. **F** 🔄  22. J
23-26. 4x L 🎯

**🧠 RÖVIDÍTVE:**
<strong>J-L-F-J-J-L-L-F-F-J-L-L-F-F-J-L-L-L-L-J-F-J-L-L-L-L</strong>

**⚠️ EXTRÉM NEHÉZ:** 6x FEL (3, 8, 9, 13, 14, 21) - SOK cikcakk!

---

### 🔢 10. SZÁMSORREND (HÁTUL)
**Cél:** Rendezd sorba a számokat 1-4-ig!

- 4 gomb, számok random sorrendben
- Nyomd meg őket **növekvő sorrendben**: 1 → 2 → 3 → 4
- Ha elrontod → 1 strike

---

### 🎨 11. SZÍNKÓD (ALUL)
**Cél:** Dekódold a 3 színt betűkké!

**Színek:**
- R = Piros (Red)
- G = Zöld (Green)
- B = Kék (Blue)
- Y = Sárga (Yellow)
- M = Magenta
- C = Cián

**Példa:** Piros, Zöld, Kék → Írd be: **RGB**

---

### 🎛️ 12. GOMB FORGATÁS (ALUL)
**Cél:** Forgasd a gombot a helyes pozícióba!

- 6 LED mutat egy mintát
- LED minta alapján határozd meg a pozíciót
- Pozíciók: UP, DOWN, LEFT, RIGHT
- Kattints a pozícióra → Ellenőrzés

---

## ⏱️ IDŐMENEDZSMENT

- **5:00 - 3:00** → Zöld időzítő ✅
- **3:00 - 2:00** → Sárga időzítő ⚠️
- **2:00 - 0:00** → Piros időzítő 🔴 SIESS!

---

## 💥 HIBÁK (STRIKES)

- **1. hiba** → Első piros X
- **2. hiba** → Második piros X
- **3. hiba** → ROBBANÁS! 💥

---

## 🏆 GYŐZELEM

- ✅ Mind a 12 modul megoldva
- ✅ Max 2 hiba
- ✅ Van még idő

**→ GRATULÁLOK! A bomba hatástalanítva! 🎉**

---

## 🎲 TIPPEK ÉS TRÜKKÖK

1. **Forgasd körbe a bombát** először → Nézd meg az összes modult
2. **Kezd az egyszerű modulokkal:** Vezetékek, Gomb, Színkód
3. **Hagyhatod a nehezeket végére:** Memória, Simon, Labirintus
4. **Jegyezz fel dolgokat:** Morse kód, LED minták, stb.
5. **Ne siess!** Egy rossz döntés = 1 strike
6. **Figyelj az időre:** Maradj nyugodt a végén is!

---

## 🆘 GYAKORI HIBÁK

### ❌ Vezetékeknél
- Számold meg helyesen a vezetékeket!
- Számold meg az egyes színek darabszámát!
- Az első illeszkedő szabály a helyes!

### ❌ Gombánál
- Ha tartod, nézd meg a LED számot!
- Időzítés: A számnak **benne kell lennie** az időben (pl. LED=4, időzítő=1:34 → JÓ)

### ❌ Billentyűzetnél
- A SORREND fix, de a gombok random helyeken vannak!
- Nyomd meg MIND A 12-t SORRENDBEN!

### ❌ Labirintusnál
- LÁTHATATLAN FALAK! Legyél óvatos!
- Jegyezd meg hova NEM mehetsz!

---

## 🔄 RESET & ÚJRAKEZDÉS

- **RESET gomb** → Minden visszaáll
- **Új szériaszám** generálódik
- **Új vezetékek, jelszó, stb.**
- **Időzítő:** újra 5:00

---

## 📚 TOVÁBBI DOKUMENTÁCIÓ

- `README.md` - Teljes leírás
- `WIRES_MANUAL.md` - Vezetékek részletes szabályai
- `manual.html` - Webes kézikönyv (KÉZIKÖNYV gomb)

---

**Verzió:** 2.0 - Egyszerűsített  
**Utolsó frissítés:** 2025-10-25  
**Jó játékot! Ne robbantsd fel! 💣🚫💥**
