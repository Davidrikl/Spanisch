'use strict';

const STAGES = [
  ['Einstieg', 'A0–A1'],
  ['Alltag & Schule', 'A1'],
  ['Vergangenheit & sicherer Alltag', 'A2'],
  ['Fortgeschritten & Meisterschaft', 'B1–B2']
];

// Jede Karte enthält den Ausdruck, seine Bedeutung und einen zweisprachigen Beispielsatz.
const LESSONS = [
  {
    title: 'Aussprache & Begrüßung',
    rule: 'Sprich a, e, i, o und u klar und gleichmäßig. Das h bleibt stumm, ñ klingt wie nj und j wie das ch in Bach. Ein einfaches r zwischen Vokalen schlägt kurz an, rr rollt. Wörter auf Vokal, n oder s betont man meist auf der vorletzten Silbe, andere auf der letzten. Ein Akzent zeigt die betonte Silbe an.',
    examples: [
      ['¡Hola! ¿Qué tal?', 'Hallo! Wie geht’s? Das h in hola hörst du nicht.'],
      ['Me llamo Ana.', 'Ich heiße Ana. Das ll klingt in vielen Regionen wie das deutsche j.'],
      ['¡Buenos días, señor!', 'Guten Morgen, mein Herr! Betone das í in días.']
    ],
    cards: [
      ['Hola','Hallo','¡Hola, Julia!','Hallo, Julia!'],
      ['Buenos días','Guten Morgen','Buenos días, señora López.','Guten Morgen, Frau López.'],
      ['Buenas tardes','Guten Tag (nachmittags)','Buenas tardes, Pedro.','Guten Tag, Pedro.'],
      ['Buenas noches','Gute Nacht','Buenas noches, mamá.','Gute Nacht, Mama.'],
      ['¿Qué tal?','Wie geht’s?','Hola, ¿qué tal?','Hallo, wie geht’s?'],
      ['Me llamo','Ich heiße','Me llamo David.','Ich heiße David.'],
      ['¿Cómo te llamas?','Wie heißt du?','Hola, ¿cómo te llamas?','Hallo, wie heißt du?'],
      ['Mucho gusto','Freut mich','Mucho gusto, Elena.','Freut mich, Elena.'],
      ['Gracias','Danke','Muy bien, gracias.','Sehr gut, danke.'],
      ['Hasta luego','Bis später','¡Hasta luego, amigos!','Bis später, Freunde!']
    ]
  },
  {
    title: 'Zahlen, Uhrzeit & Alter',
    rule: 'Bis 29 schreibst du Zahlen zusammen. Ab 31 verbindest du Zehner und Einer mit y. Beim Alter benutzt du tener (haben). Es la una gilt für ein Uhr, sonst heißt es son las. Für die halbe Stunde addierst du dreißig Minuten zur vollen Stunde.',
    examples: [
      ['Tengo veintiún años.', 'Ich bin 21 Jahre alt. Vor años wird uno zu un.'],
      ['Son las tres y media.', 'Es ist halb vier.'],
      ['Es la una menos cuarto.', 'Es ist Viertel vor eins.']
    ],
    cards: [
      ['cero','null','El marcador está a cero.','Die Anzeige steht auf null.'],
      ['dieciséis','sechzehn','Mi hermano tiene dieciséis años.','Mein Bruder ist sechzehn Jahre alt.'],
      ['veintidós','zweiundzwanzig','Hay veintidós alumnos.','Es gibt zweiundzwanzig Schüler.'],
      ['treinta y cinco','fünfunddreißig','Cuesta treinta y cinco euros.','Es kostet fünfunddreißig Euro.'],
      ['cien','hundert','Tengo cien fotos.','Ich habe hundert Fotos.'],
      ['¿Qué hora es?','Wie spät ist es?','Perdona, ¿qué hora es?','Entschuldige, wie spät ist es?'],
      ['Es la una','Es ist ein Uhr','Es la una de la tarde.','Es ist ein Uhr nachmittags.'],
      ['Son las dos y cuarto','Es ist Viertel nach zwei','Son las dos y cuarto de la tarde.','Es ist Viertel nach zwei am Nachmittag.'],
      ['¿Cuántos años tienes?','Wie alt bist du?','Luis, ¿cuántos años tienes?','Luis, wie alt bist du?'],
      ['Tengo quince años','Ich bin fünfzehn Jahre alt','Tengo quince años y vivo en Madrid.','Ich bin fünfzehn Jahre alt und wohne in Madrid.']
    ],
    numbers: [
      'cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve',
      'diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve',
      'veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve',
      'treinta','treinta y uno','treinta y dos','treinta y tres','treinta y cuatro','treinta y cinco','treinta y seis','treinta y siete','treinta y ocho','treinta y nueve',
      'cuarenta','cuarenta y uno','cuarenta y dos','cuarenta y tres','cuarenta y cuatro','cuarenta y cinco','cuarenta y seis','cuarenta y siete','cuarenta y ocho','cuarenta y nueve',
      'cincuenta','cincuenta y uno','cincuenta y dos','cincuenta y tres','cincuenta y cuatro','cincuenta y cinco','cincuenta y seis','cincuenta y siete','cincuenta y ocho','cincuenta y nueve',
      'sesenta','sesenta y uno','sesenta y dos','sesenta y tres','sesenta y cuatro','sesenta y cinco','sesenta y seis','sesenta y siete','sesenta y ocho','sesenta y nueve',
      'setenta','setenta y uno','setenta y dos','setenta y tres','setenta y cuatro','setenta y cinco','setenta y seis','setenta y siete','setenta y ocho','setenta y nueve',
      'ochenta','ochenta y uno','ochenta y dos','ochenta y tres','ochenta y cuatro','ochenta y cinco','ochenta y seis','ochenta y siete','ochenta y ocho','ochenta y nueve',
      'noventa','noventa y uno','noventa y dos','noventa y tres','noventa y cuatro','noventa y cinco','noventa y seis','noventa y siete','noventa y ocho','noventa y nueve','cien'
    ]
  },
  {
    title: 'Artikel, Geschlecht & Plural',
    rule: 'Lerne Nomen zusammen mit dem Artikel. Häufig ist -o männlich und -a weiblich. Bestimmt heißt es el oder la, unbestimmt un oder una. Im Plural werden daraus los, las, unos und unas. Nach Vokalen kommt meist -s, nach Konsonanten -es. Ein z wird dabei zu c.',
    examples: [
      ['el libro → los libros', 'das Buch → die Bücher'],
      ['una ciudad → unas ciudades', 'eine Stadt → einige Städte'],
      ['el lápiz → los lápices', 'der Bleistift → die Bleistifte']
    ],
    cards: [
      ['el libro','das Buch','El libro es azul.','Das Buch ist blau.'],
      ['la casa','das Haus','La casa tiene dos puertas.','Das Haus hat zwei Türen.'],
      ['un coche','ein Auto','Hay un coche en la calle.','Auf der Straße steht ein Auto.'],
      ['una mesa','ein Tisch','Necesito una mesa grande.','Ich brauche einen großen Tisch.'],
      ['los lápices','die Bleistifte','Los lápices son rojos.','Die Bleistifte sind rot.'],
      ['las ciudades','die Städte','Las ciudades son grandes.','Die Städte sind groß.'],
      ['unos amigos','ein paar Freunde','Vienen unos amigos de Ana.','Ein paar Freunde von Ana kommen.'],
      ['unas flores','ein paar Blumen','Compro unas flores para ti.','Ich kaufe ein paar Blumen für dich.'],
      ['el día','der Tag','El día es largo.','Der Tag ist lang.'],
      ['la mano','die Hand','Levanta la mano.','Hebe die Hand.']
    ]
  },
  {
    title: 'Ser, estar & Pronomen',
    rule: 'Ser ordnet zu und beschreibt Identität, Herkunft oder Eigenschaften. Estar bezeichnet den Ort von Personen und Dingen sowie Zustände. Die Verbform verrät oft schon, wer gemeint ist. Du kannst yo, tú, él, ella, nosotros, nosotras, vosotros, vosotras, ellos und ellas dann weglassen. Usted und ustedes sind höfliche Anreden mit der dritten Person. In Lateinamerika ist ustedes auch die normale Anrede für ihr.',
    examples: [
      ['Soy de Perú.', 'Ich komme aus Peru.'],
      ['Estamos en casa.', 'Wir sind zu Hause.'],
      ['Es aburrido. Está aburrido.', 'Er ist langweilig. Ihm ist langweilig.']
    ],
    cards: [
      ['yo soy','ich bin (Identität)','Yo soy Pablo.','Ich bin Pablo.'],
      ['tú eres','du bist (Herkunft)','Tú eres de Lima.','Du kommst aus Lima.'],
      ['ella es','sie ist (Beruf)','Ella es médica.','Sie ist Ärztin.'],
      ['nosotros somos','wir sind (Identität)','Nosotros somos hermanos.','Wir sind Brüder.'],
      ['vosotras sois','ihr seid (Eigenschaft, weiblich)','Vosotras sois simpáticas.','Ihr seid nett.'],
      ['ellos son','sie sind (Herkunft)','Ellos son de Chile.','Sie kommen aus Chile.'],
      ['estoy','ich bin (Zustand)','Estoy bien, gracias.','Mir geht es gut, danke.'],
      ['estás','du bist (Ort)','¿Estás en casa?','Bist du zu Hause?'],
      ['está','er ist (Ort)','Pablo está en Madrid.','Pablo ist in Madrid.'],
      ['estamos','wir sind (Zustand)','Estamos cansados.','Wir sind müde.']
    ]
  },
  {
    title: 'Familie, haben & brauchen',
    rule: 'Tener bedeutet haben. Bei tú, él, ella, usted, ellos, ellas und ustedes wechselt e zu ie. Die Form für yo lautet tengo. Mit tener que und Infinitiv sagst du, was jemand tun muss. Necesitar bedeutet brauchen. Mi und mis richten sich nach der Anzahl der genannten Dinge oder Personen.',
    examples: [
      ['Tengo dos hermanas.', 'Ich habe zwei Schwestern.'],
      ['Mi padre tiene que trabajar.', 'Mein Vater muss arbeiten.'],
      ['Mis abuelos necesitan ayuda.', 'Meine Großeltern brauchen Hilfe.']
    ],
    cards: [
      ['tengo','ich habe','Tengo una familia grande.','Ich habe eine große Familie.'],
      ['tienes','du hast','¿Tienes hermanos?','Hast du Geschwister?'],
      ['tiene','sie hat','Ana tiene un hijo.','Ana hat einen Sohn.'],
      ['tenemos que','wir müssen','Tenemos que salir.','Wir müssen los.'],
      ['necesito','ich brauche','Necesito tu ayuda.','Ich brauche deine Hilfe.'],
      ['mi madre','meine Mutter','Mi madre se llama Julia.','Meine Mutter heißt Julia.'],
      ['mi padre','mein Vater','Mi padre cocina muy bien.','Mein Vater kocht sehr gut.'],
      ['mis abuelos','meine Großeltern','Mis abuelos viven cerca.','Meine Großeltern wohnen in der Nähe.'],
      ['mi hermana','meine Schwester','Mi hermana tiene diez años.','Meine Schwester ist zehn Jahre alt.'],
      ['mi primo','mein Cousin','Mi primo estudia en Sevilla.','Mein Cousin studiert in Sevilla.']
    ]
  },
  {
    title: 'Regelmäßige Verben im Präsens',
    rule: 'Streiche -ar, -er oder -ir und setze die Endung für die Person ein. In der Reihenfolge yo, tú, él, nosotros, vosotros, ellos gilt für -ar die Reihe -o, -as, -a, -amos, -áis, -an. Für -er gilt -o, -es, -e, -emos, -éis, -en und für -ir gilt -o, -es, -e, -imos, -ís, -en.',
    examples: [
      ['Hablamos español.', 'Wir sprechen Spanisch.'],
      ['Coméis juntos.', 'Ihr esst zusammen.'],
      ['Viven en Málaga.', 'Sie wohnen in Málaga.']
    ],
    cards: [
      ['hablo','ich spreche','Hablo dos idiomas.','Ich spreche zwei Sprachen.'],
      ['estudias','du lernst','¿Estudias español?','Lernst du Spanisch?'],
      ['trabaja','er arbeitet','Mi tío trabaja aquí.','Mein Onkel arbeitet hier.'],
      ['bailamos','wir tanzen','Bailamos en la plaza.','Wir tanzen auf dem Platz.'],
      ['coméis','ihr esst','¿Coméis en casa?','Esst ihr zu Hause?'],
      ['beben','sie trinken','Mis amigos beben agua.','Meine Freunde trinken Wasser.'],
      ['aprendo','ich lerne (aprender)','Aprendo algo nuevo cada día.','Ich lerne jeden Tag etwas Neues.'],
      ['vives','du wohnst','¿Dónde vives ahora?','Wo wohnst du jetzt?'],
      ['escribimos','wir schreiben','Escribimos una carta.','Wir schreiben einen Brief.'],
      ['abren','sie öffnen','Abren la tienda a las nueve.','Sie öffnen den Laden um neun.']
    ]
  },
  {
    title: 'Schule, Hobbys & Bestellen',
    rule: 'Mit querer drückst du einen Wunsch aus. Quisiera wirkt beim Bestellen besonders höflich. Bei gustar ist die Sache, die gefällt, das Subjekt. Me gusta passt zu einer Sache oder einer Tätigkeit, me gustan zu mehreren Dingen. Mit te oder le sagst du, wem etwas gefällt.',
    examples: [
      ['Quiero jugar al fútbol.', 'Ich möchte Fußball spielen.'],
      ['Me gusta leer.', 'Ich lese gern.'],
      ['¿Te gustan las tapas?', 'Magst du Tapas?']
    ],
    cards: [
      ['el instituto','die weiterführende Schule','El instituto está cerca.','Die weiterführende Schule ist in der Nähe.'],
      ['los deberes','die Hausaufgaben','Hago los deberes después de comer.','Ich mache nach dem Essen Hausaufgaben.'],
      ['jugar al fútbol','Fußball spielen','Prefiero jugar al fútbol.','Ich spiele lieber Fußball.'],
      ['tocar la guitarra','Gitarre spielen','Sé tocar la guitarra.','Ich kann Gitarre spielen.'],
      ['me gusta','mir gefällt','Me gusta la música.','Mir gefällt die Musik.'],
      ['me gustan','mir gefallen','Me gustan estos libros.','Mir gefallen diese Bücher.'],
      ['quiero','ich möchte','Quiero comer algo.','Ich möchte etwas essen.'],
      ['quisiera','ich hätte gern','Quisiera una tortilla, por favor.','Ich hätte gern ein Omelett, bitte.'],
      ['un vaso de agua','ein Glas Wasser','¿Me trae un vaso de agua?','Bringen Sie mir ein Glas Wasser?'],
      ['la cuenta','die Rechnung','La cuenta, por favor.','Die Rechnung, bitte.']
    ]
  },
  {
    title: 'Fragen & nahe Zukunft',
    rule: 'Fragewörter tragen in direkten und indirekten Fragen einen Akzent. Setze bei direkten Fragen am Anfang ¿ und am Ende ?. Für Pläne verwendest du die Präsensform von ir (voy, vas, va, vamos, vais, van), dann a und den unveränderten Infinitiv.',
    examples: [
      ['¿Qué vas a hacer?', 'Was wirst du machen?'],
      ['No sé cuándo va a llegar.', 'Ich weiß nicht, wann sie ankommen wird.'],
      ['Vamos a viajar en tren.', 'Wir werden mit dem Zug reisen.']
    ],
    cards: [
      ['qué','was','¿Qué quieres comer?','Was möchtest du essen?'],
      ['quién','wer','¿Quién va a venir?','Wer wird kommen?'],
      ['dónde','wo','¿Dónde está la estación?','Wo ist der Bahnhof?'],
      ['cuándo','wann','¿Cuándo sale el tren?','Wann fährt der Zug ab?'],
      ['cómo','wie','¿Cómo vas al colegio?','Wie kommst du zur Schule?'],
      ['por qué','warum','¿Por qué estudias español?','Warum lernst du Spanisch?'],
      ['cuánto','wie viel','¿Cuánto cuesta el billete?','Wie viel kostet die Fahrkarte?'],
      ['voy a estudiar','ich werde lernen (Plan)','Hoy voy a estudiar en casa.','Heute werde ich zu Hause lernen.'],
      ['vamos a salir','wir werden ausgehen (Plan)','Vamos a salir esta noche.','Wir werden heute Abend ausgehen.'],
      ['van a venir','sie werden kommen (Plan)','Van a venir el domingo.','Sie werden am Sonntag kommen.']
    ]
  },
  {
    title: 'Pretérito Perfecto',
    rule: 'Verbinde he, has, ha, hemos, habéis oder han mit dem Partizip. Aus -ar wird -ado, aus -er und -ir wird -ido. Das Partizip bleibt unverändert. In weiten Teilen Spaniens ist diese Form typisch für abgeschlossene Ereignisse in einem noch laufenden Zeitraum oder Erfahrungen bis heute. In vielen Teilen Lateinamerikas steht hier oft das Indefinido.',
    examples: [
      ['Hoy he hablado con Luis.', 'Heute habe ich mit Luis gesprochen.'],
      ['¿Has comido ya?', 'Hast du schon gegessen?'],
      ['Nunca hemos visto el mar.', 'Wir haben noch nie das Meer gesehen.']
    ],
    cards: [
      ['he estudiado','ich habe gelernt (Perfecto)','Hoy he estudiado mucho.','Heute habe ich viel gelernt.'],
      ['has comido','du hast gegessen (Perfecto)','¿Has comido algo hoy?','Hast du heute etwas gegessen?'],
      ['ha vivido','sie hat gewohnt (Perfecto)','Ana ha vivido en tres países.','Ana hat in drei Ländern gewohnt.'],
      ['hemos hecho','wir haben gemacht (Perfecto)','Hemos hecho una pausa.','Wir haben eine Pause gemacht.'],
      ['habéis visto','ihr habt gesehen (Perfecto)','¿Habéis visto mi móvil?','Habt ihr mein Handy gesehen?'],
      ['han dicho','sie haben gesagt (Perfecto)','Han dicho que sí.','Sie haben Ja gesagt.'],
      ['he escrito','ich habe geschrieben (Perfecto)','Te he escrito dos mensajes.','Ich habe dir zwei Nachrichten geschrieben.'],
      ['ha puesto','er hat gestellt (Perfecto)','Luis ha puesto el vaso en la mesa.','Luis hat das Glas auf den Tisch gestellt.'],
      ['hemos vuelto','wir sind zurückgekehrt (Perfecto)','Hemos vuelto a casa.','Wir sind nach Hause zurückgekehrt.'],
      ['he oído','ich habe gehört (Perfecto)','He oído tu voz.','Ich habe deine Stimme gehört.']
    ]
  },
  {
    title: 'Pretérito Indefinido',
    rule: 'Erzähle abgeschlossene Ereignisse in der Vergangenheit mit dem Indefinido. Für -ar lauten die Endungen -é, -aste, -ó, -amos, -asteis, -aron. Für -er und -ir sind es -í, -iste, -ió, -imos, -isteis, -ieron. Unregelmäßige Formen wie tuve tragen keinen Akzent. Ser und ir haben dieselben Formen. Der Kontext entscheidet.',
    examples: [
      ['Ayer hablé con Ana.', 'Gestern sprach ich mit Ana.'],
      ['El sábado fui al cine.', 'Am Samstag ging ich ins Kino.'],
      ['La película fue fantástica.', 'Der Film war fantastisch.']
    ],
    cards: [
      ['hablé','ich sprach (Indefinido)','Ayer hablé con mi profesora.','Gestern sprach ich mit meiner Lehrerin.'],
      ['compraste','du kauftest','¿Qué compraste ayer?','Was hast du gestern gekauft?'],
      ['comió','er aß (Indefinido)','Pablo comió una manzana.','Pablo aß einen Apfel.'],
      ['salimos','wir gingen aus (Indefinido)','Anoche salimos a cenar.','Gestern Abend gingen wir essen.'],
      ['vivisteis','ihr wohntet (Indefinido)','Vivisteis allí dos años.','Ihr habt dort zwei Jahre gewohnt.'],
      ['llegaron','sie kamen an (Indefinido)','Llegaron a las seis.','Sie kamen um sechs an.'],
      ['fui','ich ging (ir, Indefinido)','Fui al parque el lunes.','Am Montag ging ich in den Park.'],
      ['fue','es war (ser, Indefinido)','El viaje fue corto.','Die Reise war kurz.'],
      ['tuve','ich hatte (Indefinido)','Ayer tuve un examen.','Gestern hatte ich eine Prüfung.'],
      ['hizo','sie machte (Indefinido)','Ana hizo una tarta.','Ana machte einen Kuchen.']
    ]
  },
  {
    title: 'Imperfecto oder Indefinido?',
    rule: 'Das Imperfecto beschreibt Hintergrund, laufende Vorgänge und Gewohnheiten. Bei -ar verwendest du -aba, -abas, -aba, -ábamos, -abais, -aban. Bei -er und -ir gilt -ía, -ías, -ía, -íamos, -íais, -ían. Nur ser, ir und ver weichen vom Muster ab. Das Indefinido erzählt, was als einzelnes Ereignis geschah.',
    examples: [
      ['De niño jugaba en el patio.', 'Als Kind spielte ich immer im Hof.'],
      ['Mientras leía, sonó el teléfono.', 'Während ich las, klingelte das Telefon.'],
      ['Llovía cuando llegamos.', 'Es regnete, als wir ankamen.']
    ],
    cards: [
      ['era','ich war (ser, Imperfecto)','Cuando era niño, vivía en Cádiz.','Als ich ein Kind war, wohnte ich in Cádiz.'],
      ['iba','ich ging (ir, Imperfecto)','Antes iba a pie.','Früher ging ich zu Fuß.'],
      ['veíamos','wir sahen (Imperfecto)','Veíamos el mar cada día.','Wir sahen jeden Tag das Meer.'],
      ['jugabas','du spieltest (Imperfecto)','Siempre jugabas aquí.','Du spieltest immer hier.'],
      ['llovía','es regnete (Imperfecto)','Llovía y hacía frío.','Es regnete und es war kalt.'],
      ['tenían','sie hatten (Imperfecto)','Mis tíos tenían un gato.','Meine Tante und mein Onkel hatten eine Katze.'],
      ['estudiaba','ich lernte (Imperfecto)','Estudiaba cuando llamaste.','Ich lernte gerade, als du anriefst.'],
      ['de repente','plötzlich','De repente, se abrió la puerta.','Plötzlich ging die Tür auf.'],
      ['sonó','es klingelte (Indefinido)','El teléfono sonó una vez.','Das Telefon klingelte einmal.'],
      ['mientras','während','Mientras dormía, llegó el tren.','Während ich schlief, kam der Zug an.']
    ]
  },
  {
    title: 'Reflexive Verben, Objekte, por & para',
    rule: 'Bei reflexiven Verben zeigt me, te, se, nos, os oder se den Rückbezug an. Direkte Objekte ersetzt du durch lo, la, los oder las, indirekte durch le oder les. Vor lo, la, los oder las wird le oder les zu se. Por nennt oft Grund, Weg oder Tausch. Para nennt Ziel, Zweck oder Empfänger.',
    examples: [
      ['Me lavo las manos.', 'Ich wasche mir die Hände.'],
      ['Le doy el libro. Se lo doy.', 'Ich gebe ihr das Buch. Ich gebe es ihr.'],
      ['Paso por el parque para ir a casa.', 'Ich gehe durch den Park, um nach Hause zu kommen.']
    ],
    cards: [
      ['me levanto','ich stehe auf','Me levanto a las siete.','Ich stehe um sieben auf.'],
      ['te duchas','du duschst','¿Te duchas por la mañana?','Duschst du morgens?'],
      ['se acuesta','er geht ins Bett','Luis se acuesta temprano.','Luis geht früh ins Bett.'],
      ['nos vemos','wir sehen uns','Nos vemos mañana.','Wir sehen uns morgen.'],
      ['lo compro','ich kaufe es (männlich)','Lo compro en el mercado.','Ich kaufe es auf dem Markt.'],
      ['la conozco','ich kenne sie (Singular)','La conozco muy bien.','Ich kenne sie sehr gut.'],
      ['le escribo','ich schreibe ihm','Le escribo a mi hermano.','Ich schreibe meinem Bruder.'],
      ['se lo doy','ich gebe es ihr','Se lo doy a Marta.','Ich gebe es Marta.'],
      ['por la lluvia','wegen des Regens','No salimos por la lluvia.','Wegen des Regens gehen wir nicht raus.'],
      ['para ti','für dich','Este regalo es para ti.','Dieses Geschenk ist für dich.']
    ]
  },
  {
    title: 'Futuro Simple & Condicional',
    rule: 'Hänge beim Futuro -é, -ás, -á, -emos, -éis, -án an den Infinitiv. Es drückt Zukunft oder eine Vermutung über die Gegenwart aus. Beim Condicional verwendest du -ía, -ías, -ía, -íamos, -íais, -ían für Wünsche, höfliche Bitten oder Möglichkeiten. Beide Zeiten teilen sich unregelmäßige Stämme wie tendr-, har- und podr-.',
    examples: [
      ['Mañana saldré temprano.', 'Morgen werde ich früh losgehen.'],
      ['¿Dónde está Ana? Estará en casa.', 'Wo ist Ana? Sie wird wohl zu Hause sein.'],
      ['¿Podrías ayudarme?', 'Könntest du mir helfen?']
    ],
    cards: [
      ['viajaré','ich werde reisen (Futuro)','Viajaré a México en julio.','Ich werde im Juli nach Mexiko reisen.'],
      ['tendrás','du wirst haben','Tendrás tiempo mañana.','Du wirst morgen Zeit haben.'],
      ['estará','er wird wohl sein','Luis estará en clase.','Luis wird wohl im Unterricht sein.'],
      ['haremos','wir werden machen','¿Qué haremos el domingo?','Was werden wir am Sonntag machen?'],
      ['vendrán','sie werden kommen (Futuro)','Vendrán a cenar.','Sie werden zum Abendessen kommen.'],
      ['me gustaría','ich würde gern','Me gustaría viajar más.','Ich würde gern mehr reisen.'],
      ['podrías','du könntest','¿Podrías cerrar la puerta?','Könntest du die Tür schließen?'],
      ['sería','es wäre','Sería una buena idea.','Das wäre eine gute Idee.'],
      ['iríamos','wir würden gehen','Con más tiempo, iríamos al museo.','Mit mehr Zeit würden wir ins Museum gehen.'],
      ['diría','ich würde sagen','Yo diría que sí.','Ich würde Ja sagen.']
    ]
  },
  {
    title: 'Imperativo & Redewendungen',
    rule: 'Bei regelmäßigen Verben gleicht die bejahte tú-Aufforderung der dritten Person Singular im Präsens. Merke dir ven, di, sal, haz, ten, ve, pon und sé. Für usted, nosotros und verneinte Aufforderungen nutzt du Formen des Subjuntivo. Hänge Pronomen an bejahte Befehle an. Bei einer Verneinung stehen sie vor dem Verb.',
    examples: [
      ['Dímelo. No me lo digas.', 'Sag es mir. Sag es mir nicht.'],
      ['Pase, por favor.', 'Kommen Sie bitte herein.'],
      ['Hablemos con calma.', 'Lass uns in Ruhe reden.']
    ],
    cards: [
      ['ven aquí','komm her','Ven aquí un momento.','Komm kurz her.'],
      ['hazlo','mach es','Hazlo con cuidado.','Mach es vorsichtig.'],
      ['dime','sag mir','Dime la verdad.','Sag mir die Wahrheit.'],
      ['ten cuidado','sei vorsichtig','Ten cuidado al cruzar.','Sei beim Überqueren vorsichtig.'],
      ['pon la mesa','deck den Tisch','Pon la mesa, por favor.','Deck bitte den Tisch.'],
      ['no te preocupes','mach dir keine Sorgen','No te preocupes por mí.','Mach dir keine Sorgen um mich.'],
      ['siga recto','gehen Sie geradeaus','Siga recto hasta el puente.','Gehen Sie geradeaus bis zur Brücke.'],
      ['vamos','los, gehen wir','¡Vamos al parque!','Gehen wir in den Park!'],
      ['echa una mano','hilf mit','Echa una mano en la cocina.','Hilf in der Küche mit.'],
      ['que aproveche','guten Appetit','¡Que aproveche, amigos!','Guten Appetit, Freunde!']
    ]
  },
  {
    title: 'Wünsche & Subjuntivo',
    rule: 'Nach Wünschen, Zweifeln und Gefühlen folgt häufig que mit Subjuntivo, wenn sich das Subjekt ändert. Nimm meist die yo-Form des Präsens ohne -o. Für -ar folgen -e, -es, -e, -emos, -éis, -en. Für -er und -ir folgen -a, -as, -a, -amos, -áis, -an. Wichtige Ausnahmen sind sea, esté, vaya und sepa.',
    examples: [
      ['Quiero salir. Quiero que salgas.', 'Ich will ausgehen. Ich möchte, dass du ausgehst.'],
      ['Dudo que sea verdad.', 'Ich bezweifle, dass es wahr ist.'],
      ['Me alegra que estés aquí.', 'Ich freue mich, dass du hier bist.']
    ],
    cards: [
      ['espero que','ich hoffe, dass','Espero que tengas suerte.','Ich hoffe, dass du Glück hast.'],
      ['quiero que','ich möchte, dass','Quiero que vengas conmigo.','Ich möchte, dass du mitkommst.'],
      ['dudo que','ich bezweifle, dass','Dudo que llegue hoy.','Ich bezweifle, dass er heute ankommt.'],
      ['me alegra que','ich freue mich, dass','Me alegra que puedas venir.','Ich freue mich, dass du kommen kannst.'],
      ['ojalá','hoffentlich','¡Ojalá haga sol mañana!','Hoffentlich scheint morgen die Sonne!'],
      ['sea','er sei (ser, Subjuntivo)','No creo que sea médico.','Ich glaube nicht, dass er Arzt ist.'],
      ['estés','du seist (estar, Subjuntivo)','Espero que estés bien.','Ich hoffe, dass es dir gut geht.'],
      ['vayamos','wir gehen (ir, Subjuntivo)','Propone que vayamos a pie.','Sie schlägt vor, dass wir zu Fuß gehen.'],
      ['hagan','sie machen (Subjuntivo)','Es importante que hagan una pausa.','Es ist wichtig, dass sie eine Pause machen.'],
      ['sepas','du weißt (Subjuntivo)','Quiero que sepas la verdad.','Ich möchte, dass du die Wahrheit kennst.']
    ]
  },
  {
    title: 'Argumentieren & Sätze verbinden',
    rule: 'Ordne deine Meinung, begründe sie und räume Gegenargumente ein. Sin embargo markiert einen Gegensatz, además ergänzt ein Argument. Nach a pesar de steht ein Nomen oder ein Infinitiv. Aunque mit Indikativ stellt eine Tatsache fest. Mit Subjuntivo kann es eine offene Möglichkeit ausdrücken.',
    examples: [
      ['Aunque llueve, salgo.', 'Obwohl es regnet, gehe ich raus.'],
      ['Aunque llueva, saldré.', 'Selbst wenn es regnet, werde ich rausgehen.'],
      ['A pesar del coste, el proyecto merece la pena.', 'Trotz der Kosten lohnt sich das Projekt.']
    ],
    cards: [
      ['en mi opinión','meiner Meinung nach','En mi opinión, falta tiempo.','Meiner Meinung nach fehlt Zeit.'],
      ['por un lado','einerseits','Por un lado, el tren es cómodo.','Einerseits ist der Zug bequem.'],
      ['por otro lado','andererseits','Por otro lado, cuesta más.','Andererseits kostet er mehr.'],
      ['sin embargo','jedoch','Sin embargo, hay otra opción.','Es gibt jedoch eine andere Möglichkeit.'],
      ['aunque','obwohl','Aunque es caro, vale la pena.','Obwohl es teuer ist, lohnt es sich.'],
      ['además','außerdem','Además, ahorramos energía.','Außerdem sparen wir Energie.'],
      ['a pesar de','trotz','A pesar de la lluvia, salimos.','Trotz des Regens gingen wir raus.'],
      ['ya que','da (Begründung)','Voy a pie, ya que vivo cerca.','Ich gehe zu Fuß, da ich in der Nähe wohne.'],
      ['por lo tanto','folglich','Por lo tanto, debemos actuar.','Folglich müssen wir handeln.'],
      ['en conclusión','abschließend','En conclusión, necesitamos un cambio.','Abschließend lässt sich sagen, dass wir eine Veränderung brauchen.']
    ]
  }
];

const PERSONS = ['yo','tú','él / ella / usted','nosotros / nosotras','vosotros / vosotras','ellos / ellas / ustedes'];
const COMMANDS = ['tú','usted','nosotros / nosotras'];
const TENSES = [
  'Presente','Ir a + Infinitivo','Pretérito Perfecto','Pretérito Indefinido',
  'Pretérito Imperfecto','Futuro Simple','Condicional','Imperativo','Presente de Subjuntivo'
];
const LEVELS = ['A0–A1','A2','B1–B2'];
const TENSE_LEVEL = [0,0,1,1,1,1,2,2,2];

// Reihenfolge gemäß TENSES und PERSONS, beim bejahten Imperativ gemäß COMMANDS.
// Der Schrägstrich trennt gleichwertige Formen. Alle Formen sind ausgeschrieben.
const VERBS = {
  hablar: [
    'sprechen',
    'hablo|hablas|habla|hablamos|habláis|hablan',
    'voy a hablar|vas a hablar|va a hablar|vamos a hablar|vais a hablar|van a hablar',
    'he hablado|has hablado|ha hablado|hemos hablado|habéis hablado|han hablado',
    'hablé|hablaste|habló|hablamos|hablasteis|hablaron',
    'hablaba|hablabas|hablaba|hablábamos|hablabais|hablaban',
    'hablaré|hablarás|hablará|hablaremos|hablaréis|hablarán',
    'hablaría|hablarías|hablaría|hablaríamos|hablaríais|hablarían',
    'habla|hable|hablemos',
    'hable|hables|hable|hablemos|habléis|hablen'
  ],
  comer: [
    'essen',
    'como|comes|come|comemos|coméis|comen',
    'voy a comer|vas a comer|va a comer|vamos a comer|vais a comer|van a comer',
    'he comido|has comido|ha comido|hemos comido|habéis comido|han comido',
    'comí|comiste|comió|comimos|comisteis|comieron',
    'comía|comías|comía|comíamos|comíais|comían',
    'comeré|comerás|comerá|comeremos|comeréis|comerán',
    'comería|comerías|comería|comeríamos|comeríais|comerían',
    'come|coma|comamos',
    'coma|comas|coma|comamos|comáis|coman'
  ],
  vivir: [
    'leben',
    'vivo|vives|vive|vivimos|vivís|viven',
    'voy a vivir|vas a vivir|va a vivir|vamos a vivir|vais a vivir|van a vivir',
    'he vivido|has vivido|ha vivido|hemos vivido|habéis vivido|han vivido',
    'viví|viviste|vivió|vivimos|vivisteis|vivieron',
    'vivía|vivías|vivía|vivíamos|vivíais|vivían',
    'viviré|vivirás|vivirá|viviremos|viviréis|vivirán',
    'viviría|vivirías|viviría|viviríamos|viviríais|vivirían',
    'vive|viva|vivamos',
    'viva|vivas|viva|vivamos|viváis|vivan'
  ],
  ser: [
    'sein (Identität)',
    'soy|eres|es|somos|sois|son',
    'voy a ser|vas a ser|va a ser|vamos a ser|vais a ser|van a ser',
    'he sido|has sido|ha sido|hemos sido|habéis sido|han sido',
    'fui|fuiste|fue|fuimos|fuisteis|fueron',
    'era|eras|era|éramos|erais|eran',
    'seré|serás|será|seremos|seréis|serán',
    'sería|serías|sería|seríamos|seríais|serían',
    'sé|sea|seamos',
    'sea|seas|sea|seamos|seáis|sean'
  ],
  estar: [
    'sein (Ort, Zustand)',
    'estoy|estás|está|estamos|estáis|están',
    'voy a estar|vas a estar|va a estar|vamos a estar|vais a estar|van a estar',
    'he estado|has estado|ha estado|hemos estado|habéis estado|han estado',
    'estuve|estuviste|estuvo|estuvimos|estuvisteis|estuvieron',
    'estaba|estabas|estaba|estábamos|estabais|estaban',
    'estaré|estarás|estará|estaremos|estaréis|estarán',
    'estaría|estarías|estaría|estaríamos|estaríais|estarían',
    'está|esté|estemos',
    'esté|estés|esté|estemos|estéis|estén'
  ],
  tener: [
    'haben',
    'tengo|tienes|tiene|tenemos|tenéis|tienen',
    'voy a tener|vas a tener|va a tener|vamos a tener|vais a tener|van a tener',
    'he tenido|has tenido|ha tenido|hemos tenido|habéis tenido|han tenido',
    'tuve|tuviste|tuvo|tuvimos|tuvisteis|tuvieron',
    'tenía|tenías|tenía|teníamos|teníais|tenían',
    'tendré|tendrás|tendrá|tendremos|tendréis|tendrán',
    'tendría|tendrías|tendría|tendríamos|tendríais|tendrían',
    'ten|tenga|tengamos',
    'tenga|tengas|tenga|tengamos|tengáis|tengan'
  ],
  ir: [
    'gehen, fahren',
    'voy|vas|va|vamos|vais|van',
    'voy a ir|vas a ir|va a ir|vamos a ir|vais a ir|van a ir',
    'he ido|has ido|ha ido|hemos ido|habéis ido|han ido',
    'fui|fuiste|fue|fuimos|fuisteis|fueron',
    'iba|ibas|iba|íbamos|ibais|iban',
    'iré|irás|irá|iremos|iréis|irán',
    'iría|irías|iría|iríamos|iríais|irían',
    've|vaya|vamos/vayamos',
    'vaya|vayas|vaya|vayamos|vayáis|vayan'
  ],
  hacer: [
    'machen, tun',
    'hago|haces|hace|hacemos|hacéis|hacen',
    'voy a hacer|vas a hacer|va a hacer|vamos a hacer|vais a hacer|van a hacer',
    'he hecho|has hecho|ha hecho|hemos hecho|habéis hecho|han hecho',
    'hice|hiciste|hizo|hicimos|hicisteis|hicieron',
    'hacía|hacías|hacía|hacíamos|hacíais|hacían',
    'haré|harás|hará|haremos|haréis|harán',
    'haría|harías|haría|haríamos|haríais|harían',
    'haz|haga|hagamos',
    'haga|hagas|haga|hagamos|hagáis|hagan'
  ],
  poder: [
    'können',
    'puedo|puedes|puede|podemos|podéis|pueden',
    'voy a poder|vas a poder|va a poder|vamos a poder|vais a poder|van a poder',
    'he podido|has podido|ha podido|hemos podido|habéis podido|han podido',
    'pude|pudiste|pudo|pudimos|pudisteis|pudieron',
    'podía|podías|podía|podíamos|podíais|podían',
    'podré|podrás|podrá|podremos|podréis|podrán',
    'podría|podrías|podría|podríamos|podríais|podrían',
    'puede|pueda|podamos',
    'pueda|puedas|pueda|podamos|podáis|puedan'
  ],
  querer: [
    'wollen, lieben',
    'quiero|quieres|quiere|queremos|queréis|quieren',
    'voy a querer|vas a querer|va a querer|vamos a querer|vais a querer|van a querer',
    'he querido|has querido|ha querido|hemos querido|habéis querido|han querido',
    'quise|quisiste|quiso|quisimos|quisisteis|quisieron',
    'quería|querías|quería|queríamos|queríais|querían',
    'querré|querrás|querrá|querremos|querréis|querrán',
    'querría|querrías|querría|querríamos|querríais|querrían',
    'quiere|quiera|queramos',
    'quiera|quieras|quiera|queramos|queráis|quieran'
  ],
  decir: [
    'sagen',
    'digo|dices|dice|decimos|decís|dicen',
    'voy a decir|vas a decir|va a decir|vamos a decir|vais a decir|van a decir',
    'he dicho|has dicho|ha dicho|hemos dicho|habéis dicho|han dicho',
    'dije|dijiste|dijo|dijimos|dijisteis|dijeron',
    'decía|decías|decía|decíamos|decíais|decían',
    'diré|dirás|dirá|diremos|diréis|dirán',
    'diría|dirías|diría|diríamos|diríais|dirían',
    'di|diga|digamos',
    'diga|digas|diga|digamos|digáis|digan'
  ],
  saber: [
    'wissen',
    'sé|sabes|sabe|sabemos|sabéis|saben',
    'voy a saber|vas a saber|va a saber|vamos a saber|vais a saber|van a saber',
    'he sabido|has sabido|ha sabido|hemos sabido|habéis sabido|han sabido',
    'supe|supiste|supo|supimos|supisteis|supieron',
    'sabía|sabías|sabía|sabíamos|sabíais|sabían',
    'sabré|sabrás|sabrá|sabremos|sabréis|sabrán',
    'sabría|sabrías|sabría|sabríamos|sabríais|sabrían',
    'sabe|sepa|sepamos',
    'sepa|sepas|sepa|sepamos|sepáis|sepan'
  ],
  venir: [
    'kommen',
    'vengo|vienes|viene|venimos|venís|vienen',
    'voy a venir|vas a venir|va a venir|vamos a venir|vais a venir|van a venir',
    'he venido|has venido|ha venido|hemos venido|habéis venido|han venido',
    'vine|viniste|vino|vinimos|vinisteis|vinieron',
    'venía|venías|venía|veníamos|veníais|venían',
    'vendré|vendrás|vendrá|vendremos|vendréis|vendrán',
    'vendría|vendrías|vendría|vendríamos|vendríais|vendrían',
    'ven|venga|vengamos',
    'venga|vengas|venga|vengamos|vengáis|vengan'
  ],
  poner: [
    'stellen, legen',
    'pongo|pones|pone|ponemos|ponéis|ponen',
    'voy a poner|vas a poner|va a poner|vamos a poner|vais a poner|van a poner',
    'he puesto|has puesto|ha puesto|hemos puesto|habéis puesto|han puesto',
    'puse|pusiste|puso|pusimos|pusisteis|pusieron',
    'ponía|ponías|ponía|poníamos|poníais|ponían',
    'pondré|pondrás|pondrá|pondremos|pondréis|pondrán',
    'pondría|pondrías|pondría|pondríamos|pondríais|pondrían',
    'pon|ponga|pongamos',
    'ponga|pongas|ponga|pongamos|pongáis|pongan'
  ],
  salir: [
    'hinausgehen',
    'salgo|sales|sale|salimos|salís|salen',
    'voy a salir|vas a salir|va a salir|vamos a salir|vais a salir|van a salir',
    'he salido|has salido|ha salido|hemos salido|habéis salido|han salido',
    'salí|saliste|salió|salimos|salisteis|salieron',
    'salía|salías|salía|salíamos|salíais|salían',
    'saldré|saldrás|saldrá|saldremos|saldréis|saldrán',
    'saldría|saldrías|saldría|saldríamos|saldríais|saldrían',
    'sal|salga|salgamos',
    'salga|salgas|salga|salgamos|salgáis|salgan'
  ],
  dar: [
    'geben',
    'doy|das|da|damos|dais|dan',
    'voy a dar|vas a dar|va a dar|vamos a dar|vais a dar|van a dar',
    'he dado|has dado|ha dado|hemos dado|habéis dado|han dado',
    'di|diste|dio|dimos|disteis|dieron',
    'daba|dabas|daba|dábamos|dabais|daban',
    'daré|darás|dará|daremos|daréis|darán',
    'daría|darías|daría|daríamos|daríais|darían',
    'da|dé|demos',
    'dé|des|dé|demos|deis|den'
  ],
  ver: [
    'sehen',
    'veo|ves|ve|vemos|veis|ven',
    'voy a ver|vas a ver|va a ver|vamos a ver|vais a ver|van a ver',
    'he visto|has visto|ha visto|hemos visto|habéis visto|han visto',
    'vi|viste|vio|vimos|visteis|vieron',
    'veía|veías|veía|veíamos|veíais|veían',
    'veré|verás|verá|veremos|veréis|verán',
    'vería|verías|vería|veríamos|veríais|verían',
    've|vea|veamos',
    'vea|veas|vea|veamos|veáis|vean'
  ],
  oír: [
    'hören',
    'oigo|oyes|oye|oímos|oís|oyen',
    'voy a oír|vas a oír|va a oír|vamos a oír|vais a oír|van a oír',
    'he oído|has oído|ha oído|hemos oído|habéis oído|han oído',
    'oí|oíste|oyó|oímos|oísteis|oyeron',
    'oía|oías|oía|oíamos|oíais|oían',
    'oiré|oirás|oirá|oiremos|oiréis|oirán',
    'oiría|oirías|oiría|oiríamos|oiríais|oirían',
    'oye|oiga|oigamos',
    'oiga|oigas|oiga|oigamos|oigáis|oigan'
  ]
};

// Ein Paar pro Sprechpause im Nachsprech-Modus.
const READINGS = [
  {
    level:'A1', title:'En la cafetería', subtitle:'Im Café',
    lines:[
      ['Buenos días, ¿qué desea?','Guten Morgen, was wünschen Sie?'],
      ['Quisiera un café con leche y una tostada.','Ich hätte gern einen Milchkaffee und einen Toast.'],
      ['¿Con tomate o con mantequilla?','Mit Tomate oder mit Butter?'],
      ['Con tomate, por favor.','Mit Tomate, bitte.'],
      ['¿Quiere algo más?','Möchten Sie noch etwas?'],
      ['Sí, un vaso de agua.','Ja, ein Glas Wasser.'],
      ['Aquí tiene.','Bitte sehr.'],
      ['Muchas gracias, ¿cuánto es?','Vielen Dank, wie viel macht das?'],
      ['Son cuatro euros.','Das macht vier Euro.']
    ]
  },
  {
    level:'A1', title:'Mi barrio', subtitle:'Mein Viertel',
    lines:[
      ['Me llamo Irene y vivo en Valencia.','Ich heiße Irene und wohne in Valencia.'],
      ['Mi calle es pequeña y tranquila.','Meine Straße ist klein und ruhig.'],
      ['Al lado de mi casa hay una panadería.','Neben meinem Haus gibt es eine Bäckerei.'],
      ['Por la mañana compro pan allí.','Morgens kaufe ich dort Brot.'],
      ['Después voy al instituto en bicicleta.','Danach fahre ich mit dem Fahrrad zur Schule.'],
      ['Por la tarde juego al fútbol con mis amigas.','Nachmittags spiele ich mit meinen Freundinnen Fußball.'],
      ['Nuestro parque está cerca del río.','Unser Park liegt in der Nähe des Flusses.'],
      ['Me gusta mucho mi barrio.','Mein Viertel gefällt mir sehr.']
    ]
  },
  {
    level:'A2', title:'Un tren perdido', subtitle:'Der verpasste Zug',
    lines:[
      ['Ayer me levanté tarde y salí sin desayunar.','Gestern stand ich spät auf und ging ohne Frühstück los.'],
      ['Cuando llegué a la estación, el tren ya no estaba.','Als ich am Bahnhof ankam, war der Zug schon weg.'],
      ['En la pantalla ponía que el siguiente salía en una hora.','Auf der Anzeige stand, dass der nächste in einer Stunde abfuhr.'],
      ['Decidí tomar un café mientras esperaba.','Ich beschloss, während der Wartezeit einen Kaffee zu trinken.'],
      ['De repente, oí una voz conocida.','Plötzlich hörte ich eine vertraute Stimme.'],
      ['Era Clara, una amiga del colegio.','Es war Clara, eine Schulfreundin.'],
      ['También iba a Córdoba, así que viajamos juntas.','Sie wollte auch nach Córdoba, also fuhren wir zusammen.'],
      ['Al final, me alegré de perder aquel tren.','Am Ende war ich froh, den Zug verpasst zu haben.']
    ]
  },
  {
    level:'A2', title:'Planes para el sábado', subtitle:'Pläne fürs Wochenende',
    lines:[
      ['¿Has visto el nuevo mercado del puerto?','Hast du den neuen Markt am Hafen gesehen?'],
      ['Todavía no, pero me gustaría ir.','Noch nicht, aber ich würde gern hingehen.'],
      ['¿Por qué no vamos el sábado por la mañana?','Warum gehen wir nicht am Samstagvormittag hin?'],
      ['Tengo que ayudar a mi padre hasta las once.','Ich muss meinem Vater bis elf Uhr helfen.'],
      ['Entonces podemos quedar a las doce en la plaza.','Dann können wir uns um zwölf auf dem Platz treffen.'],
      ['Perfecto, ¿llevamos algo para comer?','Perfekt, nehmen wir etwas zu essen mit?'],
      ['Prefiero comprar algo allí y comer junto al mar.','Ich würde lieber dort etwas kaufen und am Meer essen.'],
      ['De acuerdo, te llamo cuando salga de casa.','Einverstanden, ich rufe dich an, wenn ich von zu Hause losgehe.']
    ]
  },
  {
    level:'B1', title:'Una ciudad sin coches', subtitle:'Eine Stadt ohne Autos',
    lines:[
      ['El ayuntamiento quiere limitar el tráfico en el centro.','Die Stadtverwaltung möchte den Verkehr im Zentrum einschränken.'],
      ['Algunos comerciantes temen que la medida les haga perder clientes.','Einige Ladenbesitzer befürchten, durch die Maßnahme Kunden zu verlieren.'],
      ['Sin embargo, en mi barrio ocurrió lo contrario.','In meinem Viertel geschah jedoch das Gegenteil.'],
      ['Cuando cerraron nuestra calle al tráfico, abrieron dos terrazas.','Als unsere Straße für den Verkehr gesperrt wurde, eröffneten zwei Lokale mit Außenterrassen.'],
      ['Ahora la gente pasa más tiempo allí y entra en las tiendas.','Jetzt verbringen die Leute dort mehr Zeit und gehen in die Geschäfte.'],
      ['Es cierto que algunas personas necesitan el coche para desplazarse.','Es stimmt, dass manche Menschen ein Auto brauchen, um sich fortzubewegen.'],
      ['Por eso propongo que se mantenga el acceso para ellas.','Deshalb schlage ich vor, dass sie weiterhin Zufahrt haben.'],
      ['Además, haría falta mejorar el transporte público.','Außerdem müsste man den öffentlichen Nahverkehr verbessern.'],
      ['Así podríamos disfrutar de calles más tranquilas sin dejar a nadie atrás.','So könnten wir ruhigere Straßen genießen, ohne jemanden zurückzulassen.']
    ]
  },
  {
    level:'B1', title:'Aprender a equivocarse', subtitle:'Aus Fehlern lernen',
    lines:[
      ['Antes de irme de intercambio, creía que tenía que hablar sin cometer errores.','Vor meinem Austausch glaubte ich, fehlerfrei sprechen zu müssen.'],
      ['Por miedo a equivocarme, apenas participaba en las conversaciones.','Aus Angst vor Fehlern beteiligte ich mich kaum an Gesprächen.'],
      ['Un día quise pedir una cuchara y pedí una almohada.','Eines Tages wollte ich um einen Löffel bitten und bat um ein Kissen.'],
      ['Mi compañero de piso me preguntó si pensaba dormir en la cocina.','Mein Mitbewohner fragte mich, ob ich in der Küche schlafen wollte.'],
      ['Nos reímos tanto que nunca más confundí esas palabras.','Wir lachten so sehr, dass ich diese Wörter nie wieder verwechselte.'],
      ['Desde entonces intento explicar lo que quiero, aunque me falte vocabulario.','Seitdem versuche ich zu erklären, was ich möchte, auch wenn mir Wörter fehlen.'],
      ['Si no conozco una palabra, describo para qué sirve el objeto.','Wenn ich ein Wort nicht kenne, beschreibe ich, wozu der Gegenstand dient.'],
      ['Lo importante es que la otra persona me entienda.','Wichtig ist, dass die andere Person mich versteht.'],
      ['Ojalá alguien me lo hubiera dicho antes.','Hätte mir das doch jemand früher gesagt.']
    ]
  }
];
