# 16:8 Ritmus – iPhone widget (Scriptable)

## Telepítés
1. App Store-ból telepítsd a **Scriptable** alkalmazást (ingyenes).
2. Nyisd meg ezt a scriptet a GitHubon: https://raw.githubusercontent.com/zergebalu-collab/chatgpt-test/main/widget/16-8-ritmus.js
3. A Scriptable-ban hozz létre új scriptet, másold be a teljes kódot, és mentsd **16:8 Ritmus** néven.
4. A kód tetején az `EATING_START = "12:00"` értéket állítsd a saját étkezési ablakod kezdetére. (Az appban beállított időt nem tudja automatikusan olvasni.)
5. Hosszan nyomj a kezdőképernyő egy üres részére, majd `+` → **Scriptable** → Medium widget.
6. Widget hozzáadása után hosszan nyomj a widgetre → **Widget szerkesztése** → Script: **16:8 Ritmus**.

A widget böjti/étkezési állapotot, visszaszámlálást, progresszt és a következő váltás idejét mutatja. A frissítés gyakoriságát az iOS saját widgetfrissítési szabályai korlátozhatják, ezért a másodperces frissítés nem garantált.

## Idő beállítása
A script elején:
```js
const EATING_START = "12:00";
```
Ez az étkezési ablak kezdete, 24 órás formátumban.
