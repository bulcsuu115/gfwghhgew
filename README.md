# 💣 Keep Talking and Nobody Explodes - 3D Bomba 💣

## 🎮 Teljes 3D Bomba Hatástalanító Játék C# Kézikönyvvel

### 🆕 VERZIÓ 2.0 - EGYSZERŰSÍTETT!

⚠️ **ÚJ!** Vezetékek modul egyszerűsítve - **NINCS szériaszám függés!**

📖 **Gyors Útmutatók:**
- 🚀 [`QUICK_GUIDE.md`](QUICK_GUIDE.md) - Gyors útmutató minden modulhoz
- 🔌 [`WIRES_MANUAL.md`](WIRES_MANUAL.md) - Részletes vezetékek kézikönyv

---

## ✨ Funkciók

### 🎯 12 Játszható Modul:
1. **VEZETÉKEK** - Vágd el a helyes vezetéket (3-6 vezeték) - ⚠️ EGYSZERŰSÍTVE!
2. **GOMB** - Nyomd meg vagy tartsd a gombot
3. **BILLENTYŰZET** - 12 szimbólum, nyomd meg mind a 12-t SORRENDBEN!
4. **SIMON SAYS** - Ismételd a villogó szíszekvenciát (8 kör)
5. **RÁDIÓ FREKVENCIA** - Hangold be a helyes frekvenciát! 📡🎚️
6. **MORSE KÓD** - Dekódold a Morse üzenetet
7. **KI VAN RAJTA** - Szavas logikai rejtvény
8. **KOMPLEX VEZETÉKEK** - LED-es és csillagos vezetékek
9. **JELSZÓ** - Találd ki az 5 betűs jelszót (12 egyszerű szó, 4 betű/pozíció) 👍
10. **LABIRINTUS** - Navigálj a kijáratig 8x8-os rácson (láthatatlan falak! 26 lépés, 6x FEL!) 🔥🔥
11. **SZÁMSORREND** - Rendezd sorba a számokat 1-4-ig
12. **SZÍNKÓD** - Dekódold a 3 színt betűkké (RGB/YMC)

### 🎲 3D Funkciók:
- **Teljes 3D bomba modell** 6 oldalas kockával
- **Forgatható egérrel** - Húzd bárhova!
- **Touch támogatás** - Mobilon is működik
- **Automatikus forgatás** - FORGAT gombbal
- **Sima animációk** - Modern 3D CSS

### 📚 C# KÉZIKÖNYV RENDSZER:
- **Manual.cs** - Teljes C# dokumentáció minden modulhoz
- **manual.html** - Gyönyörű webes kézikönyv
- **Részletes útmutatók** - Minden modul megoldási lépései
- **Döntési táblázatok** - Vezetékek, Simon Says, stb.
- **Kódpéldák** - C# algoritmusok

---

## 🚀 Használat

### 1️⃣ Bomba Játék Indítása:
```bash
# Nyisd meg a böngészőben:
index.html
```

### 2️⃣ Kézikönyv Megnyitása:
- Kattints a **KÉZIKÖNYV** gombra a játékban
- VAGY nyisd meg: `manual.html`
- VAGY olvasd: `Manual.cs` (C# formátum)

### 3️⃣ Játék Menete:
1. **START** - Játék indítása (5 perc időzítő)
2. **Forgasd a bombát** - Nézd meg az oldalakat
3. **Hatástalanítsd a modulokat** - Kézikönyv alapján
4. **3 hiba** = ROBBANÁS! 💥
5. **Minden modul megoldva** = GYŐZELEM! 🎉

---

## 📖 Kézikönyv Használata

**FONTOS:** A kézikönyv CSAK a szakértőnek szól!
- **Szakértő** = látja a kézikönyvet, NEM látja a bombát
- **Hatástalanító** = látja a bombát, NEM látja a kézikönyvet
- **Kommunikáció** = Hatástalanító leírja → Szakértő megmondja a megoldást

### Példa Kommunikáció:
```
Hatástalanító: "4 vezeték van: piros, kék, sárga, piros. Szériaszám: AB3C4D"
Szakértő: *nézi a kézikönyvet* "Vágjad el a 2. vezetéket!"
Hatástalanító: *elvágja* "Megvan! Következő modul..."
```

---

## 🎯 Modul Megoldások (Gyors Referencia)

### VEZETÉKEK:
- 3-6 vezeték különböző színekben (piros, kék, sárga, fehér, fekete)
- Szabályok CSAK a vezetékszámtól és a színektől függnek
- **NINCS szériaszám függés!** - Egyszerűsítve!

### GOMB:
- Színek: PIROS, KÉK, SÁRGA, FEHÉR
- Feliratok: DETONATE, HOLD, PRESS, ABORT
- **Döntés:** Nyomd VAGY Tartsd
- **Ha tartod:** LED szín alapján időzítsd!

### BILLENTYŰZET:
- **12 szimbólum** random elrendezésben
- **FIX SORREND:** ☆ → ¶ → Ω → Ϙ → ☃ → Ӭ → ɶ → ψ → ¿ → λ → Ҭ → Ҽ
- Nyomd meg MIND A 12-t ebben a sorrendben!

### JELSZÓ:
- 5 betűs angol szó
- 35+ lehetséges szó (ABOUT, MAGIC, TRICK, stb.)
- Kattints a betűkre a változtatáshoz

### SZÍNKÓD:
- 3 színes négyzet
- R=Piros, G=Zöld, B=Kék, Y=Sárga, M=Magenta, C=Cián
- Írd be NAGYBETŰVEL: pl. RGB

---

## 🛠️ Technikai Részletek

### Fájlstruktúra:
```
d:\jateek\
├── index.html          # Fő játék oldal
├── manual.html         # Webes kézikönyv
├── Manual.cs           # C# dokumentáció
├── style.css           # Teljes stíluslap
├── script.js           # Játék logika (866 sor)
└── README.md           # Ez a fájl
```

### Játék Státusz:
- **Modulok:** 12
- **Idő:** 300 másodperc (5 perc)
- **Max hibák:** 3
- **Forgatás:** Egér drag vagy FORGAT gomb

### Technológiák:
- **HTML5** - Struktúra
- **CSS3** - 3D transformációk, animációk
- **Vanilla JavaScript** - Teljes játéklogika
- **C#** - Kézikönyv dokumentáció
- **Canvas API** - Labirintus modul

---

## 🎨 Dizájn Jellemzők

- **Dark Theme** - Kék-fekete gradiens háttér
- **Neon Effektek** - Zöld glow hatások
- **Responsive** - Működik mobilon is
- **3D CSS** - Valódi 3D bomba modell
- **Smooth Animations** - 60 FPS

---

## 🐛 Javított Problémák

✅ Vezetékek modul - TELJES kézikönyv implementáció (3-6 vezeték)
✅ Gomb modul - Fehér gomb támogatás + helyes logika
✅ Billentyűzet - Teljes láthatóság, kisebb méret
✅ Morse kód - Optimalizált méret
✅ Minden gomb kattintható - pointer-events javítva
✅ Modulok NEM lógnak ki - overflow hidden
✅ Menu gombok láthatók - z-index 100+
✅ 3D modell javítva - 600x400px
✅ Forgatás működik - egyszerűsített drag rendszer

---

## 🎮 Játékmenet Tippek

1. **Kommunikálj pontosan!** - Mondd el MINDEN részletet
2. **Szériaszám fontos!** - Sok modul ettől függ
3. **Időzíts!** - 5 perc gyorsan eltelik
4. **Ne siess!** - Egy hiba = 1 strike
5. **Forgasd a bombát!** - Nézd meg az összes oldalt

---

## 📝 Licenc

Ez a projekt egy rajongói fejlesztés, inspirálva a "Keep Talking and Nobody Explodes" játékkal.
Készítve tanulási és szórakozási célokra.

---

## 🎉 Játék Indítása

```bash
# Egyszerűen nyisd meg böngészőben:
index.html

# Frissítsd a böngészőt:
F5 vagy Ctrl+R
- Vagy meg kell nyomni, vagy tartani kell
- Ha tartod, akkor a megjelenő számjegy alapján időzítsd a felengedést

### 3. **Billentyűzet (Keypad)**
- 9 speciális szimbólum jelenik meg
- 4 szimbólumot kell megnyomni a helyes sorrendben
- Minden szimbólumot csak egyszer lehet megnyomni

### 4. **Simon Says**
- 4 színes gomb villog egy sorrendben
- Ismételd meg a szekvenciát
- Minden kör után egy új szín adódik hozzá

### 5. **Memória (Memory)**
- 5 szakaszos memória játék
- Számokat kell megjegyezni és nyomkodni
- Minden szakasz az előző döntésekre épít

### 6. **Morse Kód (Morse Code)**
- Egy villogó LED Morse kódot küld
- Dekódold a kódot és add meg a helyes frekvenciát
- Használd a TX gombot a beküldéshez

### 7. **Ki Van Rajta (Who's on First)**
- Szavas rejtvény
- A kijelzőn megjelenik egy szó
- Válaszd ki a helyes gombot a lehetőségek közül

### 8. **Komplex Vezetékek (Complex Wires)**
- Vezetékek LED-ekkel és csillagokkal
- Kombináld a tulajdonságokat a helyes döntéshez
- Vágd el a helyes vezetéket

## 🕹️ Kontrollok

- **START**: Játék indítása (időzítő kezdődik)
- **RESET**: Bomba és összes modul visszaállítása
- **FORGAT**: Bomba elforgatása 3D térben

## ⚠️ Játékszabályok

### Hibák (Strikes)
- Legfeljebb **3 hibát** követhetsz el
- Minden rossz döntés egy hibát eredményez
- 3 hiba után a bomba felrobban

### Időzítő
- **5 perc** áll rendelkezésre
- A zöld időzítő sárgává válik 2 perc alatt
- Pirossá válik az utolsó 1 percben
- Ha lejár az idő, a bomba felrobban

### Győzelem
- Mind a 8 modult meg kell oldani
- Az időnek le nem futnia
- Maximum 2 hiba lehet

## 🎨 Vizuális Jelzések

- **Zöld keret**: Megoldott modul
- **Piros X**: Elkövetett hibák
- **Zöld számok**: Aktív időzítő
- **3D animációk**: Lebegő bomba effekt
- **Robbanás animáció**: Vereség esetén

## 💻 Technikai Részletek

### Fájlok
- `index.html` - Fő HTML struktúra
- `style.css` - 3D stílusok és animációk
- `script.js` - Játéklogika és interakciók

### Technológiák
- **HTML5** - Szemantikus struktúra
- **CSS3** - 3D transformációk, animációk
- **Vanilla JavaScript** - Játéklogika, eseménykezelés

### Böngésző Kompatibilitás
- Chrome 90+
- Firefox 88+
- Edge 90+
- Safari 14+

## 🚀 Használat

1. Nyisd meg az `index.html` fájlt egy modern böngészőben
2. Kattints a **START** gombra a játék indításához
3. Oldd meg az összes modult az idő lejárta előtt
4. Használd a **FORGAT** gombot a bomba különböző oldalainak megtekintéséhez

## 🎯 Tippek

1. **Kezdd a legegyszerűbb modullal** - Vezetékek vagy Gomb
2. **Figyelj a szériaszámra** - Sok modul erre épít
3. **Ne siess** - Gondold át a döntéseidet
4. **Memoriter a szekvenciákat** - Simon és Memória moduloknál
5. **Forgasd a bombát** - Nézd meg az összes oldalt

## 📝 Megjegyzések

Ez egy rajongói projekt, amely a "Keep Talking and Nobody Explodes" játék inspirációjából született. A tényleges játékban sokkal több modul és komplexebb szabályok vannak.

### Fejlesztési Lehetőségek
- További modulok hozzáadása
- Részletesebb rejtvény szabályok
- Többjátékos mód (defúzer + szakértő)
- Kézikönyv PDF generálás
- Nehézségi szintek
- Hangeffektek

## 🎮 Jó Szórakozást!

Sok sikert a bomba hatástalanításához! Ne felejts el beszélni, és senki sem robban fel! 💣

---

**Készítette:** 2025  
**Verzió:** 1.0  
**Licenc:** MIT
