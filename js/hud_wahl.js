// Fallen Thrones - HUD_WAHL: welche Variante der neuen Kampf-Anzeige gilt. Der Nutzer entscheidet gesammelt, danach wird hier nur die Nummer gesetzt
// und der nicht gewaehlte Code entfernt. K1 Gegenstand (Kronen, schon gewaehlt), K2 Anzeige a Bloecke b Kanten c Glas,
// K3 K.o.-Bildschirm a Karte b Band c Leiste, K4 Ansagen a Band b Schraeg c Linie,
// K5 Lebensbalken ueber den Koepfen a Rund b Kanten c Duenn. Standard = Wahl des Nutzers
const HUD_WAHL={anzeige:'a',ko:'c',ansage:'a',balken:'a'};                 // Nutzer hat gewaehlt: K2a, K3c, K4a. K5 noch offen
const HUD_NR=k=>({a:1,b:2,c:3})[HUD_WAHL[k]]||0;                                     // 0 = alter Look (nur fuer Vergleichsbilder)
