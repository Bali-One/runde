// Inhalte für Quiz, Schätzfragen, Höher oder tiefer, Reaktion und Grimassen
(function(root){
  var z=function(t){return t.trim().split('\n').map(function(l){return l.split('|');});};
  // Frage|richtig|falsch|falsch|falsch
  var Q=z(`
Wie heißt die Hauptstadt von Australien?|Canberra|Sydney|Melbourne|Perth
Wie heißt die Hauptstadt von Kanada?|Ottawa|Toronto|Montreal|Vancouver
Wie heißt die Hauptstadt der Türkei?|Ankara|Istanbul|Izmir|Antalya
Wie heißt die Hauptstadt von Brasilien?|Brasília|Rio de Janeiro|São Paulo|Salvador
Wie heißt der höchste Berg Deutschlands?|Zugspitze|Watzmann|Brocken|Feldberg
Welcher Staat ist der kleinste der Welt?|Vatikanstadt|Monaco|San Marino|Liechtenstein
Wie heißt die Hauptstadt von Rheinland-Pfalz?|Mainz|Koblenz|Trier|Kaiserslautern
Wie viele Bundesländer hat Deutschland?|16|14|15|18
Welcher Ozean ist der größte?|Pazifik|Atlantik|Indischer Ozean|Arktischer Ozean
An welchem Fluss liegt Wien?|Donau|Rhein|Moldau|Inn
An welchem Fluss liegt Paris?|Seine|Loire|Rhône|Themse
An welchem Fluss liegt Hamburg?|Elbe|Weser|Rhein|Oder
In welchem Land steht der Schiefe Turm von Pisa?|Italien|Spanien|Frankreich|Portugal
Welches Land hat ein Ahornblatt auf der Flagge?|Kanada|Schweden|Neuseeland|Irland
In welchem Land liegt Machu Picchu?|Peru|Mexiko|Chile|Bolivien
Auf welchem Kontinent liegt die Sahara?|Afrika|Asien|Südamerika|Australien
Wie viele Knochen hat ein Erwachsener ungefähr?|206|106|306|406
Welches Organ des Menschen ist das größte?|Haut|Leber|Lunge|Gehirn
Welches Landtier ist das schnellste?|Gepard|Löwe|Strauß|Pferd
Welches Tier ist das größte der Welt?|Blauwal|Elefant|Walhai|Giraffe
Wie viele Herzen hat ein Krake?|3|1|2|8
Welches Säugetier kann richtig fliegen?|Fledermaus|Flughörnchen|Strauß|Pinguin
Welcher Planet ist der Sonne am nächsten?|Merkur|Venus|Mars|Erde
Welcher Planet ist der größte im Sonnensystem?|Jupiter|Saturn|Neptun|Uranus
Welches chemische Zeichen hat Gold?|Au|Ag|Go|Gd
Welches Gas nehmen Pflanzen zum Wachsen auf?|Kohlendioxid|Sauerstoff|Stickstoff|Helium
Wie lange braucht das Licht von der Sonne zur Erde?|Etwa 8 Minuten|Etwa 8 Sekunden|Etwa 1 Stunde|Etwa 1 Tag
Was ist das härteste natürliche Mineral?|Diamant|Granit|Quarz|Marmor
Welches Vitamin bildet der Körper mit Hilfe von Sonnenlicht?|Vitamin D|Vitamin C|Vitamin A|Vitamin K
Wie viele Zähne hat ein Erwachsener mit allen Weisheitszähnen?|32|28|30|36
Was fressen Große Pandas fast nur?|Bambus|Eukalyptus|Fisch|Gras
Wie heißt ein weibliches Wildschwein?|Bache|Ricke|Fähe|Stute
In welchem Jahr fiel die Berliner Mauer?|1989|1985|1991|1993
In welchem Jahr sank die Titanic?|1912|1902|1922|1932
In welchem Jahr betrat der erste Mensch den Mond?|1969|1959|1965|1975
Wer war der erste Bundeskanzler?|Konrad Adenauer|Ludwig Erhard|Willy Brandt|Helmut Schmidt
In welcher Stadt wurde Johannes Gutenberg geboren?|Mainz|Nürnberg|Straßburg|Köln
In welchem Jahr begann die Französische Revolution?|1789|1689|1815|1848
Seit wann zahlen wir in Deutschland mit Euro-Bargeld?|2002|1999|2000|2004
In welchem Jahr erreichte Kolumbus Amerika?|1492|1392|1592|1692
Welche Sprache sprachen die alten Römer?|Latein|Italienisch|Griechisch|Spanisch
Welcher Vulkan verschüttete Pompeji?|Vesuv|Ätna|Stromboli|Krakatau
Wer malte die Mona Lisa?|Leonardo da Vinci|Michelangelo|Raffael|Rembrandt
Wer malte die „Sternennacht“?|Vincent van Gogh|Claude Monet|Pablo Picasso|Gustav Klimt
Wer schrieb „Faust“?|Goethe|Schiller|Lessing|Kafka
Wer schrieb „Romeo und Julia“?|Shakespeare|Goethe|Dickens|Molière
Wer schrieb „Die Verwandlung“?|Franz Kafka|Thomas Mann|Hermann Hesse|Bertolt Brecht
Wer komponierte „Die Zauberflöte“?|Mozart|Beethoven|Bach|Wagner
Wer komponierte die Musik zur „Ode an die Freude“?|Beethoven|Mozart|Haydn|Brahms
Wie viele Tasten hat ein normales Klavier?|88|66|78|96
Wie viele Saiten hat eine normale Gitarre?|6|4|5|8
Wie heißt der Freund von Sherlock Holmes?|Dr. Watson|Dr. Jekyll|Dr. Who|Dr. No
Wie viele Ringe hat das olympische Zeichen?|5|4|6|7
Wie viele Spieler einer Fußballmannschaft stehen auf dem Platz?|11|10|9|12
Wie viele Spieler einer Handballmannschaft stehen auf dem Feld?|7|6|5|8
Wer wurde 2014 Fußball-Weltmeister?|Deutschland|Argentinien|Brasilien|Spanien
Wie lang ist ein Marathon ungefähr?|42 Kilometer|36 Kilometer|50 Kilometer|30 Kilometer
Wie viele Punkte kann man beim Darts mit drei Pfeilen höchstens werfen?|180|150|170|501
Wie viele Punkte braucht man im Tischtennis mindestens für einen Satz?|11|15|21|25
In welcher Sportart gibt es einen Aufschlag und einen Schmetterschlag, aber keinen Ball?|Badminton|Tennis|Volleyball|Tischtennis
Was ist die Hauptzutat von Guacamole?|Avocado|Gurke|Erbsen|Kiwi
Woraus wird Hummus gemacht?|Kichererbsen|Linsen|Bohnen|Mais
Aus welchem Land kommt Paella?|Spanien|Italien|Portugal|Mexiko
Woraus besteht Marzipan vor allem?|Mandeln und Zucker|Haselnüsse und Honig|Kokos und Milch|Mehl und Butter
Woraus wird Tofu gemacht?|Sojabohnen|Reis|Milch|Weizen
Woraus macht man Popcorn?|Mais|Reis|Weizen|Kartoffeln
Was bedeutet „al dente“?|Bissfest|Sehr scharf|Ohne Salz|Überbacken
Von welcher Pflanze kommt Safran?|Krokus|Tulpe|Sonnenblume|Mohn
Woraus wird Tequila gemacht?|Agave|Zuckerrohr|Kartoffeln|Reis
Woraus wird Sauerkraut gemacht?|Weißkohl|Blumenkohl|Rotkohl|Chinakohl
Welche Zutat lässt Hefeteig aufgehen?|Hefe|Salz|Butter|Zucker
Was misst ein Barometer?|Luftdruck|Temperatur|Windstärke|Lautstärke
In welcher Einheit misst man elektrische Spannung?|Volt|Watt|Ampere|Ohm
Wie viele Bit hat ein Byte?|8|4|10|16
Wofür steht „www“?|World Wide Web|World Web Window|Wide Wire Web|Web World Wire
Wie lang ist eine Meile ungefähr?|1,6 Kilometer|1,2 Kilometer|2,1 Kilometer|0,8 Kilometer
Was ist die kleinste Primzahl?|2|1|3|0
Was ist die Wurzel aus 144?|12|14|16|24
Wie viel Grad haben die Winkel im Dreieck zusammen?|180|90|270|360
Welche Zahl ist das römische L?|50|100|500|5
Wie viele Sekunden hat eine Stunde?|3600|600|6000|2400
Wie viele Felder hat ein Schachbrett?|64|48|81|100
Wie viel sind 15 Prozent von 200?|30|15|45|20
Wie viel ist 7 mal 8?|56|54|63|48
Was ist ein Palindrom?|Ein Wort, das rückwärts gleich ist|Ein sehr langes Wort|Ein Wort ohne Vokale|Ein erfundenes Wort
Womit beschäftigt sich ein Ornithologe?|Vögel|Ohren|Insekten|Gesteine
Was sammelt ein Philatelist?|Briefmarken|Münzen|Schallplatten|Schmetterlinge
Was sammelt ein Numismatiker?|Münzen|Briefmarken|Uhren|Pilze
Was heißt „merhaba“ auf Deutsch?|Hallo|Danke|Bitte|Tschüss
Was heißt „gracias“ auf Deutsch?|Danke|Bitte|Guten Morgen|Entschuldigung
Was heißt „butterfly“ auf Deutsch?|Schmetterling|Butterblume|Fliege|Butterbrot
Was bedeutet FIFO im Lager?|Was zuerst kommt, geht zuerst raus|Was zuletzt kommt, geht zuerst raus|Schweres kommt nach unten|Fünf Kisten pro Palette
Welche Farbe entsteht aus Blau und Gelb?|Grün|Orange|Lila|Braun
Welche Farbe entsteht aus Rot und Weiß?|Rosa|Orange|Lila|Beige
Wie heißt das Fest am Ende des Ramadan?|Zuckerfest|Opferfest|Lichterfest|Erntedank
Wie viele Kerzen brennen am 4. Advent am Adventskranz?|4|3|5|1
Welcher Monat hat manchmal 29 Tage?|Februar|April|Juni|November
Welches Tier ist im Schach eine Figur?|Pferd|Löwe|Adler|Hund
Welche Blutgruppe gibt es nicht?|C|A|B|AB
Welches Metall ist bei Raumtemperatur flüssig?|Quecksilber|Blei|Zinn|Aluminium
Wie heißt der längste Fluss, der durch Deutschland fließt?|Donau|Rhein|Elbe|Main
Welcher Muskel arbeitet dein ganzes Leben ohne Pause?|Herz|Bizeps|Zunge|Wadenmuskel
Wie viele Minuten dauert ein Fußballspiel ohne Verlängerung?|90|80|60|100
Welche Währung hat Japan?|Yen|Won|Yuan|Dollar
Welche Währung hat die Schweiz?|Franken|Euro|Krone|Schilling`);
  var QK=z(`
Welches Tier macht „Muh“?|Kuh|Schaf|Pferd|Schwein
Wie viele Beine hat eine Spinne?|8|6|4|10
Welche Farbe hat eine reife Banane?|Gelb|Blau|Rot|Lila
Welches Tier hat einen Rüssel?|Elefant|Löwe|Giraffe|Zebra
Wo wohnt ein Eisbär?|Am Nordpol|In der Wüste|Im Dschungel|Im Keller
Was macht eine Raupe, wenn sie groß ist?|Sie wird ein Schmetterling|Sie wird ein Vogel|Sie wird eine Schlange|Sie wird ein Fisch
Wie viele Tage hat eine Woche?|7|5|6|10
Welche Jahreszeit kommt nach dem Winter?|Frühling|Sommer|Herbst|Karneval
Was braucht man zum Schneemannbauen?|Schnee|Sand|Regen|Laub
Welches Tier trägt sein Haus auf dem Rücken?|Schnecke|Maus|Frosch|Hund
Wer bringt die Ostereier?|Der Osterhase|Der Nikolaus|Die Zahnfee|Der Postbote
Wie viele Räder hat ein Dreirad?|3|2|4|1
Welche Farbe hat die Ampel, wenn man gehen darf?|Grün|Rot|Gelb|Blau
Was fressen Kaninchen gern?|Karotten|Pizza|Steine|Schokolade
Welches Tier hat einen sehr langen Hals?|Giraffe|Nilpferd|Igel|Bär
Wer löscht Feuer?|Die Feuerwehr|Der Bäcker|Der Zahnarzt|Der Pilot
Was kommt aus der Kuh?|Milch|Saft|Tee|Cola
Wie viele Finger hat eine Hand?|5|4|6|10
Womit putzt man die Zähne?|Zahnbürste|Haarbürste|Besen|Schwamm
Welches Tier ist schwarz-weiß gestreift?|Zebra|Löwe|Elefant|Kamel
Was ist rund und rollt?|Ball|Buch|Tisch|Kissen
Wie viele Zwerge kennt Schneewittchen?|7|3|5|12
Welches Tier kann fliegen?|Adler|Pinguin|Hund|Schwein
Was scheint nachts am Himmel?|Mond|Regenbogen|Sonne|Ampel
Wie viel ist 2 plus 3?|5|4|6|23
Wie viel ist 10 minus 4?|6|5|7|4
Womit schreibt man in der Schule?|Stift|Löffel|Hammer|Gabel
Welches Tier quakt?|Frosch|Fuchs|Fisch|Schlange
Welche Farbe entsteht aus Gelb und Blau?|Grün|Rot|Schwarz|Orange
Was zieht man bei Regen an?|Gummistiefel|Badehose|Sandalen|Schlafanzug
Wer wohnt im Bienenstock?|Bienen|Ameisen|Mäuse|Vögel
Was ist das größte Tier?|Blauwal|Elefant|Dino im Museum|Pferd
Welche Form hat ein Würfel an jeder Seite?|Quadrat|Kreis|Dreieck|Stern
Was fährt auf Schienen?|Zug|Auto|Schiff|Fahrrad
Wie heißt das Baby vom Hund?|Welpe|Kalb|Fohlen|Küken
Wie heißt das Baby vom Pferd?|Fohlen|Ferkel|Lamm|Welpe`);
  // Frage|Wert|Einheit
  var S=z(`
Wie hoch ist der Kölner Dom?|157|Meter
Wie hoch ist der Eiffelturm mit Antenne?|330|Meter
Wie hoch ist der Berliner Fernsehturm?|368|Meter
Wie hoch ist die Zugspitze?|2962|Meter
Wie hoch ist der Mount Everest?|8849|Meter
Wie hoch ist der Burj Khalifa in Dubai?|828|Meter
Wie viele Stufen führen auf den Südturm des Kölner Doms?|533|Stufen
Wie viele Stufen hat der Eiffelturm bis ganz oben?|1665|Stufen
Wie lang ist der Rhein ungefähr?|1233|Kilometer
Wie lang ist die Donau ungefähr?|2850|Kilometer
Wie tief ist der Bodensee an der tiefsten Stelle?|251|Meter
Wie viele Knochen hat ein Erwachsener ungefähr?|206|Knochen
Wie lang war die Titanic?|269|Meter
Wie lang war die Berliner Mauer rund um West-Berlin ungefähr?|155|Kilometer
Wie weit ist der Mond im Schnitt entfernt?|384400|Kilometer
Wie groß ist der Umfang der Erde am Äquator?|40075|Kilometer
In welchem Jahr wurde der Eiffelturm fertig?|1889|
In welchem Jahr kam das erste iPhone auf den Markt?|2007|
In welchem Jahr wurde Albert Einstein geboren?|1879|
In welchem Jahr startete die Fußball-Bundesliga?|1963|
In welchem Jahr war die erste Fußball-Weltmeisterschaft?|1930|
In welchem Jahr meldete Carl Benz sein Auto zum Patent an?|1886|
In welchem Jahr entdeckte Alexander Fleming das Penicillin?|1928|
Wie alt wurde Mozart?|35|Jahre
Wie alt wurde Goethe?|82|Jahre
Wie viele Sekunden hat ein Tag?|86400|Sekunden
Wie viele Stunden hat ein normales Jahr?|8760|Stunden
Wie viele Minuten hat eine Woche?|10080|Minuten
Wie viele Mitgliedsstaaten haben die Vereinten Nationen?|193|Staaten
Wie viele Karten hat ein Rommé-Spiel mit 6 Jokern?|110|Karten
Wie viele Halswirbel hat eine Giraffe?|7|Halswirbel
Wie viele Monate ist eine Elefantenkuh ungefähr schwanger?|22|Monate
Wie schnell ist der Schall in der Luft ungefähr?|1235|km/h
Wie viele Zimmer hat der Buckingham-Palast?|775|Zimmer
Wie viele Stockwerke hat der Burj Khalifa?|163|Stockwerke
Wie breit ist ein Fußballtor?|732|Zentimeter
Wie hoch hängt ein Basketballkorb?|305|Zentimeter
Wie lang ist eine Tischtennisplatte?|274|Zentimeter
Wie hoch ist die Elbphilharmonie in Hamburg?|110|Meter
Wie hoch ist der Brocken im Harz?|1141|Meter
Wie viele Quadratkilometer hat Deutschland ungefähr?|357600|km²
Wie viele Tage brauchte Apollo 11 für die ganze Reise zum Mond und zurück?|8|Tage
Wie viele Jahre stand die Berliner Mauer?|28|Jahre
In welchem Jahr n. Chr. brach der Vesuv über Pompeji aus?|79|
Wie viele Meter läuft man im Stadion in einer Runde?|400|Meter
Wie viele Punkte bringt das „Bullseye“ in der Mitte der Dartscheibe?|50|Punkte
Wie viel wiegt ein Elefantenbulle in Afrika ungefähr?|6000|Kilogramm
Wie lang kann ein Blauwal werden?|33|Meter
Wie viele Länder gibt es in Afrika?|54|Länder`);
  var SK=z(`
Wie viele Tage hat ein normales Jahr?|365|Tage
Wie viele Buchstaben hat das Alphabet ohne Ä, Ö, Ü und ß?|26|Buchstaben
Wie viele Zähne hat ein ganzes Milchgebiss?|20|Zähne
Wie viele Punkte sind auf einem Würfel zusammen?|21|Punkte
Wie viele Stunden hat ein Tag?|24|Stunden
Wie viele Minuten hat eine Stunde?|60|Minuten
Wie viele Beine haben 3 Spinnen zusammen?|24|Beine
Wie viele Räder haben 5 Autos zusammen?|20|Räder
Wie viele Zentimeter hat ein Meter?|100|Zentimeter
Wie viele Türchen hat ein Adventskalender?|24|Türchen
Wie viele Planeten kreisen um die Sonne?|8|Planeten
Wie viele Arme hat ein Krake?|8|Arme
Wie viele Wochen hat ein Jahr ungefähr?|52|Wochen
Wie viele Spieler stehen beim Fußball auf dem Platz, beide Teams zusammen?|22|Spieler
Wie viele Cent sind 5 Euro?|500|Cent
Wie viele Finger und Zehen hast du zusammen?|20|Stück
Wie viele Monate haben 31 Tage?|7|Monate
Wie viele Meter hoch wird eine große Giraffe?|5|Meter
Wie viele Felder hat ein Schachbrett?|64|Felder
Wie viele Tasten hat ein Klavier?|88|Tasten`);
  // Frage, Einheit, Mindestabstand, kleiner gewinnt?, Dinge
  var v=function(f,e,q,k,t){return{f:f,e:e,q:q,k:k,d:t.split(',').map(function(x){var p=x.split(':');return[p[0],+p[1]];})};};
  var H=[
    v('Was ist höher?','m',1.1,0,'Eiffelturm:330,Kölner Dom:157,Burj Khalifa:828,Berliner Fernsehturm:368,Freiheitsstatue mit Sockel:93,Elbphilharmonie:110,Empire State Building mit Antenne:443,Schiefer Turm von Pisa:57,Cheops-Pyramide:139'),
    v('Welcher Berg ist höher?','m',1.08,0,'Mount Everest:8849,Zugspitze:2962,Mont Blanc:4806,Kilimandscharo:5895,Brocken:1141,Großglockner:3798,Ararat:5137,Feldberg im Schwarzwald:1493,Matterhorn:4478'),
    v('Welches Land ist größer?','km²',1.18,0,'Deutschland:357600,Frankreich:544000,Italien:302000,Österreich:83900,Schweiz:41300,Türkei:783600,Griechenland:132000,Portugal:92200,Schweden:450000,Ägypten:1002000,Japan:378000,Island:103000,Großbritannien:244000'),
    v('Was wiegt mehr?','kg',1.4,0,'Blauwal:150000,Elefant:6000,Nashorn:2300,Giraffe:1200,Eisbär:450,Löwe:190,Strauß:120,Wolf:40,Biber:22,Fuchs:7,Igel:1'),
    v('Wer ist schneller?','km/h',1.3,0,'Gepard:110,Wanderfalke im Sturzflug:320,Pferd:70,Usain Bolt:44,Hausmaus:12,Schildkröte:0.3,Katze:48,Elefant:35'),
    v('Was war früher?','',3,1,'Kolumbus erreicht Amerika:1492,Fall der Berliner Mauer:1989,Erste Mondlandung:1969,Untergang der Titanic:1912,Beginn der Französischen Revolution:1789,Das erste iPhone:2007,Erste Fußball-WM:1930,Euro-Bargeld:2002,Das Auto von Carl Benz:1886,Telefon-Patent von Bell:1876,Untergang von Pompeji:79,Das erste YouTube-Video:2005,Bau der Cheops-Pyramide:-2560'),
    v('Welcher Fluss ist länger?','km',1.15,0,'Nil:6650,Mississippi:3770,Donau:2850,Rhein:1233,Elbe:1094,Themse:346,Main:527,Wolga:3530,Seine:777'),
    v('Was hat mehr Kalorien? (je 100 Gramm)','kcal',1.25,0,'Gurke:12,Apfel:52,Banane:90,Butter:740,Schokolade:540,Pommes:290,Avocado:160,Weißbrot:240,Gekochter Reis:130,Gouda:360')];
  var G=z(`
😱|zu Tode erschrocken
😍|total verliebt
🤢|etwas Ekliges gegessen
🍋|in eine Zitrone gebissen
😴|gleich eingeschlafen
😡|stinksauer
🤩|Star entdeckt
😭|bitterlich weinen
🤔|scharf nachdenken
😜|völlig verrückt
🐵|wie ein Affe
🐟|wie ein Fisch
😏|etwas ausgeheckt
🥶|eiskalt gefroren
🥵|viel zu scharf gegessen
😇|unschuldig wie ein Engel
🤧|kurz vor dem Niesen
😬|bei etwas erwischt
🧐|wie ein feiner Lord
😮|Riesenüberraschung
🦁|brüllender Löwe
💪|stärkster Mensch der Welt
😒|total gelangweilt
🤐|ein Geheimnis bewahren
🐸|wie ein Frosch
👻|wie ein Gespenst`);
  // Reaktion: Signale. farbe: Name:Wert, bild: Zeichen:Name
  var R={farben:[['Grün','#2e9e4f'],['Rot','#c4242f'],['Blau','#2f6fc4'],['Gelb','#f0c02e'],['Lila','#7b3fa0'],['Orange','#e8762e']],
    tiere:[['🐶','Hund'],['🐱','Katze'],['🐮','Kuh'],['🐷','Schwein'],['🐸','Frosch'],['🦁','Löwe'],['🐘','Elefant'],['🐧','Pinguin'],['🦊','Fuchs'],['🐻','Bär']],
    essen:[['🍕','Pizza'],['🍎','Apfel'],['🍌','Banane'],['🍔','Burger'],['🍦','Eis'],['🍓','Erdbeere'],['🥕','Karotte'],['🍩','Donut']],
    stars:{'ein Fußballer':['Lionel Messi','Cristiano Ronaldo','Thomas Müller','Manuel Neuer','Pelé'],'eine Sängerin':['Rihanna','Madonna','Helene Fischer','Lady Gaga','Shakira'],'ein Schauspieler':['Brad Pitt','Will Smith','Tom Cruise','Johnny Depp','Til Schweiger'],'ein Komponist':['Mozart','Beethoven','Bach','Vivaldi','Chopin']}};
  root.Wissen={quiz:{alle:Q,kinder:QK},schaetz:{alle:S,kinder:SK},hoeher:H,grimassen:G,reakt:R};if(typeof module!=='undefined')module.exports=root.Wissen;
})(typeof window!=='undefined'?window:globalThis);
