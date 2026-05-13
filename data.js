const CATEGORY = {
  court: "Bírósági ügyvitel / polgári eljárás",
  land: "Ingatlan-nyilvántartás",
  prosecution: "Ügyészség",
  admin: "Közigazgatás",
  criminal: "Büntetőjog",
  constitutional: "Alkotmányjog / államszervezet",
  civil: "Polgári jog"
};

const sourceTopics = [
  {
    number: 1,
    title: "A keresetlevél postai érkezése, postabontás, érkeztetés és szignálás a bíróságon",
    category: CATEGORY.court,
    intro: "A bíróságra postán érkező keresetlevél ügyviteli útja azért fontos, mert az irat sorsa már a postabontáskor joghatásokhoz kapcsolódhat. A pontos érkeztetés, lajstromozás és szignálás biztosítja, hogy az ügy nyomon követhetően, határidőben és az illetékes bíróhoz vagy tanácshoz kerüljön.",
    terms: [
      ["Kezdőirat", "Az az első beadvány, amely új bírósági ügyet indít, például a keresetlevél."],
      ["Érkeztetés", "Az irat beérkezési idejének és alapadatainak rögzítése az ügyviteli rendszerben vagy érkeztető bélyegzővel."],
      ["Lajstromozás", "Az ügy nyilvántartásba vétele ügyszám és ügycsoport szerint."],
      ["Szignálás", "Az ügy kiosztása az eljáró bíróra, tanácsra vagy szervezeti egységre az ügyelosztási rend alapján."]
    ],
    details: [
      "Postai érkezéskor a küldeményt a kijelölt igazságügyi alkalmazott veszi át, ellenőrzi a borítékot, a címzést és szükség esetén a tértivevényt. A postabontás során meg kell őrizni azokat az adatokat, amelyek a határidő megtartásának igazolásához szükségesek lehetnek, ezért a borítékot gyakran az irathoz kell csatolni.",
      "Az érkeztetés után a kezelőiroda megállapítja, hogy kezdőiratról vagy már meglévő ügyhöz tartozó utóiratról van-e szó. A kezdőiratból új ügy keletkezik, ezért lajstromozni kell, ügyszámot kap, majd a bíróság elnöke vagy az általa kijelölt vezető a szignálási rend szerint kijelöli az eljárót."
    ],
    rules: [
      "A beérkezés időpontját pontosan kell rögzíteni, mert határidők számítása kapcsolódhat hozzá.",
      "A borítékot meg kell őrizni, ha a postára adás vagy kézbesítés időpontja jelentős.",
      "A szignálásnak az előre rögzített ügyelosztási rendhez kell igazodnia.",
      "Az ügyviteli lépéseknek utólag is ellenőrizhetőnek kell lenniük."
    ],
    examples: ["Ha a keresetlevél az elévülési határidő utolsó napján érkezik, az érkeztetés időpontja döntő jelentőségű lehet."],
    summary: "Vizsgán ki kell emelni, hogy a postabontás, érkeztetés, lajstromozás és szignálás nem puszta adminisztráció, hanem az ügy törvényes, átlátható és határidőben történő intézésének alapja."
  },
  {
    number: 2,
    title: "A bírósági szervezet felépítése",
    category: CATEGORY.court,
    intro: "A bírósági szervezet felépítése azt mutatja meg, milyen bírósági szinteken történik az ítélkezés Magyarországon. A szervezet nem utasítási hierarchia a bírák döntései felett, hanem hatásköri, illetékességi és jogorvoslati rend.",
    terms: [
      ["Járásbíróság", "A legtöbb ügyben első fokon eljáró helyi szintű bíróság."],
      ["Törvényszék", "Első fokon kiemeltebb ügyekben, másodfokon pedig járásbírósági ügyekben járhat el."],
      ["Ítélőtábla", "Fellebbviteli bírósági szint, jellemzően törvényszéki elsőfokú ügyek másodfoka."],
      ["Kúria", "A legfőbb bírói fórum, amely jogegységi és felülvizsgálati feladatokat is ellát."]
    ],
    details: [
      "A bírósági rendszer alapvető szintjei a járásbíróságok, a törvényszékek, az ítélőtáblák és a Kúria. A járásbíróságokhoz tartozik a tömegesen előforduló elsőfokú ügyek jelentős része. A törvényszékek részben elsőfokú, részben másodfokú bíróságok.",
      "Az ítélőtáblák fellebbviteli szerepet töltenek be, a Kúria pedig a jogegység biztosításának kiemelt szerve. Fontos, hogy a magasabb szintű bíróság jogorvoslati szerepet tölthet be, de a bíró ítélkező tevékenységében független."
    ],
    rules: [
      "A bírák ítélkezésük során függetlenek, csak a jogszabályoknak vannak alárendelve.",
      "Az elsőfokú és másodfokú hatáskört jogszabály határozza meg.",
      "A Kúria különösen a jogegység biztosításában játszik szerepet.",
      "Az igazgatási feladatokat a bírósági vezetők és az Országos Bírósági Hivatal rendszere segíti."
    ],
    examples: ["Egy kisebb polgári per tipikusan járásbíróságon indulhat, míg egy nagyobb pertárgyértékű vagy kiemelt ügy törvényszéki elsőfokra tartozhat."],
    summary: "A felelet lényege: a bírósági szervezet többszintű, de a bírói döntés független; a szintek közti kapcsolatot főként a hatáskör, illetékesség és jogorvoslat teremti meg."
  },
  {
    number: 3,
    title: "Kiadmányozás, kézbesítés, iratok szerelése, csatolása, egyesítése és soron kívüli elintézés",
    category: CATEGORY.court,
    intro: "A bírósági iratok ügyviteli kezelése során a kiadmányozás, kézbesítés és iratkapcsolás szabályai biztosítják, hogy a döntések hitelesen, bizonyíthatóan és rendezett iratanyagban jussanak el az érintettekhez.",
    terms: [
      ["Kiadmányozás", "Az irat hivatalos, aláírt vagy hitelesített példányának kibocsátása."],
      ["Kézbesítés", "Az irat szabályszerű eljuttatása a címzetthez."],
      ["Szerelés", "Az ugyanazon ügyhöz tartozó iratok időrendi vagy ügyviteli összerendezése."],
      ["Egyesítés", "Külön ügyek együttes kezelése vagy elbírálása, ha annak feltételei fennállnak."]
    ],
    details: [
      "A kiadmányozás rendje meghatározza, ki jogosult a bírósági irat hivatalos kiadására. A kiadmány akkor alkalmas joghatás kiváltására, ha megfelel az alaki és hitelesítési követelményeknek. A kézbesítés a fél joggyakorlása szempontjából is alapvető, mert határidők indulhatnak tőle.",
      "Az iratok szerelése az ugyanazon ügy iratainak rendezését jelenti. A csatolás jellemzően azt fejezi ki, hogy egy másik iratot vagy ügyiratot egy ügyhöz átmenetileg vagy tájékozódás céljából kapcsolnak. Az egyesítés ennél erősebb, mert több ügy közös eljárásban folytatását eredményezheti."
    ],
    rules: [
      "Csak arra jogosult személy kiadmányozhat hivatalos bírósági iratot.",
      "A kézbesítés módját és eredményét nyilvántarthatóan rögzíteni kell.",
      "Soron kívüliség alapulhat jogszabályon, vezetői intézkedésen vagy az ügy jellegén.",
      "Az iratok összekapcsolása nem okozhatja az ügy áttekinthetetlenné válását."
    ],
    examples: ["Gyermekelhelyezéssel, személyi szabadsággal vagy külön jogszabályban sürgősnek minősített üggyel kapcsolatban soron kívüli intézés merülhet fel."],
    summary: "Vizsgán világosan el kell különíteni a kiadmányozást, a kézbesítést, a szerelést, csatolást és egyesítést: ezek mind az iratkezelés részei, de eltérő jogi és ügyviteli célt szolgálnak."
  },
  {
    number: 4,
    title: "Az általános meghatalmazások jegyzéke és a meghatalmazás formai követelményei",
    category: CATEGORY.court,
    intro: "A meghatalmazás a képviselet igazolásának legfontosabb okirata. A bírósági eljárásban különösen fontos, hogy a képviselő jogosultsága ellenőrizhető legyen, mert a képviselő eljárási cselekményei a képviselt félre hatnak ki.",
    terms: [
      ["Meghatalmazás", "Olyan nyilatkozat, amelyben a fél más személyt jogosít fel képviseletére."],
      ["Általános meghatalmazás", "Nem egyetlen konkrét ügyre, hanem ügyek szélesebb körére adott képviseleti jogosultság."],
      ["Jegyzék", "Az általános meghatalmazások nyilvántartására szolgáló bírósági nyilvántartás."],
      ["Képviseleti jog", "Az a jogosultság, amely alapján valaki más nevében joghatás kiváltására alkalmas nyilatkozatot tehet."]
    ],
    details: [
      "Az általános meghatalmazások jegyzéke azt szolgálja, hogy a bíróság gyorsan ellenőrizhesse: a képviselő rendelkezik-e olyan meghatalmazással, amely az adott ügyben is eljárásra jogosítja. Ez ügyviteli szempontból gyorsítja az ügyintézést és csökkenti az ismételt okiratcsatolás szükségességét.",
      "A meghatalmazásnak egyértelműen tartalmaznia kell a meghatalmazó és a meghatalmazott adatait, a képviselet terjedelmét, az aláírásokat és szükség esetén a tanúk vagy ellenjegyzés formai elemeit. Ha a meghatalmazás hiányos, a bíróság hiánypótlást rendelhet el."
    ],
    rules: [
      "A képviseleti jogot az eljárásban igazolni kell.",
      "A meghatalmazás terjedelmének egyértelműnek kell lennie.",
      "Az általános meghatalmazás nem pótolja azokat a külön nyilatkozatokat, amelyeket jogszabály kifejezetten megkövetelhet.",
      "Hiányos meghatalmazás esetén az eljárási cselekmény hatályossága kérdésessé válhat."
    ],
    examples: ["Egy ügyvéd általános meghatalmazása több perben is igazolhatja a képviseletet, ha a meghatalmazás terjedelme ezt lefedi."],
    summary: "A tétel központi mondata: a meghatalmazás a képviseleti jog bizonyítéka, az általános meghatalmazások jegyzéke pedig ennek bírósági ellenőrizhetőségét könnyíti meg."
  },
  {
    number: 5,
    title: "Iratbetekintés, másolatkészítés, felvilágosítás és tárgyalási jegyzék",
    category: CATEGORY.court,
    intro: "Az iratbetekintés és a felvilágosítás szabályai az eljárás átláthatóságát szolgálják, ugyanakkor védeniük kell a személyes adatokat, a minősített adatokat és az eljárás rendjét is.",
    terms: [
      ["Iratbetekintés", "Az ügy iratainak megtekintése arra jogosult személy által."],
      ["Másolat", "Az iratról készített papír alapú vagy elektronikus példány."],
      ["Felvilágosítás", "Az ügy állásáról vagy ügyviteli adatairól adható tájékoztatás."],
      ["Tárgyalási jegyzék", "A kitűzött tárgyalások és ülések nyilvántartása meghatározott adatokkal."]
    ],
    details: [
      "Iratbetekintésre elsősorban a felek, képviselőik és más jogosultak tarthatnak igényt. A jogosultságot ellenőrizni kell, mert nem minden irat nyilvános, és egyes adatok megismerése korlátozható. A másolatkészítés az iratbetekintéshez kapcsolódó jogosultság, de díjfizetési vagy adatvédelmi korlátai lehetnek.",
      "A tárgyalási jegyzék ügyviteli eszköz: tartalmazza a tárgyalás idejét, helyét, az ügy azonosító adatait és az eljáró tanácsra vagy bíróra vonatkozó információkat. Segíti a bíróság munkaszervezését és az ügyfelek tájékozódását."
    ],
    rules: [
      "Iratbetekintés előtt vizsgálni kell a jogosultságot.",
      "A felvilágosítás nem sértheti az eljárási titkot vagy személyes adatot.",
      "A másolat kiadását nyilvántartható módon kell kezelni.",
      "A tárgyalási jegyzéknek pontos és naprakész adatokat kell tartalmaznia."
    ],
    examples: ["A peres fél képviselője betekinthet az iratokba, de egy harmadik személy csak akkor, ha jogszabály vagy igazolt jogi érdek alapján jogosult."],
    summary: "Az iratbetekintés, másolatkészítés és felvilágosítás egyensúlyt teremt az eljárási átláthatóság és az adatvédelem között; a tárgyalási jegyzék pedig a tárgyalások szervezett követését biztosítja."
  },
  {
    number: 6,
    title: "A bírósági határozatok jogereje, jogerő stádiumai és a befejezett ügy",
    category: CATEGORY.court,
    intro: "A jogerő a bírósági határozat véglegességéhez és kötelező erejéhez kapcsolódik. A polgári peres eljárásban azért különösen fontos, mert meghatározza, mikortól nem vitatható tovább rendes jogorvoslattal a döntés.",
    terms: [
      ["Alaki jogerő", "A határozat rendes jogorvoslattal már nem támadható."],
      ["Anyagi jogerő", "A jogerős döntés tartalma a felek között irányadó, ugyanazon igény újra nem perelhető."],
      ["Részjogerő", "A határozat valamely része külön jogerőre emelkedik."],
      ["Befejezett ügy", "Olyan ügy, amelyben a bíróság az adott szinten érdemi vagy eljárást befejező döntést hozott, és ügyviteli lezárásra kerülhet."]
    ],
    details: [
      "A jogerő azt jelenti, hogy a bírósági határozat meghatározott körben véglegessé válik. Az alaki jogerő a jogorvoslat lehetőségéhez kapcsolódik, az anyagi jogerő pedig ahhoz, hogy a döntés tartalma a felek között kötelező és kizárja ugyanannak az igénynek az ismételt érvényesítését.",
      "A jogerő stádiumai között említhető a határozat meghozatala, közlése, a jogorvoslati határidő letelte vagy a jogorvoslat elbírálása, majd a jogerő megállapítása. Befejezett ügyről ügyviteli értelemben akkor beszélünk, ha az adott eljárási szakasz lezárult, és nincs további intézkedést igénylő folyamatban lévő cselekmény."
    ],
    rules: [
      "A jogerő főszabály szerint a határozat közléséhez és a jogorvoslati határidőhöz kapcsolódik.",
      "Az alaki és anyagi jogerőt el kell különíteni.",
      "A jogerős döntés végrehajthatósága külön szabályoktól is függhet.",
      "A befejezett ügy ügyviteli lezárása nem azonos minden esetben a teljes jogvita társadalmi lezárásával."
    ],
    examples: ["Ha egyik fél sem fellebbez az ítélet ellen a határidőben, az ítélet jogerőre emelkedhet."],
    summary: "Vizsgán úgy érdemes összefoglalni: a jogerő a döntés véglegességének jogi minősége, amely kizárja a rendes további vitatást és stabilitást ad a jogviszonyoknak."
  },
  {
    number: 7,
    title: "Bírósági iratok kézbesítése, kézbesítési vélelem és annak megdöntése polgári eljárásban",
    category: CATEGORY.court,
    intro: "A kézbesítés az eljárási jogok gyakorlásának előfeltétele, mert a fél csak akkor tud határidőben nyilatkozni vagy jogorvoslatot előterjeszteni, ha a bírósági irat szabályszerűen hozzá eljutott vagy kézbesítettnek minősül.",
    terms: [
      ["Kézbesítés", "A bírósági irat szabályszerű eljuttatása a címzetthez."],
      ["Tértivevény", "A kézbesítés megtörténtét vagy eredménytelenségét igazoló postai okirat."],
      ["Kézbesítési vélelem", "Jogszabályi feltételek esetén az iratot kézbesítettnek kell tekinteni akkor is, ha a címzett ténylegesen nem vette át."],
      ["Vélelem megdöntése", "Olyan kérelem vagy bizonyítás, amely a kézbesítettnek tekintés joghatását kívánja elhárítani."]
    ],
    details: [
      "A bírósági iratok kézbesítése történhet postai úton, hivatalos kézbesítővel vagy elektronikus úton. A kézbesítés eredménye alapján indulhatnak határidők, például fellebbezési vagy hiánypótlási határidők. Ezért a kézbesítés jogszerűsége alapvető garanciális kérdés.",
      "A kézbesítési vélelem célja, hogy a címzett passzivitása ne akadályozza korlátlanul az eljárást. Ugyanakkor a vélelem megdöntésének lehetősége védi azt, aki önhibáján kívül nem tudta átvenni az iratot, vagy a kézbesítés szabálytalan volt."
    ],
    rules: [
      "A kézbesítés eredményét hitelt érdemlően igazolni kell.",
      "A vélelem beálltáról a felet rendszerint tájékoztatni kell.",
      "A vélelem megdöntése határidőhöz és igazolható okhoz kötött.",
      "Szabálytalan kézbesítés nem alapozhat meg méltánytalan joghátrányt."
    ],
    examples: ["Ha a fél kórházi kezelés miatt nem tudta átvenni az iratot, megfelelő igazolással kérheti a kézbesítési vélelem megdöntését."],
    summary: "A kézbesítési vélelem az eljárás előrehaladását szolgálja, de megdönthető, ha a címzett igazolja, hogy az átvétel elmaradása nem róható fel neki vagy a kézbesítés nem volt szabályszerű."
  },
  {
    number: 8,
    title: "A polgári eljárás alapelvei",
    category: CATEGORY.court,
    intro: "A polgári eljárás alapelvei a per egészét átható irányadó tételek. Segítenek értelmezni a részletszabályokat, és biztosítják, hogy az eljárás tisztességes, koncentrált és a felek rendelkezési jogát tiszteletben tartó legyen.",
    terms: [
      ["Rendelkezési elv", "A felek határozzák meg, milyen jogot és milyen terjedelemben érvényesítenek."],
      ["Perkoncentráció", "Az eljárási cselekményeket időben és célhoz kötötten kell előterjeszteni."],
      ["Fegyveregyenlőség", "A feleknek érdemben egyenlő lehetőséget kell kapniuk álláspontjuk előadására."],
      ["Jóhiszemű eljárás", "A felek nem élhetnek vissza eljárási jogaikkal."]
    ],
    details: [
      "A polgári perben a bíróság nem általános igazságkereső hatóságként jár el, hanem a felek által előterjesztett kérelmek és tényállítások keretei között dönt. Ez a rendelkezési elv és a kérelemhez kötöttség lényege.",
      "A modern polgári eljárás célja a hatékony és időszerű döntés. Ezért fontos a perkoncentráció, a jóhiszeműség, az együttműködés és az, hogy a felek a bizonyítékaikat ne késedelmesen, taktikai okból terjesszék elő."
    ],
    rules: [
      "A bíróság főszabály szerint a kereseti kérelem korlátai között dönt.",
      "A felek kötelesek jóhiszeműen eljárni.",
      "A bizonyítási indítványokat a megfelelő eljárási szakaszban kell előterjeszteni.",
      "A tisztességes eljárás követelménye a bíróságra és a felekre is hat."
    ],
    examples: ["Ha a felperes csak vételár megfizetését kéri, a bíróság főszabály szerint nem ítélhet meg helyette más jogcímen más szolgáltatást."],
    summary: "Vizsgán hangsúlyozható, hogy az alapelvek nem díszítő szabályok: a per kereteit, ritmusát és a felek magatartási kötelezettségeit is meghatározzák."
  },
  {
    number: 9,
    title: "Az igazolási kérelem előterjesztése és elbírálása",
    category: CATEGORY.court,
    intro: "Az igazolási kérelem arra szolgál, hogy a fél önhibáján kívüli mulasztásának hátrányos következményeit elhárítsa. Tipikus eset, amikor a fél elmulaszt egy határidőt, de igazolni tudja, hogy erre menthető oka volt.",
    terms: [
      ["Mulasztás", "Határidő vagy határnap elmulasztása."],
      ["Önhiba hiánya", "A fél a mulasztást nem saját felróható magatartása miatt követte el."],
      ["Igazolási kérelem", "A mulasztás kimentésére irányuló eljárási kérelem."],
      ["Elmulasztott cselekmény pótlása", "A félnek rendszerint az igazolási kérelemmel együtt pótolnia kell azt, amit elmulasztott."]
    ],
    details: [
      "Az igazolási kérelem rendeltetése a méltányos korrekció: ne szenvedjen végleges joghátrányt az a fél, aki önhibáján kívül nem tudott eljárási cselekményt tenni. A kérelemben elő kell adni a mulasztás okát és azt bizonyítani vagy valószínűsíteni kell.",
      "Az elbírálás során a bíróság azt vizsgálja, hogy a mulasztás ténylegesen menthető-e, a kérelmet határidőben terjesztették-e elő, és az elmulasztott cselekményt pótolták-e. Az igazolás nem használható taktikai késedelemre."
    ],
    rules: [
      "Az igazolási kérelmet határidőben kell előterjeszteni.",
      "A mulasztás okát konkrétan meg kell jelölni.",
      "Az elmulasztott eljárási cselekményt rendszerint pótolni kell.",
      "A bíróság méltányossági szempontokat is értékel, de csak a jogszabályi keretek között."
    ],
    examples: ["Ha a fél igazolt kórházi tartózkodás miatt nem tudott fellebbezni, igazolási kérelmet terjeszthet elő a fellebbezéssel együtt."],
    summary: "Az igazolási kérelem nem általános határidő-hosszabbítás, hanem kivételes eszköz az önhibán kívüli mulasztás orvoslására."
  },
  {
    number: 10,
    title: "Költségkedvezmények a polgári eljárásban",
    category: CATEGORY.court,
    intro: "A polgári eljárás költségei akadályozhatják a jogérvényesítést. A költségkedvezmények célja, hogy a rászoruló vagy jogszabályban meghatározott helyzetben lévő fél ne pusztán anyagi okból maradjon bírósági védelem nélkül.",
    terms: [
      ["Költségmentesség", "A fél meghatározott költségek viselése alól mentesülhet."],
      ["Illetékfeljegyzési jog", "Az illetéket nem előre kell megfizetni, hanem annak viseléséről később döntenek."],
      ["Tárgyi kedvezmény", "Az ügy tárgya alapján járó kedvezmény."],
      ["Személyes kedvezmény", "A fél vagyoni, jövedelmi helyzete alapján engedélyezett kedvezmény."]
    ],
    details: [
      "A költségkedvezmények lehetnek személyesek vagy tárgyiak. Személyes kedvezmény esetén a fél helyzetét kell vizsgálni, tárgyi kedvezménynél pedig az ügy típusa alapozza meg a kedvezményt. A kedvezmény nem feltétlenül jelenti azt, hogy végleg senki nem viseli a költségeket.",
      "A bíróság a kérelem és az igazolások alapján dönt. Vizsgán fontos kiemelni, hogy a költségkedvezmény a bírósághoz fordulás jogának gyakorlati érvényesülését segíti, ugyanakkor a visszaélésszerű igénybevételt a szabályok szűrik."
    ],
    rules: [
      "A személyes költségkedvezményt rendszerint kérelemre és igazolások alapján lehet engedélyezni.",
      "A tárgyi kedvezmény az ügy természetéhez kötődik.",
      "A kedvezmény terjedelmét pontosan meg kell állapítani.",
      "A pernyertesség és pervesztesség a költségek végső viselésére hatással lehet."
    ],
    examples: ["Egy alacsony jövedelmű fél kérheti, hogy ne kelljen előre megfizetnie a perrel járó meghatározott költségeket."],
    summary: "A költségkedvezmények a joghoz jutást segítik: a cél nem a költségek eltüntetése, hanem az, hogy a rászorultság ne zárja el a felet a bíróságtól."
  },
  {
    number: 11,
    title: "Kisiratár, irattár, kezdőirat, utóirat és az iratok bíróságon belüli mozgása",
    category: CATEGORY.court,
    intro: "Az irattári és iratmozgási szabályok a bírósági ügyvitel rendjét biztosítják. A bíróság csak akkor tud határidőben és ellenőrizhetően működni, ha mindig megállapítható, hol van az irat, ki használja és milyen intézkedés történt vele.",
    terms: [
      ["Kisiratár", "Más néven részirattár; a folyamatban lévő vagy gyakran mozgatott iratok átmeneti tárolására szolgál."],
      ["Irattár", "Az ügyek lezárt vagy hosszabb ideig őrzendő iratainak rendezett tárolási helye."],
      ["Kezdőirat", "Új ügyet indító első irat."],
      ["Utóirat", "Már meglévő ügyhöz utóbb érkező vagy keletkező irat."]
    ],
    details: [
      "A kisiratár a napi ügyintézéshez közeli iratkezelést szolgálja, míg az irattár tartósabb, rendezett őrzési funkciót lát el. Az irattár kialakításánál figyelni kell a biztonságra, tűzvédelemre, hozzáférési rendre és a visszakereshetőségre.",
      "Az iratok bíróságon belüli mozgását nyilvántartani kell: például kezelőirodától bíróhoz, bírótól leíróhoz, majd vissza a kezelőirodára. A kezdőirat és utóirat megkülönböztetése azért fontos, mert az egyik új ügyet indít, a másik egy már létező ügy iratanyagába kerül."
    ],
    rules: [
      "Az irat helyének mindig megállapíthatónak kell lennie.",
      "Az irattárnak védenie kell az iratokat sérüléstől és illetéktelen hozzáféréstől.",
      "A kezdőiratot lajstromozni kell, az utóiratot a meglévő ügyhöz kell kapcsolni.",
      "Az iratmozgást átadás-átvételi vagy elektronikus nyomon követési rendben kell kezelni."
    ],
    examples: ["Ha egy beadvány egy már folyamatban lévő per ügyszámára hivatkozik, azt utóiratként kell az adott ügyhöz kezelni."],
    summary: "A feleletben azt kell kiemelni, hogy az iratkezelés nem háttérmunka csupán: az eljárás folyamatosságának, ellenőrizhetőségének és adatbiztonságának feltétele."
  },
  {
    number: 12,
    title: "A tulajdoni lap részei és az ingatlan-nyilvántartásba bejegyezhető jogok",
    category: CATEGORY.land,
    intro: "A tulajdoni lap az ingatlan jogi helyzetének alapvető dokumentuma. Részei elkülönítik az ingatlan adatait, a tulajdonosi adatokat, valamint az ingatlant terhelő jogokat és jogilag jelentős tényeket.",
    terms: [
      ["Tulajdoni lap I. rész", "Az ingatlan leíró adatait tartalmazza, például helyrajzi számot, területet, címet."],
      ["Tulajdoni lap II. rész", "A tulajdonosokra, tulajdoni hányadra és szerzés jogcímére vonatkozó adatokat tartalmazza."],
      ["Tulajdoni lap III. rész", "Terheket, korlátozásokat és egyéb jogokat, tényeket tartalmazhat."],
      ["Bejegyezhető jog", "Olyan jog, amelyet jogszabály alapján az ingatlan-nyilvántartásba fel lehet jegyezni vagy be lehet jegyezni."]
    ],
    details: [
      "A tulajdoni lap I. része az ingatlan azonosítására szolgál: település, fekvés, helyrajzi szám, terület, művelési ág vagy kivett megnevezés. A II. rész a tulajdonosi jogosultságokat mutatja meg, ezért adásvételnél vagy öröklésnél különösen fontos.",
      "A III. részben jelenhetnek meg például haszonélvezet, telki szolgalom, jelzálogjog, végrehajtási jog vagy elidegenítési és terhelési tilalom. Ezek az ingatlan forgalmi értékét és használhatóságát is lényegesen befolyásolhatják."
    ],
    rules: [
      "Minden önálló ingatlanhoz külön tulajdoni lap tartozik.",
      "A tulajdoni lap részei eltérő típusú adatokat tartalmaznak.",
      "Jogot bejegyezni főszabály szerint okirat és kérelem alapján lehet.",
      "A nyilvántartott jogok harmadik személyekkel szemben is jelentősek lehetnek."
    ],
    examples: ["Lakásvásárlás előtt a III. részből derülhet ki, hogy van-e jelzálogjog vagy haszonélvezeti jog az ingatlanon."],
    summary: "Vizsgán a három részt sorrendben kell bemutatni: I. rész ingatlanadatok, II. rész tulajdonosok, III. rész terhek és egyéb jogok."
  },
  {
    number: 13,
    title: "Az ingatlan-nyilvántartási alapelvek",
    category: CATEGORY.land,
    intro: "Az ingatlan-nyilvántartási alapelvek garantálják, hogy az ingatlanok jogi helyzete nyilvános, hiteles és rendezett legyen. Ezek nélkül az ingatlanforgalom biztonsága sérülne.",
    terms: [
      ["Nyilvánosság elve", "A nyilvántartás meghatározott keretek között bárki számára megismerhető."],
      ["Közhitelesség elve", "A nyilvántartás tartalmában jóhiszeműen bízó személy védelemben részesülhet."],
      ["Kérelemhez kötöttség", "Az ingatlanügyi hatóság főszabály szerint kérelem alapján jár el."],
      ["Rangsor elve", "A bejegyzések sorrendjét a kérelmek érkezési ideje határozza meg."]
    ],
    details: [
      "A nyilvánosság biztosítja, hogy az ingatlan jogi helyzete megismerhető legyen. A közhitelesség az ingatlanforgalom biztonságát szolgálja: aki jóhiszeműen bízik a nyilvántartásban, jogi védelemre számíthat.",
      "A kérelemhez kötöttség azt jelenti, hogy a hatóság általában nem hivatalból változtatja meg a bejegyzéseket. A rangsor elve pedig azért fontos, mert több egymással versengő kérelem esetén a korábbi ranghely előnyt jelenthet."
    ],
    rules: [
      "A bejegyzés alapjául szolgáló okiratnak meg kell felelnie az alaki és tartalmi követelményeknek.",
      "A kérelmek rangsorát az érkezés időpontja határozza meg.",
      "A nyilvánosság nem jelenti az adatok korlátlan felhasználhatóságát.",
      "A közhitelesség a jóhiszemű és ellenérték fejében szerző személy védelmében különösen fontos."
    ],
    examples: ["Ha két vevő ugyanarra az ingatlanra kér bejegyzést, a rangsor szempontjából döntő lehet, melyik kérelem érkezett korábban."],
    summary: "A tétel lényege: az alapelvek a nyilvántartásba vetett bizalmat, a jogbiztonságot és az ingatlanforgalom kiszámíthatóságát védik."
  },
  {
    number: 14,
    title: "Tulajdoni lap másolat kérése, teljes és szemle tulajdoni lap különbsége",
    category: CATEGORY.land,
    intro: "A tulajdoni lap másolata az ingatlan aktuális vagy teljes jogi előéletének megismerésére szolgál. A szemle és a teljes másolat közötti különbség vizsgán gyakori kérdés, mert eltérő információmennyiséget adnak.",
    terms: [
      ["Szemle tulajdoni lap", "Az aktuálisan fennálló bejegyzéseket mutatja."],
      ["Teljes tulajdoni lap", "A fennálló és törölt bejegyzéseket is tartalmazhatja."],
      ["Hiteles másolat", "Joghatás kiváltására alkalmas, hitelesített tulajdoni lap másolat."],
      ["Elektronikus lekérdezés", "Online rendszeren keresztül történő tulajdoni lap megismerés."]
    ],
    details: [
      "Tulajdoni lap másolat kérhető földhivatali ügyintézés keretében és elektronikus szolgáltatáson keresztül is. A kérelemhez az ingatlan azonosítására alkalmas adat, különösen helyrajzi szám vagy cím szükséges.",
      "A szemle másolat főként az aktuális állapot ellenőrzésére alkalmas. A teljes másolat akkor hasznos, ha az ingatlan előzményei, korábbi tulajdonosai, törölt terhei vagy régebbi jogi tények is jelentősek lehetnek."
    ],
    rules: [
      "A lekérdezéshez az ingatlant azonosítani kell.",
      "A hiteles és nem hiteles másolat joghatása eltérhet.",
      "A szemle nem mutatja ugyanazt a történeti mélységet, mint a teljes másolat.",
      "A tulajdoni lap adatait célhoz kötötten és jogszerűen kell felhasználni."
    ],
    examples: ["Banki hitelhez gyakran aktuális, hiteles tulajdoni lapra van szükség, míg jogvita esetén a teljes tulajdoni lap lehet fontosabb."],
    summary: "Röviden: a szemle az aktuális állapotot, a teljes tulajdoni lap az ingatlan nyilvántartási előtörténetét is bemutatja."
  },
  {
    number: 15,
    title: "Hiányos beadvány az ingatlanügyi hatóságnál és az eljáró hatóság megnevezése",
    category: CATEGORY.land,
    intro: "Az ingatlan-nyilvántartási eljárás okirati és formai szempontból kötött. Ha a beadvány hiányos, az ingatlanügyi hatóságnak olyan intézkedést kell tennie, amely vagy pótolhatóvá teszi a hiányt, vagy a kérelem elutasításához vezet.",
    terms: [
      ["Ingatlanügyi hatóság", "Az ingatlan fekvése szerint illetékes földhivatali feladatokat ellátó hatóság."],
      ["Hiánypótlás", "A pótolható hiányok kijavítására vagy kiegészítésére adott felhívás."],
      ["Függőben tartás", "Az ügy elbírálásának átmeneti késleltetése meghatározott feltételek mellett."],
      ["Elutasítás", "A kérelem érdemi vagy formai okból történő megtagadása."]
    ],
    details: [
      "Az ingatlanügyi hatóság a beadvány vizsgálatakor ellenőrzi a kérelmet, az okiratokat, az aláírásokat, jogosultságokat és szükséges mellékleteket. Ha a hiány pótolható, hiánypótlási felhívásnak lehet helye.",
      "Ha a hiány nem pótolható, vagy a fél a hiánypótlást nem teljesíti, a hatóság a kérelmet elutasíthatja. Az eljáró hatóság megnevezése gyakorlati szinten a fővárosi vagy vármegyei kormányhivatal földhivatali feladatokat ellátó szervezeti egységéhez kapcsolódik."
    ],
    rules: [
      "A bejegyzéshez megfelelő okirat és kérelem szükséges.",
      "Pótolható hiány esetén hiánypótlás rendelhető el.",
      "A hatóság a rangsort az érkezéshez kötötten kezeli.",
      "Nem pótolható hiány esetén elutasításnak lehet helye."
    ],
    examples: ["Ha az adásvételi szerződésből hiányzik a bejegyzési engedély, a hatóság hiánypótlást írhat elő, ha a hiány pótolható."],
    summary: "Vizsgán fontos: hiányos beadványnál nem automatikus az elutasítás; először azt kell vizsgálni, pótolható-e a hiány és milyen intézkedést enged a jogszabály."
  },
  {
    number: 16,
    title: "Az ügyészi szervezet felépítése",
    category: CATEGORY.prosecution,
    intro: "Az ügyészség az igazságszolgáltatás közreműködője és a közvádlói funkció legfontosabb szerve. Szervezeti felépítése hierarchikus, élén a legfőbb ügyész áll.",
    terms: [
      ["Legfőbb Ügyészség", "Az ügyészi szervezet központi, irányító szintje."],
      ["Fellebbviteli főügyészség", "A fellebbviteli bírósági szinthez kapcsolódó ügyészi szervezeti szint."],
      ["Főügyészség", "Vármegyei vagy fővárosi szinten működő ügyészi szerv."],
      ["Járási ügyészség", "A helyi szintű ügyészi feladatokat ellátó szervezet."]
    ],
    details: [
      "Az ügyészi szervezet felépítése központosított és hierarchikus. A Legfőbb Ügyészség irányító szerepet tölt be, alatta fellebbviteli főügyészségek, főügyészségek és járási szintű ügyészségek működnek.",
      "Az ügyészség leglátványosabb feladata a büntetőeljárásban a vád képviselete, de feladatai ennél szélesebbek: törvényességi, gyermek- és ifjúságvédelmi, közérdekvédelmi és büntetés-végrehajtási törvényességi feladatok is kapcsolódhatnak hozzá."
    ],
    rules: [
      "Az ügyészi szervezetet a legfőbb ügyész vezeti és irányítja.",
      "A hierarchikus rend szakmai irányítást és egységes jogalkalmazást szolgál.",
      "Az ügyész a büntetőeljárásban közvádlóként jár el.",
      "Az ügyészség törvényben meghatározott közérdekvédelmi feladatokat is elláthat."
    ],
    examples: ["Egy járási ügyészség képviselheti a vádat elsőfokú büntetőügyben, míg fellebbezés esetén magasabb ügyészi szint is bekapcsolódhat."],
    summary: "A tétel vizsgalényege: az ügyészség hierarchikus szervezet, amelynek központja a Legfőbb Ügyészség, feladatai pedig túlmutatnak a vádképviseleten."
  },
  {
    number: 17,
    title: "Ügyészségi segédkönyvek, priorálás és biometrikus nyilvántartás",
    category: CATEGORY.prosecution,
    intro: "Az ügyészségi ügyvitelben a segédkönyvek és nyilvántartások az ügyek követését, ellenőrzését és visszakeresését segítik. A priorálás és a biometrikus nyilvántartások a büntetőeljárási információk pontos azonosításához kapcsolódnak.",
    terms: [
      ["Segédkönyv", "Az ügyviteli nyilvántartást kiegészítő, keresést és ellenőrzést segítő nyilvántartás."],
      ["Priorálás", "Annak ellenőrzése, hogy egy személyre vonatkozóan van-e korábbi büntetőjogi vagy nyilvántartási adat."],
      ["Biometrikus adat", "Személy egyedi testi jellemzőjén alapuló azonosítási adat."],
      ["Daktiloszkópiai nyilvántartás", "Ujjnyomatok alapján történő azonosítást segítő nyilvántartás."]
    ],
    details: [
      "Segédkönyv lehet például mutatókönyv, határidő-nyilvántartás, kézbesítési vagy iratmozgási nyilvántartás. Ezek célja, hogy az ügyészségi iratok és intézkedések ne vesszenek el, a határidők figyelhetők legyenek.",
      "A priorálás a személy előéletének, korábbi eljárásainak vagy releváns nyilvántartási adatainak ellenőrzését jelenti. A biometrikus nyilvántartás részei lehetnek például ujjnyomat-, DNS- és arcképmás-adatok, amelyek a személyazonosítást és bűnügyi munkát segítik."
    ],
    rules: [
      "A segédkönyv nem helyettesíti az alapnyilvántartást, hanem kiegészíti azt.",
      "A priorálás csak jogszerű célból és jogosultság alapján végezhető.",
      "Biometrikus adat kezelése szigorú adatvédelmi és büntetőeljárási szabályokhoz kötött.",
      "A nyilvántartások pontossága az ügyészi döntések megalapozását segíti."
    ],
    examples: ["Vádemelés előtt releváns lehet, hogy a terhelt büntetett előéletű-e vagy folyamatban van-e vele szemben más eljárás."],
    summary: "A segédkönyvek ügyviteli rendet, a priorálás és biometrikus nyilvántartások pedig személyazonosítási és büntetőeljárási információs hátteret adnak."
  },
  {
    number: 18,
    title: "Az ügyelosztás rendje az ügyészségen és a gyűjtőszekrény",
    category: CATEGORY.prosecution,
    intro: "Az ügyelosztás az ügyészségi munka szervezésének alapja. Célja, hogy az ügyek szakmai, terhelési és szervezeti szempontból átláthatóan kerüljenek az eljáró ügyészhez vagy szervezeti egységhez.",
    terms: [
      ["Ügyelosztás", "Az ügyek kijelölése az eljáró ügyészre vagy csoporthoz."],
      ["Ügyelosztási rend", "Az ügyek kiosztásának előre meghatározott szempont- és szabályrendszere."],
      ["Gyűjtőszekrény", "Az iratok átmeneti gyűjtésére, továbbítására vagy átvételére szolgáló ügyviteli eszköz."],
      ["Határidő-figyelés", "Az ügyintézési és eljárási határidők nyomon követése."]
    ],
    details: [
      "Az ügyelosztásnál figyelembe vehető az ügy tárgya, súlya, szakmai specializáció, az ügyészek leterheltsége és az összefüggő ügyek kezelése. Az átlátható ügyelosztási rend a pártatlanság és ellenőrizhetőség garanciája.",
      "A gyűjtőszekrény ügyviteli szerepe az, hogy az érkező vagy továbbítandó iratok rendezett, kijelölt helyen várják az átvételt. Ez különösen nagyobb szervezetben segíti az iratmozgás követését."
    ],
    rules: [
      "Az ügyelosztásnak ellenőrizhető és szakmailag indokolható szempontokon kell alapulnia.",
      "Az összefüggő ügyeket célszerű összehangoltan kezelni.",
      "A gyűjtőszekrény használata nem szakíthatja meg az iratmozgás nyomon követhetőségét.",
      "Határidős ügyeket kiemelten kell kezelni."
    ],
    examples: ["Egy gazdasági bűncselekményekre szakosodott ügyészhez kerülhetnek az összetettebb gazdasági ügyek."],
    summary: "Az ügyelosztás a munkaszervezés és pártatlanság eszköze, a gyűjtőszekrény pedig az iratmozgás gyakorlati rendjét segíti."
  },
  {
    number: 19,
    title: "A közigazgatás fogalma és főbb jellegzetességei",
    category: CATEGORY.admin,
    intro: "A közigazgatás az állami végrehajtó tevékenység egyik legfontosabb területe. Feladata a jogszabályok végrehajtása, közszolgáltatások szervezése és hatósági döntések meghozatala.",
    terms: [
      ["Közigazgatás", "Az állam és önkormányzatok jogszabály-végrehajtó, szervező és hatósági tevékenysége."],
      ["Hatósági jogkör", "Egyedi ügyben közhatalmi döntés meghozatalának jogosultsága."],
      ["Közszolgáltatás", "A lakosság szükségleteit szolgáló szervezett állami vagy önkormányzati feladatellátás."],
      ["Közhatalom", "Az állam jogilag szabályozott, kötelező döntések meghozatalára irányuló hatalma."]
    ],
    details: [
      "A közigazgatás sajátossága, hogy egyszerre jogalkalmazó, szervező és szolgáltató tevékenység. Hatóságként engedélyez, tilt, kötelez vagy nyilvántart, szervezőként pedig közfeladatokat lát el.",
      "Fő jellegzetességei közé tartozik a joghoz kötöttség, hierarchikus szervezet, szakigazgatási tagoltság, ügyfélkapcsolat és a közérdek érvényesítése. A közigazgatás mindennapi élethelyzetekben jelenik meg: okmányügyek, építésügy, adózás, szociális ügyek."
    ],
    rules: [
      "A közigazgatási szervek csak jogszabályi felhatalmazás alapján járhatnak el.",
      "A hatósági döntés kötelező erővel bírhat.",
      "Az ügyfelet eljárási jogok illetik meg.",
      "A közigazgatásnak szakszerűen, törvényesen és hatékonyan kell működnie."
    ],
    examples: ["Építési engedély, lakcímnyilvántartás vagy adóhatósági ellenőrzés mind közigazgatási tevékenységhez kapcsolódik."],
    summary: "Vizsgán a közigazgatást úgy érdemes bemutatni, mint joghoz kötött, közérdekű, szervező és hatósági tevékenységet."
  },
  {
    number: 20,
    title: "A magyar közigazgatási szervezetrendszer és szintjei",
    category: CATEGORY.admin,
    intro: "A magyar közigazgatás több szinten működik: központi, területi és helyi szervek együtt látják el a közfeladatokat. A rendszer megértéséhez el kell különíteni az államigazgatást és az önkormányzati igazgatást.",
    terms: [
      ["Központi igazgatás", "Országos hatáskörű szervek, például minisztériumok és központi hivatalok rendszere."],
      ["Területi igazgatás", "Vármegyei vagy regionális szinten működő államigazgatási szervek."],
      ["Helyi igazgatás", "Települési szinten működő szervek és önkormányzati hivatalok."],
      ["Önkormányzat", "Helyi közügyek intézésére és helyi közhatalom gyakorlására jogosult szervezet."]
    ],
    details: [
      "A központi szint határozza meg az ágazati irányokat és jogi kereteket. A minisztériumok szakpolitikai és irányítási feladatokat látnak el, míg országos szervek speciális hatósági vagy szakmai feladatokat teljesítenek.",
      "A területi szint legfontosabb szereplői a fővárosi és vármegyei kormányhivatalok, amelyek sokféle hatósági feladatot integrálnak. A helyi önkormányzatok a helyi közügyekben önállóan döntenek, de működésük jogszabályi keretekhez kötött."
    ],
    rules: [
      "Az államigazgatási szervek hierarchikus irányítás alatt állhatnak.",
      "Az önkormányzatok helyi közügyekben önállósággal rendelkeznek.",
      "A hatáskört és illetékességet jogszabály állapítja meg.",
      "A központi, területi és helyi szintek egymást kiegészítve működnek."
    ],
    examples: ["Egy okmányügy intézése területi kormányhivatali szervezethez, míg helyi rendeletalkotás önkormányzathoz kapcsolódik."],
    summary: "A magyar közigazgatás szervezetrendszere központi, területi és helyi szintekből áll, és egyszerre tartalmaz államigazgatási és önkormányzati elemeket."
  },
  {
    number: 21,
    title: "A magyar közigazgatás személyi állománya",
    category: CATEGORY.admin,
    intro: "A közigazgatás működését nemcsak szervezetek, hanem az ott dolgozó személyi állomány biztosítja. A tisztviselői jogállás, szakmai követelmények és felelősségi szabályok a közigazgatás minőségét alapvetően meghatározzák.",
    terms: [
      ["Kormánytisztviselő", "Államigazgatási szervnél foglalkoztatott közigazgatási szakember."],
      ["Köztisztviselő", "Önkormányzati igazgatásban dolgozó tisztviselői állomány tagja."],
      ["Hivatásetika", "A közszolgálati magatartás szakmai és erkölcsi követelményeinek rendszere."],
      ["Összeférhetetlenség", "Olyan helyzet, amely akadályozza a pártatlan és szabályszerű feladatellátást."]
    ],
    details: [
      "A közigazgatás személyi állománya különböző jogállású dolgozókból állhat: kormánytisztviselőkből, köztisztviselőkből, hivatásos állományúakból és munkavállalókból. A tisztviselői munkát a jogszerűség, szakszerűség és pártatlanság követelménye jellemzi.",
      "A személyi állományra vonatkozó szabályok kiterjednek a kinevezésre, előmenetelre, felelősségre, összeférhetetlenségre és titoktartásra. A közigazgatási döntések minősége jelentősen függ a dolgozók szakmai felkészültségétől."
    ],
    rules: [
      "A közigazgatási dolgozó köteles jogszerűen és szakszerűen eljárni.",
      "A pártatlanság és összeférhetetlenség szabályai a közbizalmat védik.",
      "A titoktartási és adatvédelmi szabályok kiemelt jelentőségűek.",
      "A közszolgálati jogviszony sajátos jogokat és kötelezettségeket tartalmaz."
    ],
    examples: ["Egy ügyintéző nem járhat el olyan ügyben, amelyben közeli hozzátartozója ügyfélként érintett."],
    summary: "A személyi állomány a közigazgatás működőképességének emberi oldala: szakmaiság, pártatlanság és jogszerűség nélkül a szervezeti rendszer sem működik jól."
  },
  {
    number: 22,
    title: "A közigazgatási hatósági eljárás főbb szakaszai",
    category: CATEGORY.admin,
    intro: "A közigazgatási hatósági eljárás egyedi ügyekben vezet hatósági döntéshez. A szakaszok ismerete segít megérteni, hogyan jut el az ügy a kérelemtől vagy hivatalbóli indulástól a döntésig és jogorvoslatig.",
    terms: [
      ["Eljárás megindítása", "Kérelemre vagy hivatalból induló hatósági folyamat kezdete."],
      ["Tényállás tisztázása", "Az ügy eldöntéséhez szükséges tények és bizonyítékok beszerzése."],
      ["Határozat", "Az ügy érdemében hozott közigazgatási döntés."],
      ["Jogorvoslat", "A döntés felülvizsgálatának törvényes eszköze."]
    ],
    details: [
      "Az eljárás megindulhat az ügyfél kérelmére vagy hivatalból. A hatóság ezt követően ellenőrzi a hatáskört, illetékességet, szükség esetén hiánypótlást rendel el, majd tisztázza a tényállást.",
      "A bizonyítás után a hatóság döntést hoz, amely lehet határozat vagy végzés. A döntés közlése után jogorvoslatnak lehet helye. A végrehajtási szakasz akkor jelentős, ha a döntésben foglalt kötelezettséget teljesíteni kell."
    ],
    rules: [
      "A hatóságnak hatáskörét és illetékességét vizsgálnia kell.",
      "A tényállást a döntéshez szükséges mértékben kell tisztázni.",
      "Az ügyfelet nyilatkozattételi és iratbetekintési jogok illethetik meg.",
      "A döntést közölni kell, mert joghatások és határidők kapcsolódnak hozzá."
    ],
    examples: ["Egy működési engedély iránti kérelemnél a hatóság bekéri a mellékleteket, ellenőrzi a feltételeket, majd határozattal dönt."],
    summary: "A fő szakaszok: megindítás, tényállás-tisztázás és bizonyítás, döntéshozatal, közlés, jogorvoslat és szükség esetén végrehajtás."
  },
  {
    number: 23,
    title: "A rendészeti igazgatás főbb jellegzetességei és területei",
    category: CATEGORY.admin,
    intro: "A rendészeti igazgatás a közrend, közbiztonság és jogszerű társadalmi együttélés védelmét szolgálja. Sajátossága, hogy gyakran megelőző, ellenőrző és kényszerítő eszközökkel dolgozik.",
    terms: [
      ["Rendészet", "A közrend és közbiztonság fenntartására irányuló állami tevékenység."],
      ["Közbiztonság", "A személyek és javak biztonságának társadalmi állapota."],
      ["Hatósági ellenőrzés", "Jogszabályi követelmények betartásának vizsgálata."],
      ["Kényszerintézkedés", "Jogszabály alapján alkalmazható, alapjogot is érintő rendészeti eszköz."]
    ],
    details: [
      "A rendészeti igazgatás területei közé tartozhat a rendőrségi igazgatás, idegenrendészet, katasztrófavédelem, közterület-felügyelet és bizonyos engedélyezési vagy ellenőrzési tevékenységek. A cél nemcsak a jogsértés szankcionálása, hanem annak megelőzése is.",
      "A rendészeti tevékenység alapjogokat érinthet, ezért szigorú törvényességi, szükségességi és arányossági követelmények vonatkoznak rá. Vizsgán fontos összekapcsolni a közbiztonsági célt az alapjogi garanciákkal."
    ],
    rules: [
      "Rendészeti kényszer csak jogszabály alapján alkalmazható.",
      "Az intézkedésnek szükségesnek és arányosnak kell lennie.",
      "A megelőzés és ellenőrzés legalább olyan fontos, mint a szankcionálás.",
      "Az intézkedéssel szemben jogorvoslati lehetőségek állhatnak fenn."
    ],
    examples: ["Egy közúti igazoltatás rendészeti intézkedés, amely közlekedésbiztonsági és közrendvédelmi célt szolgál."],
    summary: "A rendészeti igazgatás lényege a közrend és közbiztonság védelme joghoz kötött, ellenőrizhető és arányos eszközökkel."
  },
  {
    number: 24,
    title: "Bűnfelelősség, szándékosság, gondatlanság és vegyes bűnösség",
    category: CATEGORY.criminal,
    intro: "A büntetőjogi felelősség alapja, hogy az elkövető terhére róható legyen a cselekmény. A bűnösség formáinak megkülönböztetése nélkül nem lehet helyesen minősíteni a bűncselekményt.",
    terms: [
      ["Bűnösség", "Az elkövető pszichés viszonya a cselekményhez és következményeihez."],
      ["Egyenes szándék", "Az elkövető kívánja a következmény bekövetkezését."],
      ["Eshetőleges szándék", "Az elkövető belenyugszik a következmény bekövetkezésébe."],
      ["Gondatlanság", "Az elkövető nem kívánja a következményt, de figyelmetlensége vagy könnyelműsége miatt felelős lehet."]
    ],
    details: [
      "A büntetőjogban a felelősség nem pusztán a külső cselekményhez kötődik, hanem ahhoz is, hogy az elkövető tudata és akarata miként viszonyult a cselekményhez. Szándékosság esetén erősebb a felróhatóság, gondatlanságnál a következmény nem kívánt, de elvárható figyelem mellett elkerülhető lett volna.",
      "A gondatlanság lehet tudatos, amikor az elkövető előre látja a következmény lehetőségét, de könnyelműen bízik annak elmaradásában, és hanyag, amikor azért nem látja előre, mert elmulasztja a tőle elvárható figyelmet. Vegyes bűnösségnél az alapeset szándékos, a súlyosabb eredmény tekintetében gondatlanság állhat fenn."
    ],
    rules: [
      "Bűncselekmény miatt felelősségre vonni csak bűnösség alapján lehet.",
      "A szándékosság és gondatlanság fajtái a minősítésnél és büntetéskiszabásnál is jelentősek.",
      "A vegyes bűnösség különösen eredményhez kötött minősített eseteknél merülhet fel.",
      "A felróhatóság vizsgálata mindig konkrét tényálláshoz kötött."
    ],
    examples: ["Ha valaki szándékosan megüti a sértettet, de a sértett előre nem kívánt módon súlyosabban sérül, felmerülhet a vegyes bűnösség kérdése."],
    summary: "Vizsgán a lényeg: a bűnösség a büntetőjogi felelősség lelki oldala; szándékosság, gondatlanság és vegyes bűnösség eltérő felróhatósági szinteket jelentenek."
  },
  {
    number: 25,
    title: "Büntethetőséget kizáró és korlátozó okok",
    category: CATEGORY.criminal,
    intro: "A büntethetőséget kizáró vagy korlátozó okok azt mutatják meg, hogy bizonyos esetekben a tényállásszerű cselekmény ellenére sem vagy csak korlátozottan állapítható meg büntetőjogi felelősség.",
    terms: [
      ["Jogos védelem", "Jogtalan támadás elhárítása érdekében kifejtett védekező cselekmény."],
      ["Végszükség", "Közvetlen veszély elhárítása másként nem lehetséges módon."],
      ["Gyermekkor", "Meghatározott életkor alatt a büntethetőség kizárt vagy speciális."],
      ["Kóros elmeállapot", "A beszámítási képességet kizáró vagy korlátozó állapot."]
    ],
    details: [
      "Kizáró ok esetén a büntetőjogi felelősség valamely alapfeltétele hiányzik. Ilyen lehet például a jogos védelem, amikor a védekező jogtalan támadást hárít el, vagy a végszükség, amikor közvetlen veszélyt kell elhárítani.",
      "Korlátozó ok esetén a felelősség teljesen nem zárul ki, de a büntetés enyhítésére vagy speciális elbírálásra kerülhet sor. Ide kapcsolódhat például a korlátozott beszámítási képesség vagy egyes életkori sajátosságok."
    ],
    rules: [
      "A kizáró ok fennállását a konkrét körülmények alapján kell vizsgálni.",
      "Jogos védelemnél jogtalan támadásnak kell fennállnia.",
      "Végszükségnél a veszély elhárításának arányossága fontos kérdés.",
      "A beszámítási képesség hiánya vagy korlátozottsága szakértői kérdés is lehet."
    ],
    examples: ["Ha valaki az őt közvetlenül támadó személlyel szemben szükséges védekezést fejt ki, jogos védelemre hivatkozhat."],
    summary: "A tétel lényege: nem minden tényállásszerű cselekmény büntethető, mert a jog bizonyos élethelyzetekben kizárja vagy korlátozza a felelősséget."
  },
  {
    number: 26,
    title: "A szándékos bűncselekmény stádiumai, tettesek és részesek",
    category: CATEGORY.criminal,
    intro: "A szándékos bűncselekmény elkövetése több szakaszban is megjelenhet. A stádiumok és az elkövetői alakzatok ismerete nélkül nem dönthető el, ki milyen minőségben és milyen cselekményért felel.",
    terms: [
      ["Előkészület", "A bűncselekmény elkövetésének feltételeit megteremtő magatartás, amely csak törvényi rendelkezés esetén büntetendő."],
      ["Kísérlet", "A szándékos bűncselekmény megkezdése, amely nem fejeződik be."],
      ["Tettes", "Aki a bűncselekmény törvényi tényállását megvalósítja."],
      ["Részes", "Aki mást bűncselekmény elkövetésére rábír vagy ahhoz segítséget nyújt."]
    ],
    details: [
      "A szándékos bűncselekmény útja a gondolattól a befejezett cselekményig halad. A puszta elhatározás nem büntetendő. Az előkészület csak akkor, ha a törvény külön rendeli büntetni. A kísérlet már a végrehajtás megkezdését jelenti.",
      "Az elkövetők között megkülönböztetjük az önálló tettest, társtettest és közvetett tettest, valamint a részeseket: felbujtót és bűnsegédet. A felelősség szempontjából azt kell vizsgálni, ki milyen módon járult hozzá a bűncselekményhez."
    ],
    rules: [
      "A puszta szándék önmagában nem büntethető.",
      "Az előkészület csak törvényi rendelkezés alapján büntetendő.",
      "Kísérletnél a végrehajtás megkezdődött, de a bűncselekmény nem fejeződött be.",
      "A részes felelőssége a tettesi alapcselekményhez kapcsolódik."
    ],
    examples: ["Ha valaki betöréshez eszközt ad a tettesnek, bűnsegédként felelhet, ha tudata átfogta a bűncselekményt."],
    summary: "Vizsgán a stádiumoknál az előkészület, kísérlet és befejezettség, az elkövetőknél pedig tettes, társtettes, közvetett tettes, felbujtó és bűnsegéd bemutatása szükséges."
  },
  {
    number: 27,
    title: "A hatályos magyar büntető szankciórendszer",
    category: CATEGORY.criminal,
    intro: "A büntető szankciórendszer azt határozza meg, milyen jogkövetkezmények alkalmazhatók bűncselekmény miatt. A rendszer büntetésekből, mellékbüntetésből és intézkedésekből áll.",
    terms: [
      ["Büntetés", "A bűncselekmény miatt alkalmazott legsúlyosabb büntetőjogi jogkövetkezmény."],
      ["Szabadságvesztés", "Személyi szabadság elvonásával járó büntetés."],
      ["Közügyektől eltiltás", "Mellékbüntetés, amely meghatározott közjogi jogosultságokat érint."],
      ["Intézkedés", "Nevelő, gyógyító, megelőző vagy biztonsági célú büntetőjogi jogkövetkezmény."]
    ],
    details: [
      "A büntetések közé tartozhat a szabadságvesztés, elzárás, közérdekű munka, pénzbüntetés, foglalkozástól eltiltás, járművezetéstől eltiltás, kitiltás vagy sportrendezvények látogatásától eltiltás. A mellékbüntetésként ismert közügyektől eltiltás sajátos közjogi hátrány.",
      "Az intézkedések célja nem mindig klasszikus büntetés, hanem például megelőzés, gyógyítás vagy nevelés. Ilyen lehet a megrovás, próbára bocsátás, jóvátételi munka, pártfogó felügyelet, elkobzás vagy kényszergyógykezelés."
    ],
    rules: [
      "A szankciót a bűncselekmény tárgyi súlyához és az elkövető személyéhez kell igazítani.",
      "A büntetés célja a társadalom védelme és az újabb bűncselekmény megelőzése.",
      "Intézkedés önállóan vagy büntetés mellett is alkalmazható, ha a törvény engedi.",
      "A szankciók alkalmazásánál arányosságra kell törekedni."
    ],
    examples: ["Egy közlekedési bűncselekmény esetén a bíróság szabadságvesztés vagy pénzbüntetés mellett járművezetéstől eltiltást is alkalmazhat."],
    summary: "A magyar szankciórendszer többrétegű: büntetések, közügyektől eltiltás és intézkedések együtt adják a büntetőjogi válasz eszköztárát."
  },
  {
    number: 28,
    title: "Élet, testi épség és egészség elleni, vagyon elleni és erőszakos vagyon elleni bűncselekmények",
    category: CATEGORY.criminal,
    intro: "E bűncselekményi körök a büntetőjog klasszikus védett értékeit érintik: az emberi életet, testi integritást, egészséget és a vagyont. A minősítésnél a védett jogi tárgy és az elkövetési magatartás döntő.",
    terms: [
      ["Emberölés", "Más ember életének jogellenes kioltása."],
      ["Testi sértés", "Más testi épségének vagy egészségének sértése."],
      ["Lopás", "Idegen dolog jogtalan eltulajdonítási célú elvétele."],
      ["Rablás", "Erőszakkal vagy fenyegetéssel megvalósuló vagyon elleni bűncselekmény."]
    ],
    details: [
      "Az élet és testi épség elleni bűncselekményeknél a sértett személye és a következmény súlya kiemelkedő. A testi sértés minősítése például függhet a sérülés gyógytartamától, maradandó fogyatékosságtól vagy életveszélytől.",
      "A vagyon elleni bűncselekményeknél a vagyoni hátrány, idegen dolog, jogtalan haszonszerzés vagy megtévesztés lehet központi elem. Az erőszakos vagyon elleni bűncselekmények, például rablás, azért súlyosabbak, mert egyszerre támadják a vagyont és a személy biztonságát."
    ],
    rules: [
      "A minősítést a tényállási elemek pontos összevetésével kell elvégezni.",
      "Az erőszak vagy fenyegetés a vagyon elleni cselekményt súlyosabbá teheti.",
      "A sérülés súlya orvosszakértői kérdés lehet.",
      "A védett jogi tárgy segít elhatárolni az egyes bűncselekményeket."
    ],
    examples: ["Ha az elkövető erőszakkal veszi el a sértett telefonját, nem egyszerű lopásról, hanem rablásról lehet szó."],
    summary: "A feleletben az élet és testi épség elleni cselekményeket a személy védelme, a vagyon elleni cselekményeket pedig a vagyoni jogok sérelme felől kell bemutatni."
  },
  {
    number: 29,
    title: "Az Országgyűlés szervezete és a törvényhozás",
    category: CATEGORY.constitutional,
    intro: "Az Országgyűlés Magyarország legfőbb népképviseleti szerve és a törvényhozás központi intézménye. Működésében egyszerre jelenik meg a képviselet, a jogalkotás és a kormányzati ellenőrzés.",
    terms: [
      ["Országgyűlés", "A választópolgárok által választott országos népképviseleti szerv."],
      ["Bizottság", "Az Országgyűlés szakmai előkészítő és ellenőrző szerve."],
      ["Frakció", "Képviselőcsoport, amely a parlamenti politikai munkát szervezi."],
      ["Törvényhozás", "A törvények megalkotására irányuló parlamenti eljárás."]
    ],
    details: [
      "Az Országgyűlés szervezetéhez tartozik az elnök, alelnökök, jegyzők, bizottságok és képviselőcsoportok rendszere. A bizottságok előkészítik a döntéseket, vitáznak a javaslatokról és ellenőrzési feladatokat is ellátnak.",
      "A törvényhozási folyamat általában törvényjavaslat benyújtásával indul, majd bizottsági és plenáris viták következnek, módosító javaslatokkal és szavazással. Az elfogadott törvény kihirdetéséhez a közjogi eljárási lépések teljesítése szükséges."
    ],
    rules: [
      "Az Országgyűlés törvényeket alkot és ellenőrzi a Kormány működését.",
      "A törvényjavaslatot arra jogosult kezdeményező nyújthatja be.",
      "A bizottsági munka a részletes szakmai előkészítés fontos színtere.",
      "A törvény kihirdetése a jogszabály alkalmazhatóságának feltétele."
    ],
    examples: ["A költségvetési törvény elfogadása az Országgyűlés egyik legfontosabb éves döntése."],
    summary: "Vizsgán hangsúlyozni kell: az Országgyűlés nemcsak törvényt alkot, hanem a demokratikus képviselet és kormányzati ellenőrzés fő fóruma is."
  },
  {
    number: 30,
    title: "A köztársasági elnök jogállása és hatáskörei",
    category: CATEGORY.constitutional,
    intro: "A köztársasági elnök az államfő, aki kifejezi a nemzet egységét és őrködik az államszervezet demokratikus működése felett. Hatáskörei részben reprezentatívak, részben alkotmányos garanciális jellegűek.",
    terms: [
      ["Államfő", "Az államot megjelenítő közjogi tisztségviselő."],
      ["Politikai vétó", "A törvény megfontolásra visszaküldése az Országgyűlésnek."],
      ["Alkotmányossági vétó", "A törvény Alaptörvénnyel való összhangjának előzetes vizsgálatára irányuló kezdeményezés."],
      ["Kinevezési jogkör", "Egyes tisztségviselők kinevezésében való államfői közreműködés."]
    ],
    details: [
      "A köztársasági elnök jogállása sajátos: nem része a Kormánynak, de több ponton kapcsolódik a végrehajtó és törvényhozó hatalom működéséhez. Képviseli az államot, választásokat tűzhet ki, kinevezési és megbízási aktusokat végezhet.",
      "A törvényhozáshoz kapcsolódó hatáskörei különösen fontosak. Ha a törvénnyel politikai okból nem ért egyet, visszaküldheti megfontolásra. Ha alaptörvény-ellenességet észlel, az Alkotmánybírósághoz fordulhat."
    ],
    rules: [
      "A köztársasági elnök a nemzet egységét fejezi ki.",
      "Hatáskörei gyakran ellenjegyzéshez kötöttek lehetnek.",
      "A vétójog a törvényhozás alkotmányos kontrollját segíti.",
      "Az államfő szerepe nem kormányzati irányítás, hanem közjogi garancia és képviselet."
    ],
    examples: ["Ha az elnök szerint egy elfogadott törvény alaptörvény-ellenes, aláírás előtt az Alkotmánybíróság vizsgálatát kezdeményezheti."],
    summary: "A köztársasági elnök államfői szerepe a nemzeti egység kifejezése, az államszervezet működésének őrzése és egyes garanciális hatáskörök gyakorlása."
  },
  {
    number: 31,
    title: "A magyar választási rendszer",
    category: CATEGORY.constitutional,
    intro: "A választási rendszer a népképviselet létrehozásának szabályrendszere. Meghatározza, kik választanak, kik választhatók, hogyan történik a szavazás és hogyan alakulnak mandátumokká a szavazatok.",
    terms: [
      ["Aktív választójog", "A választáson való szavazás joga."],
      ["Passzív választójog", "A választhatóság joga."],
      ["Egyéni választókerület", "Területi egység, ahol egy képviselői mandátum nyerhető el."],
      ["Listás mandátum", "Pártlistára vagy nemzetiségi listára leadott szavazatok alapján megszerezhető mandátum."]
    ],
    details: [
      "A magyar országgyűlési választási rendszer vegyes jellegű: egyéni választókerületi és listás elemeket is tartalmaz. Az egyéni kerületben a jelöltek versenyeznek, a listás ág pedig az arányosabb képviseletet szolgálja.",
      "A választási alapelvek közé tartozik az általános és egyenlő választójog, a közvetlen és titkos szavazás, valamint a választás tisztasága. A választási szervek és jogorvoslatok célja, hogy a választási folyamat törvényes legyen."
    ],
    rules: [
      "A választójog gyakorlásának feltételeit jogszabály határozza meg.",
      "A szavazás főszabály szerint titkos.",
      "A választási eljárásban jogorvoslatnak van helye.",
      "A mandátumelosztás szabályai határozzák meg a parlamenti arányokat."
    ],
    examples: ["A választópolgár országgyűlési választáson egyéni jelöltre és listára is szavazhat."],
    summary: "Vizsgán a vegyes rendszer, az alapelvek, az egyéni és listás ág, valamint a választási jogorvoslatok szerepe emelendő ki."
  },
  {
    number: 32,
    title: "Az Alkotmánybíróság szervezete és hatáskörei",
    category: CATEGORY.constitutional,
    intro: "Az Alkotmánybíróság az Alaptörvény védelmének legfőbb szerve. Feladata, hogy ellenőrizze a jogszabályok alkotmányosságát és alapjogi panaszok útján egyedi ügyekben is alkotmányos kontrollt gyakoroljon.",
    terms: [
      ["Alkotmánybíró", "Az Alkotmánybíróság tagja, aki alkotmányossági ügyekben dönt."],
      ["Normakontroll", "Jogszabály Alaptörvénnyel való összhangjának vizsgálata."],
      ["Alkotmányjogi panasz", "Alapjogsérelemre hivatkozó indítvány alkotmánybírósági elbírálásra."],
      ["Mulasztás megállapítása", "Jogalkotói kötelezettség elmulasztásának alkotmányos értékelése."]
    ],
    details: [
      "Az Alkotmánybíróság testületként működik, elnökkel és alkotmánybírókkal. Szervezeti és eljárási rendje biztosítja, hogy az alkotmányossági kérdéseket független, szakmai fórum bírálja el.",
      "Hatáskörei közé tartozik az előzetes és utólagos normakontroll, alkotmányjogi panaszok elbírálása, bírói kezdeményezés alapján történő vizsgálat, nemzetközi szerződésbe ütközés vizsgálata és hatásköri összeütközések rendezése."
    ],
    rules: [
      "Az Alkotmánybíróság az Alaptörvény alapján vizsgálja a támadott jogi normát vagy döntést.",
      "Indítványhoz kötötten jár el, de hatáskörei törvényben meghatározottak.",
      "Megsemmisítheti az alaptörvény-ellenes jogszabályt vagy bírói döntést.",
      "Döntései az alkotmányos jogrend egészére hatással lehetnek."
    ],
    examples: ["Ha egy bíró szerint az alkalmazandó jogszabály alaptörvény-ellenes, az Alkotmánybíróság eljárását kezdeményezheti."],
    summary: "Az Alkotmánybíróság a jogrendszer alkotmányos őre: normákat, bírói döntéseket és jogalkotói mulasztásokat vizsgálhat az Alaptörvény mércéje alapján."
  },
  {
    number: 33,
    title: "Az igazságszolgáltatás alapelvei és szervezete",
    category: CATEGORY.constitutional,
    intro: "Az igazságszolgáltatás az állami hatalom egyik önálló ága. Alapelvei biztosítják, hogy a bíróságok függetlenül, tisztességes eljárásban és törvény alapján döntsenek jogvitákról és büntetőjogi felelősségről.",
    terms: [
      ["Bírói függetlenség", "A bíró döntésében nem utasítható, csak a jogszabályoknak van alárendelve."],
      ["Tisztességes eljárás", "Garanciális követelmény, amely a felek jogait és a pártatlan döntést védi."],
      ["Nyilvánosság", "A tárgyalások főszabály szerint nyilvánosak."],
      ["Jogorvoslat", "A bírósági döntés felülvizsgálatának lehetősége."]
    ],
    details: [
      "Az igazságszolgáltatás szervezete a bírósági szintekből áll: járásbíróságok, törvényszékek, ítélőtáblák és Kúria. A szervezeti felépítés a hatáskörök és jogorvoslatok rendszeréhez igazodik.",
      "Az alapelvek közül kiemelendő a bírói függetlenség, pártatlanság, törvényes bíróhoz való jog, nyilvánosság, anyanyelv használata, jogorvoslathoz való jog és az észszerű határidő követelménye. Ezek együtt adják a bírósági működés alkotmányos garanciáit."
    ],
    rules: [
      "A bíró ítélkezésében nem utasítható.",
      "Mindenkinek joga van ügyét törvényes, pártatlan bíróság előtt tárgyaltatni.",
      "A tárgyalás nyilvánossága csak törvényes okból korlátozható.",
      "A jogorvoslat rendjét jogszabály határozza meg."
    ],
    examples: ["Ha egy ügyet nem az előre meghatározott ügyelosztási rend szerint osztanak ki, felmerülhet a törvényes bíróhoz való jog kérdése."],
    summary: "A tétel lényege: az igazságszolgáltatás szervezeti rendje és alapelvei a független, pártatlan és tisztességes bírói döntést szolgálják."
  },
  {
    number: 34,
    title: "A polgári jog fogalma, szabályozási tárgyköre és fejlődése",
    category: CATEGORY.civil,
    intro: "A polgári jog a magánjog központi területe, amely személyek vagyoni és személyi viszonyait szabályozza mellérendeltségi alapon. Fejlődése a magántulajdon, szerződési szabadság és személyiségi jogok alakulásával függ össze.",
    terms: [
      ["Polgári jog", "A mellérendelt személyek személyi és vagyoni viszonyait szabályozó jogág."],
      ["Magánjog", "Az egyének és szervezetek egymás közötti, mellérendelt jogviszonyait rendező jogterület."],
      ["Ptk.", "A Polgári Törvénykönyv, a polgári jog alapvető kódexe."],
      ["Mellérendeltség", "A felek jogilag nem alá-fölérendeltségben, hanem egyenjogúként állnak egymással szemben."]
    ],
    details: [
      "A polgári jog tárgyköre kiterjed a személyek jogára, jogi személyekre, dologi jogra, kötelmi jogra, családjogi és öröklési szabályokra. A vagyoni viszonyok mellett védi a személyhez fűződő jogokat is.",
      "Fejlődése során a klasszikus magántulajdoni és szerződési szabályok mellett egyre nagyobb jelentőséget kaptak a fogyasztóvédelmi, személyiségi jogi és gazdasági társasági szabályok. A modern polgári jog célja a magánautonómia és a jogbiztonság egyensúlya."
    ],
    rules: [
      "A polgári jogi viszonyokban a felek főszabály szerint mellérendeltek.",
      "A felek magánautonómiája jogszabályi korlátok között érvényesül.",
      "A polgári jog vagyoni és személyi viszonyokat is szabályoz.",
      "A Ptk. alapelvei áthatják a részletszabályokat."
    ],
    examples: ["Adásvételi szerződés, személyiségi jog megsértése vagy öröklés mind polgári jogi kérdés lehet."],
    summary: "Vizsgán a polgári jogot a mellérendeltség, magánautonómia, vagyoni és személyi viszonyok, valamint a Ptk. rendszere felől kell bemutatni."
  },
  {
    number: 35,
    title: "A polgári jog alapelvei",
    category: CATEGORY.civil,
    intro: "A polgári jog alapelvei iránytűként működnek a magánjogi viszonyokban. Segítenek eldönteni, hogyan kell a jogokat gyakorolni, kötelezettségeket teljesíteni és vitás helyzeteket értékelni.",
    terms: [
      ["Jóhiszeműség és tisztesség", "A feleknek korrekt, együttműködő és becsületes módon kell eljárniuk."],
      ["Elvárható magatartás", "Úgy kell eljárni, ahogy az az adott helyzetben általában elvárható."],
      ["Joggal való visszaélés tilalma", "Jogot nem lehet rendeltetésével ellentétesen, mások sérelmére gyakorolni."],
      ["Magánautonómia", "A felek saját jogviszonyaikat jogszabályi keretek között szabadon alakíthatják."]
    ],
    details: [
      "A polgári jogban a felek nagy szabadsággal rendelkeznek, de ez a szabadság nem korlátlan. A jóhiszeműség, tisztesség és együttműködés követelménye megakadályozza, hogy valaki formálisan jogszerű, de nyilvánvalóan méltánytalan magatartást tanúsítson.",
      "A joggal való visszaélés tilalma különösen fontos: a jogosultság gyakorlása sem lehet öncélú vagy mások indokolatlan károsítására irányuló. Az alapelvek a szerződések értelmezésénél és felelősségi kérdéseknél is jelentősek."
    ],
    rules: [
      "A jogokat rendeltetésszerűen kell gyakorolni.",
      "A felek kötelesek együttműködni egymással.",
      "A felróható magatartásra előny szerzése érdekében nem lehet hivatkozni.",
      "Az alapelvek hézagkitöltő és értelmező szerepet töltenek be."
    ],
    examples: ["Ha valaki csak azért mond fel egy szerződést, hogy a másik félnek aránytalan kárt okozzon, felmerülhet a joggal való visszaélés."],
    summary: "A polgári jog alapelvei a magánautonómia tisztességes gyakorlását biztosítják: szabadságot adnak, de felelősséggel és együttműködési kötelezettséggel."
  },
  {
    number: 36,
    title: "A természetes személy: jogképesség és cselekvőképesség",
    category: CATEGORY.civil,
    intro: "A természetes személy jogalanyiságának két alapfogalma a jogképesség és a cselekvőképesség. A jogképesség azt jelenti, hogy valaki jogok és kötelezettségek alanya lehet, a cselekvőképesség pedig azt, hogy saját jognyilatkozataival joghatást válthat ki.",
    terms: [
      ["Természetes személy", "Az ember mint jogalany."],
      ["Jogképesség", "Jogok és kötelezettségek alanyává válás képessége."],
      ["Cselekvőképesség", "Érvényes jognyilatkozat tételének képessége."],
      ["Korlátozott cselekvőképesség", "A jognyilatkozatok érvényessége részben törvényes képviselő közreműködéséhez kötött."]
    ],
    details: [
      "Minden ember jogképes: jogai és kötelezettségei lehetnek. A jogképesség általános, egyenlő és főszabály szerint az élve születéshez kapcsolódik, bizonyos esetekben a méhmagzat érdekeit is védi a jog.",
      "A cselekvőképesség életkorhoz és belátási képességhez kötődik. A nagykorú főszabály szerint cselekvőképes, a kiskorúak és belátási képességükben érintett személyek esetében korlátozás vagy kizárás merülhet fel. Ez védelmi funkciót tölt be."
    ],
    rules: [
      "A jogképesség minden embert egyenlően megillet.",
      "A cselekvőképesség korlátozása csak jogszabályi feltételekkel lehetséges.",
      "A kiskorú jognyilatkozatai külön szabályok alá esnek.",
      "A gondnokság alá helyezés a személy védelmét és nem jogfosztását szolgálja."
    ],
    examples: ["Egy 10 éves gyermek tulajdonosa lehet egy vagyontárgynak, de annak eladásáról főszabály szerint nem dönthet önállóan."],
    summary: "A jogképesség a jogalanyiság, a cselekvőképesség az önálló jognyilatkozat-tétel képessége; a kettőt vizsgán mindig el kell különíteni."
  },
  {
    number: 37,
    title: "Jogi személyek, különös tekintettel a gazdasági társaságokra",
    category: CATEGORY.civil,
    intro: "A jogi személy olyan szervezet, amely saját neve alatt jogokat szerezhet és kötelezettségeket vállalhat. A gazdasági társaságok a jogi személyek fontos csoportját alkotják, mivel üzletszerű gazdasági tevékenységre jönnek létre.",
    terms: [
      ["Jogi személy", "Szervezet, amelyet a jog önálló jogalanyként ismer el."],
      ["Létesítő okirat", "A jogi személy alapításának és működésének alapdokumentuma."],
      ["Gazdasági társaság", "Üzletszerű közös gazdasági tevékenységre létrehozott jogi személy."],
      ["Korlátolt felelősség", "A tag felelőssége főszabály szerint vagyoni hozzájárulásához igazodik."]
    ],
    details: [
      "A jogi személy elkülönül tagjaitól vagy alapítóitól: saját vagyonnal, névvel, szervezettel és képviselettel rendelkezik. A létesítő okirat és nyilvántartásba vétel meghatározó a létrejövetel szempontjából.",
      "A gazdasági társaságok közé tartozik például a kft. és a részvénytársaság. A társasági forma megválasztása befolyásolja a tagi felelősséget, döntéshozatalt, tőkekövetelményeket és üzleti működést."
    ],
    rules: [
      "A jogi személy saját jogaiért és kötelezettségeiért főszabály szerint maga felel.",
      "A képviseleti jogot nyilvántartásból és okiratokból kell ellenőrizni.",
      "A gazdasági társaság létesítő okirattal jön létre és nyilvántartásba vételhez kötött.",
      "A tagi felelősség társasági formánként eltérő lehet."
    ],
    examples: ["Egy kft. szerződést köthet saját neve alatt, és a szerződésből eredő tartozás főszabály szerint a társaságot terheli."],
    summary: "A jogi személy önálló jogalany, a gazdasági társaság pedig ennek üzleti célú típusa; vizsgán a szervezet, vagyon, képviselet és felelősség a kulcs."
  },
  {
    number: 38,
    title: "A tulajdon és birtok fogalma, összevetése, tulajdonvédelem és birtokvédelem",
    category: CATEGORY.civil,
    intro: "A tulajdon és a birtok gyakran együtt jár, de nem azonos fogalmak. A tulajdon jogi uralmat jelent a dolog felett, a birtok pedig tényleges hatalmi helyzetet.",
    terms: [
      ["Tulajdon", "A dolog feletti legteljesebb jogi hatalom."],
      ["Birtok", "A dolog feletti tényleges hatalom."],
      ["Tulajdonvédelem", "A tulajdonjog megsértése elleni jogi eszközök rendszere."],
      ["Birtokvédelem", "A birtokháborítás elleni gyors jogvédelem."]
    ],
    details: [
      "A tulajdonos jogosult a dolgot birtokolni, használni, hasznosítani és rendelkezni vele, de jogszabály vagy más joga korlátozhatja. A birtokos ezzel szemben nem feltétlenül tulajdonos: bérelheti, őrizheti vagy akár jogalap nélkül is birtokolhatja a dolgot.",
      "A tulajdonvédelem tipikus eszköze a tulajdoni igény, kiadási igény vagy zavarás megszüntetése. A birtokvédelem gyorsabb, mert a tényleges birtokállapot védelmét szolgálja, és nem feltétlenül dönt véglegesen a tulajdonjogról."
    ],
    rules: [
      "A tulajdonjog abszolút szerkezetű jog, mindenkivel szemben védelmet élvez.",
      "A birtokvédelem a tényleges állapot önkényes megváltoztatása ellen véd.",
      "A birtokos nem mindig tulajdonos, és a tulajdonos sem mindig birtokos.",
      "A tulajdon gyakorlása mások jogait és jogszabályi korlátokat nem sérthet."
    ],
    examples: ["A bérlő birtokos, de nem tulajdonos; ha önkényesen kizárják a lakásból, birtokvédelmet kérhet."],
    summary: "Vizsgán a kulcs: a tulajdon jogi, a birtok tényleges hatalom; mindkettő védett, de eltérő jogvédelmi eszközökkel."
  },
  {
    number: 39,
    title: "A korlátolt dologi jogok fogalma és rendszere",
    category: CATEGORY.civil,
    intro: "A korlátolt dologi jogok a tulajdonjoghoz képest szűkebb jogosultságot biztosítanak idegen dolgon. Jelentőségük abban áll, hogy a tulajdonos jogát korlátozzák, miközben a jogosult számára dologi hatályú jogosultságot adnak.",
    terms: [
      ["Korlátolt dologi jog", "Idegen dolgon fennálló, a tulajdonjognál szűkebb dologi jogosultság."],
      ["Haszonélvezet", "Más dolgának birtoklására, használatára és hasznainak szedésére jogosító jog."],
      ["Szolgalom", "Ingatlan javára vagy személy javára fennálló használati jogosultság."],
      ["Zálogjog", "Követelés biztosítására szolgáló dologi biztosíték."]
    ],
    details: [
      "A korlátolt dologi jogok közös jellemzője, hogy a jogosult közvetlenül a dolgon szerez jogosultságot, amely harmadik személyekkel szemben is hatályos lehet. A tulajdonos továbbra is tulajdonos marad, de jogai korlátozottak.",
      "A rendszerbe tartozhat a haszonélvezet, használat, telki szolgalom, zálogjog és más speciális jogok. Ingatlan esetén ezek rendszerint ingatlan-nyilvántartási bejegyzéssel válnak igazán jelentőssé harmadik személyekkel szemben."
    ],
    rules: [
      "Korlátolt dologi jog csak meghatározott tartalommal és jogcímen jöhet létre.",
      "Idegen dolgon áll fenn, ezért korlátozza a tulajdonost.",
      "Ingatlanhoz kapcsolódó jogoknál a nyilvántartási bejegyzés kiemelt jelentőségű.",
      "A jogosult csak a jog tartalma szerint használhatja a dolgot."
    ],
    examples: ["Haszonélvezet esetén a tulajdonos nem használhatja szabadon az ingatlant, mert a haszonélvező jogosult annak használatára."],
    summary: "A korlátolt dologi jog idegen dolgon fennálló, abszolút hatályú jogosultság, amely a tulajdonjog részjogosítványait korlátozottan adja másnak."
  },
  {
    number: 40,
    title: "A kötelem fogalma és kötelmeket keletkeztető tényállások",
    category: CATEGORY.civil,
    intro: "A kötelem relatív szerkezetű jogviszony, amelyben meghatározott jogosult áll szemben meghatározott kötelezettel. A kötelmi jog a mindennapi gazdasági és magánéleti kapcsolatok egyik alapja.",
    terms: [
      ["Kötelem", "Meghatározott személyek közötti jogviszony, amelyben szolgáltatás és ellenszolgáltatás vagy kötelezettség áll fenn."],
      ["Jogosult", "Aki a szolgáltatás teljesítését követelheti."],
      ["Kötelezett", "Aki a szolgáltatás teljesítésére köteles."],
      ["Kötelmet keletkeztető tényállás", "Olyan jogi tény, amely kötelmi jogviszonyt hoz létre."]
    ],
    details: [
      "A kötelem lényege, hogy a jogosult követelheti a kötelezettől a szolgáltatást. Ez lehet dolog átadása, pénz fizetése, munka elvégzése, magatartástól tartózkodás vagy más teljesítés.",
      "Kötelmet keletkeztethet szerződés, károkozás, jogalap nélküli gazdagodás, egyoldalú jognyilatkozat vagy jogszabály. A leggyakoribb kötelmi forrás a szerződés, de nem minden kötelem szerződésből ered."
    ],
    rules: [
      "A kötelem meghatározott jogosult és kötelezett között áll fenn.",
      "A szolgáltatásnak meghatározhatónak kell lennie.",
      "A kötelmi jogviszony forrása többféle jogi tény lehet.",
      "A kötelezett nemteljesítése jogkövetkezményeket vonhat maga után."
    ],
    examples: ["Adásvételnél az eladó köteles átadni a dolgot, a vevő pedig köteles megfizetni a vételárat."],
    summary: "Vizsgán ki kell mondani: a kötelem relatív jogviszony, amelyben a jogosult követelhet, a kötelezett teljesíteni köteles, és a kötelem többféle tényállásból keletkezhet."
  },
  {
    number: 41,
    title: "A szerződés fogalma, érvényesség és hatályosság",
    category: CATEGORY.civil,
    intro: "A szerződés a felek egybehangzó jognyilatkozata, amelyből kötelem keletkezik. Az érvényesség és hatályosság elhatárolása alapvető vizsgakérdés.",
    terms: [
      ["Szerződés", "Két vagy több fél egybehangzó jognyilatkozata kötelem létrehozására, módosítására vagy megszüntetésére."],
      ["Érvényesség", "A szerződés megfelel a jogszabályi követelményeknek."],
      ["Hatályosság", "Az érvényes szerződés joghatásainak beállása."],
      ["Érvénytelenség", "A szerződés olyan hibája, amely miatt a kívánt joghatás nem vagy csak korrekcióval áll be."]
    ],
    details: [
      "A szerződés létrejöttéhez ajánlat és elfogadás, vagy más módon kifejezett egybehangzó akarat szükséges. A feleknek a lényeges kérdésekben meg kell állapodniuk, a jognyilatkozatnak pedig komolynak és érthetőnek kell lennie.",
      "Az érvényesség azt vizsgálja, hogy nincs-e jogszabályba ütközés, akarathiba, alaki hiba vagy lehetetlen szolgáltatás. A hatályosság ezzel szemben azt mutatja meg, hogy a szerződés joghatásai mikor és kivel szemben állnak be."
    ],
    rules: [
      "A szerződés a felek egybehangzó jognyilatkozatával jön létre.",
      "Érvénytelen lehet a szerződés például jogszabályba ütközés vagy alaki hiba miatt.",
      "A hatályosság feltételhez vagy időponthoz kötődhet.",
      "Az érvénytelenség jogkövetkezménye lehet az eredeti állapot helyreállítása vagy érvényessé nyilvánítás."
    ],
    examples: ["Egy írásbeliséghez kötött szerződés szóban érvénytelen lehet, de egy érvényes szerződés hatálya kezdődhet későbbi időpontban."],
    summary: "A szerződés fogalma mellett vizsgán mindig el kell különíteni: az érvényesség a jogi megfelelőség, a hatályosság a joghatások tényleges beállása."
  },
  {
    number: 42,
    title: "A szerződés teljesítése",
    category: CATEGORY.civil,
    intro: "A szerződés teljesítése a kötelem rendeltetésszerű megszűnésének tipikus módja. A teljesítés során azt kell vizsgálni, ki, kinek, mit, mikor, hol és hogyan köteles szolgáltatni.",
    terms: [
      ["Teljesítés", "A szerződésben vállalt szolgáltatás szerződésszerű nyújtása."],
      ["Szolgáltatás", "A kötelezett által nyújtandó magatartás vagy eredmény."],
      ["Teljesítési idő", "Az az időpont vagy időszak, amikor a szolgáltatást nyújtani kell."],
      ["Teljesítési hely", "Az a hely, ahol a szolgáltatást szerződésszerűen teljesíteni kell."]
    ],
    details: [
      "A teljesítés akkor szerződésszerű, ha megfelel a szerződésnek, jogszabálynak és a szolgáltatás természetéből fakadó követelményeknek. A kötelezettnek a megfelelő jogosult részére, megfelelő időben és módon kell teljesítenie.",
      "A teljesítés elfogadása, nyugtaadása, részletekben teljesítés vagy harmadik személy általi teljesítés mind gyakorlati kérdés lehet. Ha a teljesítés hibás, késedelmes vagy lehetetlen, szerződésszegési jogkövetkezmények merülnek fel."
    ],
    rules: [
      "A teljesítésnek szerződésszerűnek kell lennie.",
      "A jogosult köteles elfogadni a megfelelő teljesítést.",
      "A teljesítés idejét és helyét elsősorban a szerződés határozza meg.",
      "Nem megfelelő teljesítés szerződésszegéshez vezethet."
    ],
    examples: ["Ha az eladó a megállapodott határidőben, hibátlan árut ad át, a vevő pedig fizet, a szerződés rendben teljesül."],
    summary: "A teljesítés a szerződés céljának megvalósítása: a vállalt szolgáltatást a megfelelő személynek, időben, helyen és minőségben kell nyújtani."
  },
  {
    number: 43,
    title: "Szerződésszegés és kellékszavatosság",
    category: CATEGORY.civil,
    intro: "Szerződésszegésről akkor beszélünk, ha a fél nem úgy teljesít, ahogy a szerződés vagy jogszabály alapján kellene. A kellékszavatosság a hibás teljesítés egyik legfontosabb jogkövetkezménye.",
    terms: [
      ["Szerződésszegés", "A szerződésből eredő kötelezettség megsértése."],
      ["Késedelem", "A teljesítés esedékességkor nem történik meg."],
      ["Hibás teljesítés", "A szolgáltatás a teljesítéskor nem felel meg a szerződésben vagy jogszabályban előírt minőségnek."],
      ["Kellékszavatosság", "A jogosult hibás teljesítés esetén érvényesíthető igényeinek rendszere."]
    ],
    details: [
      "Szerződésszegés lehet késedelem, hibás teljesítés, teljesítés lehetetlenné válása, teljesítés megtagadása vagy más kötelezettség megsértése. A jogkövetkezmény függ a szerződésszegés típusától és súlyától.",
      "Kellékszavatosság esetén a jogosult kijavítást, kicserélést, árleszállítást, javítási költség megtérítését vagy elállást kérhet a feltételek szerint. A szavatosság célja, hogy a jogosult megkapja azt a minőséget, amelyre szerződött."
    ],
    rules: [
      "A szerződésszegés jogkövetkezménye lehet kártérítés, elállás vagy szavatossági igény.",
      "Hibás teljesítésnél a hiba teljesítéskori fennállása lényeges.",
      "A kellékszavatossági igényeket határidőben kell érvényesíteni.",
      "A jogosult választása a szavatossági igények között jogszabályi korlátokhoz kötött."
    ],
    examples: ["Ha az újonnan vásárolt mosógép rendeltetésszerű használat mellett azonnal hibás, a vevő kellékszavatossági igényt érvényesíthet."],
    summary: "Vizsgán a szerződésszegés általános fogalmából kell eljutni a hibás teljesítéshez és a kellékszavatossági igények sorrendjéhez."
  },
  {
    number: 44,
    title: "A szerződés biztosítékai",
    category: CATEGORY.civil,
    intro: "A szerződési biztosítékok célja, hogy növeljék a teljesítés valószínűségét vagy fedezetet adjanak nemteljesítés esetére. A biztosíték lehet személyi vagy dologi jellegű.",
    terms: [
      ["Biztosíték", "A kötelezettség teljesítését erősítő jogi eszköz."],
      ["Foglaló", "Szerződéskötéskor adott pénz vagy dolog, amely meghiúsulás esetén sajátos jogkövetkezményekkel jár."],
      ["Kötbér", "Szerződésszegés esetére előre kikötött pénzösszeg."],
      ["Zálogjog", "Dologi biztosíték, amely követelés fedezetéül szolgál."]
    ],
    details: [
      "A biztosítékok funkciója kettős: ösztönzik a kötelezettet a teljesítésre és védik a jogosultat a nemteljesítés kockázatával szemben. A foglaló, kötbér, kezesség, garancia, zálogjog és óvadék eltérő logikával működik.",
      "Személyi biztosítéknál egy másik személy helytállása erősíti a jogosult pozícióját, például kezesség esetén. Dologi biztosítéknál valamely vagyontárgy szolgál fedezetül, például jelzálogjognál."
    ],
    rules: [
      "A biztosítékot egyértelműen kell kikötni.",
      "A kötbér szerződésszegéshez kapcsolódik, és nem azonos a kártérítéssel.",
      "A foglaló jogkövetkezménye attól függ, kinek felróható a szerződés meghiúsulása.",
      "A zálogjog a követelés fedezetét erősíti."
    ],
    examples: ["Ingatlan-adásvételnél a vevő foglalót adhat; ha neki felróhatóan hiúsul meg a szerződés, elveszítheti azt."],
    summary: "A szerződési biztosítékok a teljesítési biztonságot szolgálják: előre rendezik, mi történjen, ha a kötelezett nem vagy nem megfelelően teljesít."
  },
  {
    number: 45,
    title: "Szerződésen kívüli, deliktuális felelősség",
    category: CATEGORY.civil,
    intro: "A deliktuális felelősség szerződésen kívüli károkozás esetén merül fel. Lényege, hogy aki másnak jogellenesen kárt okoz, köteles azt megtéríteni, ha nem tudja magát kimenteni.",
    terms: [
      ["Deliktuális felelősség", "Szerződésen kívüli károkozásért fennálló polgári jogi felelősség."],
      ["Kár", "Vagyonban bekövetkezett értékcsökkenés, elmaradt haszon vagy költség."],
      ["Jogellenesség", "A károkozó magatartás jogrendbe ütköző jellege."],
      ["Okozati összefüggés", "Kapcsolat a károkozó magatartás és a kár között."]
    ],
    details: [
      "A felelősség feltételei tipikusan a jogellenes magatartás, kár, okozati összefüggés és felróhatóság. A károkozó akkor mentesülhet, ha bizonyítja, hogy magatartása nem volt felróható, vagy más kimentési ok áll fenn.",
      "A kártérítés célja a reparáció, vagyis a károsult olyan helyzetbe hozása, mintha a károkozás nem történt volna meg. A sérelemdíj a személyiségi jogi sérelmek pénzbeli kompenzációjához kapcsolódik."
    ],
    rules: [
      "Aki másnak jogellenesen kárt okoz, köteles megtéríteni.",
      "A károsultnak bizonyítania kell a kárt és az okozati összefüggést.",
      "A károkozó kimentheti magát, ha bizonyítja, hogy úgy járt el, ahogy az elvárható.",
      "A kártérítés nem büntetés, hanem vagyoni helyreállítás."
    ],
    examples: ["Ha valaki figyelmetlenül betöri más autójának ablakát, szerződés hiányában is kártérítési felelősséggel tartozhat."],
    summary: "A deliktuális felelősség alapképlete: jogellenes és felróható károkozás, kár, okozati kapcsolat, majd kártérítési kötelezettség."
  },
  {
    number: 46,
    title: "A tulajdonátruházó szerződések",
    category: CATEGORY.civil,
    intro: "A tulajdonátruházó szerződések célja, hogy valamely dolog tulajdonjoga egyik személyről a másikra átszálljon. Legfontosabb típusa az adásvétel, de ide kapcsolódik az ajándékozás és csere is.",
    terms: [
      ["Adásvétel", "Az eladó tulajdonátruházásra, a vevő vételár fizetésére köteles."],
      ["Ajándékozás", "Ingyenes tulajdonátruházó szerződés."],
      ["Csere", "Mindkét fél dolog tulajdonjogának átruházására köteles."],
      ["Tulajdonátruházás", "A tulajdonjog átszállása megfelelő jogcímen és módon."]
    ],
    details: [
      "Adásvételnél a felek fő kötelezettségei világosak: az eladó átadja a dolgot és átruházza a tulajdont, a vevő megfizeti a vételárat. Ingatlan esetén írásbeliség és ingatlan-nyilvántartási bejegyzés is szükséges a tulajdonszerzéshez.",
      "Ajándékozásnál a szolgáltatás ingyenes, ezért más kockázati és visszakövetelési szabályok merülhetnek fel. Cserénél mindkét fél eladói és vevői pozícióban is van, mert kölcsönösen tulajdont ruháznak át."
    ],
    rules: [
      "Tulajdon átruházásához jogcím és átadási vagy nyilvántartási mód szükséges.",
      "Ingatlan adásvételénél az írásbeliség és bejegyzés kiemelt.",
      "Ajándékozásnál az ingyenesség a szerződés lényegi eleme.",
      "Az eladó szavatossággal tartozhat a hibás teljesítésért."
    ],
    examples: ["Lakásvásárlásnál az adásvételi szerződés önmagában jogcím, a tulajdonjog ingatlan-nyilvántartási bejegyzéssel válik teljessé."],
    summary: "A tulajdonátruházó szerződések közös lényege a tulajdonjog átszállítása; a típusokat az ellenérték és szolgáltatás jellege különíti el."
  },
  {
    number: 47,
    title: "A vállalkozási és a megbízási szerződések kapcsolata",
    category: CATEGORY.civil,
    intro: "A vállalkozási és megbízási szerződés egyaránt munkavégzésre irányulhat, de eltérő a központi kötelezettségük. Vállalkozásnál eredmény, megbízásnál gondos eljárás áll a középpontban.",
    terms: [
      ["Vállalkozási szerződés", "A vállalkozó eredmény létrehozására, a megrendelő díj fizetésére köteles."],
      ["Megbízási szerződés", "A megbízott ügy ellátására, gondos eljárásra köteles."],
      ["Eredménykötelem", "A kötelezett meghatározott eredmény létrehozását vállalja."],
      ["Gondossági kötelem", "A kötelezett szakszerű és gondos eljárást vállal, nem feltétlenül eredményt."]
    ],
    details: [
      "Vállalkozási szerződésnél a teljesítés mércéje az eredmény: például egy javítás elvégzése vagy építési munka befejezése. A vállalkozó akkor teljesít, ha a vállalt eredmény létrejön és átadható.",
      "Megbízási szerződésnél a megbízott a rábízott ügyet köteles gondosan ellátni. Nem feltétlenül garantál eredményt, például egy jogi képviselő sem ígérheti biztosan a pernyertességet, de köteles szakszerűen eljárni."
    ],
    rules: [
      "Vállalkozásnál az eredmény létrehozása a főkötelezettség.",
      "Megbízásnál a gondos ügyellátás a főkötelezettség.",
      "Mindkét szerződés lehet visszterhes, díjfizetéssel járó jogviszony.",
      "A szerződés elnevezése helyett a tartalma dönti el a minősítést."
    ],
    examples: ["Egy bútor elkészítése vállalkozás, egy ügy jogi képviseletének ellátása megbízás jellegű."],
    summary: "A vizsgán a legfontosabb elhatárolás: vállalkozó eredményt vállal, megbízott gondos eljárást; a két típus ezért más teljesítési és felelősségi logikával működik."
  },
  {
    number: 48,
    title: "Törvényes és végrendeleti öröklés összehasonlítása, a kötelesrész",
    category: CATEGORY.civil,
    intro: "Az öröklési jog azt rendezi, mi történik az ember vagyonával halála után. A törvényes öröklés a jogszabály által meghatározott sorrendet követi, a végrendeleti öröklés pedig az örökhagyó végakaratán alapul.",
    terms: [
      ["Örökhagyó", "Az a személy, akinek halálával az öröklés megnyílik."],
      ["Törvényes örökös", "Aki végrendelet hiányában jogszabály alapján örököl."],
      ["Végrendelet", "Az örökhagyó halál esetére szóló egyoldalú jognyilatkozata."],
      ["Kötelesrész", "A közeli hozzátartozók meghatározott minimumrészesedési igénye az örökségből."]
    ],
    details: [
      "Törvényes öröklés akkor érvényesül, ha nincs végrendelet, vagy az nem rendezi a teljes hagyatékot. A törvény öröklési sorrendet állapít meg, amelyben a leszármazók, házastárs, szülők és távolabbi rokonok szerepe meghatározott.",
      "Végrendeleti öröklésnél az örökhagyó végakarata az elsődleges, de ennek alaki és tartalmi érvényességi feltételei vannak. A kötelesrész korlátozza a teljes végrendelkezési szabadságot, mert bizonyos hozzátartozóknak minimumigényt biztosít."
    ],
    rules: [
      "A végrendelet elsőbbséget élvez a törvényes örökléssel szemben az általa rendezett körben.",
      "Érvénytelen végrendelet esetén törvényes öröklésre kerülhet sor.",
      "A kötelesrész nem automatikus tulajdonszerzés, hanem igényként érvényesíthető.",
      "A végrendelet alaki hibája érvénytelenséget okozhat."
    ],
    examples: ["Ha az örökhagyó végrendeletben minden vagyonát egy barátjára hagyja, a kötelesrészre jogosult gyermek igényt érvényesíthet."],
    summary: "Vizsgán így érdemes zárni: a törvényes öröklés a jogszabályi rend, a végrendeleti öröklés a végakarat rendje, a kötelesrész pedig a közeli hozzátartozók védelmi korlátja."
  }
];

function slugify(value) {
  return String(value)
    .toLocaleLowerCase("hu-HU")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function buildFlashcards(topic) {
  const [termA, termB, termC, termD] = topic.terms;
  return [
    {
      question: `Mi a ${topic.number}. tétel központi gondolata?`,
      answer: topic.summary
    },
    {
      question: `Mit jelent ez a fogalom: ${termA[0]}?`,
      answer: termA[1]
    },
    {
      question: `Mit jelent ez a fogalom: ${termB[0]}?`,
      answer: termB[1]
    },
    {
      question: `Miért fontos a(z) ${termC[0]} a tételben?`,
      answer: `${termC[0]} azért fontos, mert a tétel gyakorlati alkalmazásánál segít eldönteni a jogi helyzetet: ${termC[1]}`
    },
    {
      question: "Mondj egy fontos szabályt a témához!",
      answer: topic.rules[0]
    },
    {
      question: "Milyen példával lehet vizsgán szemléltetni a tételt?",
      answer: topic.examples[0]
    },
    {
      question: `Hogyan kapcsolódik a(z) ${termD[0]} a vizsgatételhez?`,
      answer: termD[1]
    }
  ];
}

function buildTasks(topic) {
  return [
    {
      type: "Igaz / hamis",
      question: `Igaz vagy hamis? ${topic.rules[0]}`,
      solution: `Igaz. A tétel egyik alapvető szabálya: ${topic.rules[0]}`
    },
    {
      type: "Fogalommagyarázat",
      question: `Magyarázd el röviden ezt a fogalmat: ${topic.terms[0][0]}!`,
      solution: topic.terms[0][1]
    },
    {
      type: "Rövid válasz",
      question: `Miért lényeges vizsgán a következő összefüggés: ${topic.rules[1]}?`,
      solution: `Azért, mert ez mutatja meg a tétel gyakorlati jelentőségét és azt, hogy a szabály miként irányítja az eljárást vagy a jogviszonyt.`
    },
    {
      type: "Esetpélda",
      question: `Oldd meg az esetet: ${topic.examples[0]}`,
      solution: `A megoldásnál a tényeket a tétel fogalmaival kell összekötni. Különösen erre kell hivatkozni: ${topic.rules[0]}`
    },
    {
      type: "Hiányos mondat",
      question: `Egészítsd ki: A tételben kulcsszerepe van a következő fogalomnak: ________.`,
      solution: `Lehetséges jó válasz: ${topic.terms[0][0]}. Magyarázata: ${topic.terms[0][1]}`
    }
  ];
}

function buildQuestions(topic) {
  const short = [
    `Mi a(z) ${topic.terms[0][0]} fogalma?`,
    `Miért fontos a(z) ${topic.terms[1][0]}?`,
    `Milyen szabály kapcsolódik a következőhöz: ${topic.rules[0]}?`,
    `Milyen gyakorlati példával mutatnád be a tételt?`,
    "Hogyan foglalnád össze a tételt három mondatban?"
  ];

  const multipleChoice = [
    {
      question: `Melyik fogalom kapcsolódik közvetlenül a ${topic.number}. tételhez?`,
      options: [topic.terms[0][0], "Házassági vagyonjogi szerződés", "Közbeszerzési terv", "Nemzetközi választottbíráskodás"],
      answerIndex: 0,
      correctAnswer: topic.terms[0][0],
      explanation: topic.terms[0][1]
    },
    {
      question: "Melyik állítás helyes a tétellel kapcsolatban?",
      options: [topic.rules[0], "A jogi szabályok mindig szabadon mellőzhetők.", "Az ügyfél jogai soha nem relevánsak.", "A formai követelményeknek nincs jelentőségük."],
      answerIndex: 0,
      correctAnswer: topic.rules[0],
      explanation: "Ez az állítás fejezi ki a tétel egyik vizsgán is kiemelendő szabályát."
    },
    {
      question: "Mi a jó vizsgaválasz fő szerkezete?",
      options: ["Fogalom, szabály, magyarázat, példa és összefoglalás", "Csak felsorolás magyarázat nélkül", "Csak jogszabályszámok ismétlése", "Személyes vélemény jogi fogalmak nélkül"],
      answerIndex: 0,
      correctAnswer: "Fogalom, szabály, magyarázat, példa és összefoglalás",
      explanation: "A jogi szóbeli felelet akkor jó, ha a fogalmakat alkalmazható magyarázattal és példával kapcsolja össze."
    }
  ];

  return {
    short,
    multipleChoice,
    essay: [
      `Fejtsd ki részletesen a következő tételt: ${topic.title}!`,
      `Mutasd be a ${topic.category} területén belül a tétel gyakorlati jelentőségét példákkal!`
    ],
    oralSimulation: {
      scenario: `A vizsgáztató azt kéri, hogy 5-8 percben beszélj erről: ${topic.title}.`,
      prompts: [
        "Kezdd pontos fogalommeghatározással.",
        "Térj ki legalább három fontos szabályra.",
        "Adj egy gyakorlati példát.",
        "Zárd rövid, vizsgán elmondható összefoglalóval."
      ],
      evaluation: "Jó feleletben megjelenik a fogalom, a szabály, a gyakorlati példa és az önálló összefoglalás."
    }
  };
}

function normalizeSpeechText(value) {
  return String(value)
    .replace(/\bPp\./g, "polgári perrendtartás")
    .replace(/\bBt\./g, "betéti társaság")
    .replace(/\bKft\./g, "korlátolt felelősségű társaság")
    .replace(/\bkft\./g, "korlátolt felelősségű társaság")
    .replace(/\bZrt\./g, "zártkörűen működő részvénytársaság")
    .replace(/\bBtk\./g, "büntető törvénykönyv")
    .replace(/\bPtk\./g, "polgári törvénykönyv")
    .replace(/\s+/g, " ")
    .trim();
}

function buildSpeechText(topic) {
  const concepts = topic.terms
    .map(([term, definition]) => `${normalizeSpeechText(term)}: ${normalizeSpeechText(definition)}`)
    .join(". ");
  const details = topic.details.map(normalizeSpeechText).join(" ");
  const examples = topic.examples.map((example) => `Példa: ${normalizeSpeechText(example)}`).join(" ");
  const highlights = [
    ...topic.rules.slice(0, 2),
    topic.summary
  ]
    .map((item) => `Vizsgán kiemelendő: ${normalizeSpeechText(item)}`)
    .join(" ");

  return normalizeSpeechText(
    `${topic.number}. tétel. ${topic.title}. Bevezetés. ${topic.intro} Fogalmak. ${concepts}. Részletes magyarázat. ${details} Példák. ${examples} ${highlights} Összefoglalás. ${topic.summary}`
  );
}

function buildTopic(topic) {
  const id = `${String(topic.number).padStart(2, "0")}-${slugify(topic.title)}`;
  const kidolgozas = {
    rovidBevezetes: topic.intro,
    fogalmak: topic.terms.map(([term, definition]) => ({ term, definition })),
    reszletesMagyarazat: topic.details,
    fontosSzabalyok: topic.rules,
    vizsganElmondhatoOsszefoglalo: topic.summary
  };

  return {
    id,
    number: topic.number,
    title: topic.title,
    category: topic.category,
    kidolgozas,
    speechText: buildSpeechText(topic),
    flashcards: buildFlashcards(topic),
    tasks: buildTasks(topic),
    questions: buildQuestions(topic),
    source: topic
  };
}

function toExamTopic(topic) {
  const source = topic.source;
  const tasks = topic.tasks;
  const appTasks = tasks.map((task) => ({ ...task }));

  appTasks.trueFalse = [
    {
      statement: tasks[0].question.replace("Igaz vagy hamis? ", ""),
      answer: true,
      explanation: tasks[0].solution
    },
    {
      statement: "A tétel megértéséhez elegendő a fogalmak bemagolása, példák és szabályok nélkül.",
      answer: false,
      explanation: "Hamis. Vizsgán a fogalmakat szabályokkal, magyarázattal és példákkal együtt kell használni."
    }
  ];
  appTasks.matching = source.terms.map(([left, right]) => ({ left, right }));
  appTasks.shortAnswer = [
    {
      question: tasks[1].question,
      solution: tasks[1].solution
    },
    {
      question: tasks[2].question,
      solution: tasks[2].solution
    }
  ];
  appTasks.fillIn = [
    {
      sentence: tasks[4].question,
      answer: source.terms[0][0],
      solution: tasks[4].solution
    }
  ];
  appTasks.caseStudy = [
    {
      case: source.examples[0],
      question: "Melyik fogalmat és szabályt alkalmaznád az eset megoldására?",
      solution: tasks[3].solution
    }
  ];

  return {
    id: topic.id,
    number: topic.number,
    title: topic.title,
    category: topic.category,
    note: topic.category,
    kidolgozas: topic.kidolgozas,
    intro: topic.kidolgozas.rovidBevezetes,
    concepts: topic.kidolgozas.fogalmak,
    detailed: topic.kidolgozas.reszletesMagyarazat,
    rules: topic.kidolgozas.fontosSzabalyok,
    examples: source.examples,
    highlights: [
      source.rules[0],
      source.rules[1],
      source.summary
    ],
    summary: topic.kidolgozas.vizsganElmondhatoOsszefoglalo,
    speechText: topic.speechText,
    flashcards: topic.flashcards,
    originalTasks: tasks,
    tasks: appTasks,
    questions: topic.questions,
    questionSet: {
      short: topic.questions.short,
      multipleChoice: topic.questions.multipleChoice,
      essay: topic.questions.essay,
      oralSimulation: topic.questions.oralSimulation
    }
  };
}

const tetelek = sourceTopics.map(buildTopic);

window.tetelek = tetelek;
window.EXAM_TOPICS = tetelek.map(toExamTopic);


/* === BŐVÍTETT TANANYAG GENERÁTOR – ChatGPT által hozzáadva ===
   Cél: minden tétel hosszabb kidolgozást, sok tanulókártyát,
   párosítós feladatot és feleletválasztós kérdést kapjon. */
(function enhanceExamTopics() {
  if (!Array.isArray(window.EXAM_TOPICS)) return;

  const firstFiveDetails = {
    1: [
      "A keresetlevél postai érkezése a bírósági ügy indulásának egyik klasszikus esete. Ilyenkor nem az történik, hogy a bíró azonnal kézbe veszi az iratot, hanem először ügyviteli lépések sorozata következik. Ezek a lépések biztosítják, hogy az irat útja később visszakereshető, ellenőrizhető és bizonyítható legyen.",
      "A folyamat első pontja a postai küldemény átvétele. A kijelölt bírósági dolgozó átveszi a küldeményeket, ellenőrzi, hogy valóban a bíróságnak szólnak-e, és figyel arra is, hogy van-e sérülés, hiány vagy különleges jelzés a borítékon. A boríték nem mindig közömbös: határidő szempontjából fontos lehet, hogy mikor adták postára vagy mikor érkezett meg.",
      "A postabontás során a küldeményt felnyitják, de nem mindegy, hogyan. Ha a borítékon olyan adat van, amely a határidő megtartását bizonyítja, a borítékot az irathoz kell kapcsolni. Ez azért lényeges, mert egy perben akár azon is múlhat egy jog, hogy a keresetlevelet időben adták-e postára vagy időben érkezett-e meg.",
      "Ezután jön az érkeztetés. Az érkeztetés azt jelenti, hogy a beadvány beérkezésének tényét és idejét rögzítik. Ez történhet érkeztető bélyegzővel és elektronikus ügyviteli rendszerben is. A lényeg az, hogy pontosan látszódjon: mikor érkezett az irat a bíróságra.",
      "Az ügyintézőnek meg kell állapítania, hogy kezdőiratról vagy utóiratról van-e szó. Kezdőirat az, ami új ügyet indít, például egy keresetlevél. Utóirat az, ami már meglévő ügyhöz érkezik, például egy hiánypótlás, nyilatkozat vagy bizonyíték. Ez a különbség azért fontos, mert a kezdőiratból új ügyszám lesz, az utóiratot viszont meglévő ügyhöz kell kapcsolni.",
      "Ha a keresetlevél kezdőirat, akkor lajstromozni kell. A lajstromozás során az ügyet nyilvántartásba veszik, ügycsoportot és ügyszámot kap. Az ügyszám olyan, mint az ügy személyi igazolványa: később ennek alapján lehet megtalálni és kezelni az iratokat.",
      "A szignálás az ügy kiosztását jelenti. Ekkor dől el, hogy az ügy melyik bíróhoz vagy tanácshoz kerül. Fontos, hogy ez nem tetszőleges döntés, hanem az előre meghatározott ügyelosztási rend alapján történik. Ez védi a pártatlanságot és az átláthatóságot.",
      "Az ügyelosztási rend lényege, hogy előre rögzíti, milyen szabályok szerint kerülnek az ügyek az egyes bírókhoz. Például figyelembe vehető az ügytípus, az érkezési sorrend, a bíró munkaterhe vagy szakosodása. A cél, hogy ne lehessen önkényesen kiválasztani, ki tárgyalja az adott ügyet.",
      "Vizsgán érdemes hangsúlyozni, hogy ezek az ügyviteli lépések nem egyszerű irodai formalitások. A pontos postabontás, érkeztetés, lajstromozás és szignálás az eljárási garanciák része. Ha ezek hibásak, az határidőkkel, jogorvoslattal vagy az ügy szabályszerű intézésével kapcsolatban problémát okozhat.",
      "Óvodás nyelven: ha beérkezik egy fontos levél a bíróságra, azt először átveszik, felbontják, ráírják, mikor jött, adnak neki egy számot, majd eldöntik, melyik bíró foglalkozik vele. Olyan, mint amikor az óvónéni megkapja a rajzodat, ráírja a nevedet, beteszi a mappádba, és tudja, hova kell tenni.",
      "A jó feleletben sorrendben kell haladni: postai átvétel, postabontás, érkeztetés, annak eldöntése, hogy kezdőirat vagy utóirat, lajstromozás, ügyszám, majd szignálás. Ha ezt logikusan mondod el, a vizsgáztató látja, hogy nem bemagoltad, hanem érted az irat útját.",
      "Összefoglalva: a keresetlevél postai beérkezésekor a bírósági ügyvitel feladata, hogy az irat szabályszerűen bekerüljön a rendszerbe, pontosan nyilvántartsák, majd az ügyelosztási rend szerint eljáró bíróhoz kerüljön."
    ],
    2: [
      "A bírósági szervezet felépítése azt mutatja meg, milyen szinteken működik az igazságszolgáltatás Magyarországon. A lényeg nem az, hogy a felsőbb bíróság parancsol az alsóbb bírónak, hanem az, hogy az ügyek első fokon, másodfokon és kivételes jogorvoslati szinten rendezett rendszerben haladjanak.",
      "A legalacsonyabb, de nagyon fontos szint a járásbíróság. Ide tartozik a legtöbb mindennapi ügy elsőfokú elbírálása. Sok polgári, családjogi, kisebb büntető vagy szabálysértési jellegű ügy itt indul. A járásbíróság tehát az állampolgárhoz legközelebb álló bírósági szint.",
      "A törvényszék kétféle szerepet is betölthet. Egyrészt bizonyos súlyosabb vagy nagyobb jelentőségű ügyekben első fokon jár el. Másrészt másodfokú bíróságként elbírálhatja a járásbíróságok döntései elleni fellebbezéseket. Ezért a törvényszék egyszerre lehet elsőfokú és fellebbviteli fórum is.",
      "Az ítélőtábla főként fellebbviteli bíróság. Jellemzően olyan ügyeket bírál el másodfokon, amelyek első fokon a törvényszéken indultak. Feladata, hogy a fellebbezések alapján ellenőrizze az elsőfokú döntések jogszerűségét és megalapozottságát.",
      "A legfelsőbb bírói fórum a Kúria. A Kúria nem egyszerűen egy újabb fellebbezési szint minden ügyben, hanem különösen a jogegység biztosítása miatt fontos. Felülvizsgálati ügyekben, jogegységi kérdésekben és elvi jelentőségű döntésekben van kiemelt szerepe.",
      "A bírósági szervezethez kapcsolódóan fontos beszélni a bírói függetlenségről. A bíró az ítélkezési tevékenységében nem utasítható, csak a jogszabályoknak van alárendelve. Ez azt jelenti, hogy egy bírósági vezető sem mondhatja meg neki, milyen ítéletet hozzon egy konkrét ügyben.",
      "A szervezeti szintek mégis kapcsolatban állnak egymással. Ez a kapcsolat főleg a jogorvoslati rendszerben jelenik meg. Ha valaki nem ért egyet az elsőfokú döntéssel, meghatározott feltételek mellett fellebbezhet, és az ügy magasabb szintű bíróság elé kerülhet.",
      "Külön kell választani az ítélkezési és az igazgatási oldalt. Az ítélkezés maga a bírói döntéshozatal. Az igazgatás pedig a bíróság működésének megszervezése: ügyelosztás, munkaszervezés, vezetői feladatok, iratkezelés. Az igazgatás nem sértheti a bíró döntési függetlenségét.",
      "Vizsgán jó példa lehet: egy kisebb értékű polgári per járásbíróságon indul, fellebbezés esetén a törvényszék járhat el másodfokon. Egy nagyobb jelentőségű ügy viszont első fokon törvényszéken indulhat, és fellebbezés esetén ítélőtáblára kerülhet.",
      "Óvodás nyelven: a bíróság olyan, mint egy többemeletes ház. Az első emeleten kezdődik sok ügy, ha valaki vitatja a döntést, feljebb lehet menni egy másik emeletre. Legfelül van a Kúria, amely arra is figyel, hogy a szabályokat mindenhol hasonlóan értsék.",
      "A jó felelet sorrendje: járásbíróság, törvényszék, ítélőtábla, Kúria, majd bírói függetlenség és jogorvoslat. Ezzel világosan bemutatod a szervezetet és azt is, miért van több bírósági szint.",
      "Összefoglalva: a bírósági szervezet többszintű rendszer, amely biztosítja az ügyek elsőfokú elbírálását, a jogorvoslatot és a jogegységet, miközben a bírák ítélkezési függetlensége alapvető garancia."
    ],
    3: [
      "Ez a tétel több ügyviteli fogalmat kapcsol össze: kiadmányozás, kézbesítés, iratok szerelése, csatolása, egyesítése és soron kívüli elintézés. Közös bennük, hogy mind a bírósági irat sorsát, hitelességét és gyors kezelhetőségét biztosítják.",
      "A kiadmányozás azt jelenti, hogy a bírósági irat hivatalos formában kiadásra kerül. Nem elég, hogy egy döntés megszületik; azt szabályszerűen alá kell írni, hitelesíteni kell, és olyan formában kell kiadni, hogy joghatás kiváltására alkalmas legyen.",
      "Kiadmányozásra csak arra jogosult személy jogosult. Ez azért fontos, mert a bírósági irat hivatalos dokumentum, amelyből jogok és kötelezettségek származhatnak. Ha az irat nem megfelelően van kiadmányozva, a címzett joggal kérdezheti, hogy az valóban hivatalos bírósági irat-e.",
      "A kézbesítés az irat eljuttatása a címzetthez. Ez lehet postai, elektronikus vagy más hivatalos mód. A kézbesítés azért kulcskérdés, mert határidők indulhatnak tőle: például fellebbezési határidő, hiánypótlási határidő vagy nyilatkozattételi határidő.",
      "Az iratok szerelése azt jelenti, hogy az ugyanazon ügyhöz tartozó iratokat rendezik, összekapcsolják, és az ügyiratban megfelelő helyre teszik. Ez az ügy áttekinthetőségét szolgálja. Ha nincs rend az iratok között, a bíró, ügyintéző és fél sem tudja pontosan követni az ügy állását.",
      "A csatolás enyhébb kapcsolatot jelent. Ilyenkor egy másik iratot vagy ügyiratot egy ügyhöz kapcsolnak, gyakran tájékozódás, bizonyítás vagy összehasonlítás céljából. A csatolt irat nem feltétlenül olvad bele végleg az ügybe.",
      "Az egyesítés erősebb joghatású. Több külön ügy közös eljárásban történő kezelése vagy elbírálása történhet meg, ha az ügyek között olyan kapcsolat van, amely ezt indokolja. Például azonos felek, hasonló tényállás vagy összefüggő jogvita esetén.",
      "A soron kívüli elintézés azt jelenti, hogy az ügyet a szokásos sorrendhez képest előrébb veszik. Ennek alapja lehet jogszabály, az ügy jellege, különösen sürgős érdek, kiskorú érdeke, személyi szabadságot érintő kérdés vagy vezetői intézkedés.",
      "Vizsgán fontos különbséget tenni: a kiadmányozás az irat hivatalossá tétele, a kézbesítés az irat címzetthez juttatása, a szerelés az iratok rendezése, a csatolás ideiglenes vagy kapcsolódó hozzákapcsolás, az egyesítés pedig ügyek közös kezelése.",
      "Óvodás nyelven: ha a bíróság ír egy levelet, először hivatalossá teszi, aztán elküldi annak, akinek szól. A papírokat rendben tartja egy mappában. Ha két mappa nagyon összetartozik, néha együtt kezeli őket. Ha valami nagyon sürgős, előreveszi.",
      "A jó feleletben ne csak felsorold a fogalmakat, hanem mindig mondd mellé a céljukat is. A cél a hitelesség, bizonyítható kézbesítés, áttekinthető iratanyag és indokolt esetben gyorsabb ügyintézés.",
      "Összefoglalva: ezek az ügyviteli szabályok azt szolgálják, hogy a bírósági iratok hivatalosan, ellenőrizhetően, rendezett formában és a szükséges gyorsasággal jussanak el a megfelelő helyre."
    ],
    4: [
      "A meghatalmazás lényege, hogy valaki más nevében járhat el. A bírósági eljárásban ez azért nagyon fontos, mert a képviselő nyilatkozatai és cselekményei közvetlenül a képviselt fél jogi helyzetére hatnak ki.",
      "A meghatalmazó az a személy, aki képviseleti jogot ad. A meghatalmazott az, aki ezt a jogot megkapja. A meghatalmazásban világosan szerepelnie kell, ki kinek ad jogot, milyen ügyben vagy milyen ügyekben, és milyen terjedelemben.",
      "Az általános meghatalmazás nem csak egyetlen konkrét ügyre szólhat, hanem ügyek szélesebb körére. Például egy gazdasági társaság adhat ügyvédjének olyan meghatalmazást, amely több hasonló perben vagy ügyben is képviseleti jogot biztosít.",
      "Az általános meghatalmazások jegyzéke a bíróság számára vezetett nyilvántartás. Ennek célja, hogy ne kelljen minden egyes ügyben újra és újra ugyanazt az általános meghatalmazást teljes terjedelemben vizsgálni, hanem a képviseleti jog gyorsabban ellenőrizhető legyen.",
      "A meghatalmazás formai követelményei azért fontosak, mert a bíróság csak szabályszerű képviseletet fogadhat el. A meghatalmazásnak általában tartalmaznia kell a felek adatait, az ügy vagy ügykör megjelölését, a képviseleti jog terjedelmét, a keltezést és az aláírást.",
      "Bizonyos esetekben tanúk, ügyvédi ellenjegyzés vagy teljes bizonyító erejű magánokirati forma is szükséges lehet. A formai szabályok célja, hogy biztos legyen: a meghatalmazást valóban a meghatalmazó adta, és tudta, mire jogosítja fel a képviselőt.",
      "Ha a meghatalmazás hiányos, a bíróság hiánypótlást rendelhet el. Például ha hiányzik az aláírás, nem egyértelmű a képviselet terjedelme, vagy nem látszik, pontosan melyik fél adott meghatalmazást. Ilyenkor a képviselő eljárása bizonytalanná válhat.",
      "Fontos megérteni, hogy a meghatalmazás nem puszta papír. Ez igazolja a képviseleti jogot. Ha nincs megfelelő meghatalmazás, a bíróság nem lehet biztos abban, hogy a képviselő jogosult nyilatkozni, fellebbezni, egyezséget kötni vagy más eljárási cselekményt tenni.",
      "Vizsgán érdemes külön mondatban kiemelni: az általános meghatalmazások jegyzéke ügyviteli egyszerűsítést szolgál, de nem szünteti meg annak szükségességét, hogy a képviseleti jog terjedelme egyértelmű és ellenőrizhető legyen.",
      "Óvodás nyelven: ha te nem tudsz bemenni valahova, megkéred anyukádat, hogy menjen helyetted. De kell egy papír, amin látszik, hogy tényleg megengedted neki. A bíróság is ezt nézi: tényleg jogosult-e valaki más helyett beszélni.",
      "A jó felelet felépítése: meghatalmazás fogalma, meghatalmazó és meghatalmazott, általános meghatalmazás jelentése, jegyzék célja, formai követelmények, hiányosság következménye.",
      "Összefoglalva: a meghatalmazás a képviseleti jog bizonyítéka, az általános meghatalmazások jegyzéke pedig ennek gyorsabb bírósági ellenőrzését segíti."
    ],
    5: [
      "Az iratbetekintés, másolatkészítés és felvilágosítás szabályai az eljárás átláthatóságát szolgálják. Egy félnek tudnia kell, milyen iratok vannak az ügyében, milyen nyilatkozatok érkeztek, és mire alapozza a bíróság az eljárást.",
      "Iratbetekintésre elsősorban az ügy felei, jogi képviselőik és más jogosult személyek tarthatnak igényt. A bíróságnak először ellenőriznie kell a jogosultságot, mert nem mindenki nézhet bele bármilyen ügy irataiba. Ez adatvédelmi és eljárási garancia is.",
      "Az iratbetekintés nem korlátlan. Vannak olyan iratok vagy adatok, amelyek megismerése korlátozható, például személyes adatok, minősített adatok, üzleti titok vagy más védett információ miatt. A bíróságnak egyensúlyt kell tartania az átláthatóság és az adatvédelem között.",
      "A másolatkészítés az iratbetekintéshez kapcsolódó jogosultság. Ha valaki jogosult megismerni az iratot, sok esetben másolatot is kérhet róla. A másolat lehet papíralapú vagy elektronikus, és előfordulhat, hogy díjat kell érte fizetni.",
      "A felvilágosítás azt jelenti, hogy a bíróság ügyviteli tájékoztatást adhat az ügy állásáról. Például megmondhatja, hogy érkezett-e irat, mikor lesz tárgyalás, vagy milyen határidő van folyamatban. De a felvilágosítás nem jelenthet jogi tanácsadást.",
      "Fontos, hogy a bírósági dolgozó nem mondhatja meg a félnek, milyen nyilatkozatot tegyen vagy hogyan nyerheti meg a pert. Tájékoztatást adhat az ügyviteli adatokról, de nem veheti át az ügyvéd vagy jogi tanácsadó szerepét.",
      "A tárgyalási jegyzék olyan nyilvántartás, amely a kitűzött tárgyalásokat tartalmazza. Szerepelhet benne a tárgyalás időpontja, helye, az ügy száma, az eljáró bíró vagy tanács, valamint az ügy megnevezése. Ez segíti a bíróság napi működését és az ügyfelek tájékozódását.",
      "A tárgyalási jegyzéknek pontosnak és naprakésznek kell lennie. Ha a tárgyalás időpontja változik, vagy az ügy elmarad, azt kezelni kell. A tárgyalási jegyzék alapján lehet megszervezni, ki, mikor, melyik tárgyalóteremben jelenjen meg.",
      "Vizsgán hangsúlyozni kell, hogy az iratbetekintés joga az eljárási jogok gyakorlásának előfeltétele. Ha a fél nem ismeri az iratokat, nem tud megfelelően nyilatkozni, bizonyítani vagy jogorvoslatot benyújtani.",
      "Óvodás nyelven: ha van egy nagy mappa az ügyedről, akkor az nézhet bele, akinek köze van hozzá. Kérhet róla másolatot is, de idegenek nem lapozgathatják csak úgy. A tárgyalási jegyzék pedig olyan, mint egy órarend: megmutatja, mikor melyik ügy következik.",
      "A jó felelet szerkezete: iratbetekintés jogosultjai, korlátai, másolatkészítés, felvilágosítás határai, tárgyalási jegyzék fogalma és tartalma. Ha ezt példával mondod el, könnyen érthető lesz.",
      "Összefoglalva: az iratbetekintés és másolatkészítés az eljárás átláthatóságát, a felvilágosítás az ügyfelek tájékozódását, a tárgyalási jegyzék pedig a bíróság szervezett működését biztosítja."
    ]
  };

  function term(topic, index) {
    return (topic.concepts && topic.concepts[index]) || { term: "alapfogalom", definition: "a tétel egyik alapvető fogalma" };
  }

  function makeGenericDetails(topic) {
    const a = term(topic, 0), b = term(topic, 1), c = term(topic, 2), d = term(topic, 3);
    const rule1 = topic.rules?.[0] || "A tételhez tartozó szabályokat mindig a fogalmakból kiindulva kell bemutatni.";
    const rule2 = topic.rules?.[1] || "Vizsgán a szabály mellé példát is érdemes mondani.";
    const example = topic.examples?.[0] || "A tétel mindennapi példával is jól szemléltethető.";
    return [
      `A(z) ${topic.title} című tétel lényege, hogy megmutassa az adott jogintézmény helyét a jogrendszerben. Vizsgán nem elég csak felsorolni a szavakat: azt is el kell mondani, hogy a fogalmak mire valók, milyen helyzetben használjuk őket, és milyen következményeik vannak.`,
      `Elsőként érdemes a fő fogalmat tisztázni: ${a.term}. Ez röviden azt jelenti, hogy ${a.definition} A felelet elején azért kell ezzel kezdeni, mert a vizsgáztató ebből látja, hogy érted a tétel alapját.`,
      `A második fontos elem a(z) ${b.term}. Ennek magyarázata: ${b.definition} Ezt érdemes összekapcsolni az első fogalommal, mert a jó vizsgaválasz mindig kapcsolatokban gondolkodik, nem különálló mondatokat sorol.`,
      `A harmadik fogalom a(z) ${c.term}, amelynek jelentése: ${c.definition} Ezt úgy lehet könnyen megjegyezni, hogy mindig azt kérdezed: milyen jogi helyzetet rendez, milyen problémára ad választ, és kinek a jogát vagy kötelezettségét érinti.`,
      `A negyedik fogalom a(z) ${d.term}. Ennek szerepe: ${d.definition} Ez a fogalom gyakran azért fontos, mert segít elválasztani a hasonló, de nem azonos jogi helyzeteket egymástól.`,
      `A tétel egyik legfontosabb szabálya: ${rule1} Ezt vizsgán külön mondatként is ki lehet emelni, mert a szabály adja meg azt a jogi keretet, amelyen belül a példákat értelmezni kell.`,
      `A másik lényeges szabály: ${rule2} Itt nem az a cél, hogy szó szerint bemagold, hanem hogy értsd, milyen következménye van annak, ha ezt a szabályt alkalmazzuk vagy megsértjük.`,
      `Gyakorlati példával így lehet szemléltetni: ${example} A példát mindig kapcsold vissza a fogalmakhoz, mert ettől lesz a válasz vizsgán erősebb és kevésbé tankönyvszagú.`,
      `Óvodás nyelven: ez a tétel arról szól, hogy van egy szabályos rend, amely megmondja, ki mit tehet, kinek mire van joga, és mi történik akkor, ha valaki nem úgy viselkedik, ahogy kellene. Úgy képzeld el, mint egy játék szabályait: ha mindenki betartja, működik a játék; ha valaki megszegi, következménye lesz.`,
      `Vizsgán jó módszer a következő sorrend: először mondd el a fogalmat, utána a szabályt, majd magyarázd meg egyszerűen, végül mondj példát. Így a feleleted nem ugrál, hanem logikus és könnyen követhető lesz.`,
      `Kiemelendő, hogy a tétel nem önmagában áll. Kapcsolódhat eljárási, anyagi jogi, szervezeti vagy felelősségi kérdésekhez is. Ezért ha tudsz, utalj arra, hogy a szabály milyen más témához kapcsolódik.`,
      `Összefoglalva: a(z) ${topic.title} tételt akkor tudod jól elmondani, ha a fogalmakat, szabályokat, példákat és következményeket egy folyamatként mutatod be. A cél egy 8 perces, érthető, vizsgán is elmondható magyarázat.`
    ];
  }

  function makeFlashcards(topic) {
    const cards = [];
    cards.push({ question: `Mi a ${topic.number}. tétel címe?`, answer: topic.title });
    cards.push({ question: `Mi a tétel lényege egy mondatban?`, answer: topic.summary });
    (topic.concepts || []).forEach((item) => {
      cards.push({ question: `Mit jelent: ${item.term}?`, answer: item.definition });
      cards.push({ question: `Hogyan magyaráznád el óvodás nyelven ezt: ${item.term}?`, answer: `${item.term} leegyszerűsítve: ${item.definition}` });
    });
    (topic.rules || []).forEach((rule, index) => cards.push({ question: `Mondj egy fontos szabályt (${index + 1})!`, answer: rule }));
    (topic.examples || []).forEach((ex) => cards.push({ question: "Milyen példával tudod szemléltetni?", answer: ex }));
    cards.push({ question: "Milyen sorrendben érdemes felelni?", answer: "Fogalom → szabály → részletes magyarázat → példa → vizsgamondat → összefoglalás." });
    cards.push({ question: "Mitől lesz 8 perces a felelet?", answer: "Attól, hogy nem csak definíciót mondasz, hanem elmagyarázod a célját, szabályait, példáit és következményeit is." });
    cards.push({ question: "Mit ne csinálj vizsgán?", answer: "Ne csak felsorolást mondj magyarázat nélkül; minden fogalomhoz adj értelmezést és példát." });
    while (cards.length < 20) {
      const base = topic.concepts[cards.length % topic.concepts.length];
      cards.push({ question: `Ismétlőkártya: miért fontos a(z) ${base.term}?`, answer: `${base.term} azért fontos, mert a tétel értelmezéséhez kapcsolódik: ${base.definition}` });
    }
    return cards.slice(0, 22);
  }

  function makeMultipleChoice(topic, total) {
    const concepts = topic.concepts || [];
    const rules = topic.rules || [];
    const mc = [];
    concepts.forEach((item, idx) => {
      mc.push({
        question: `Mit jelent a(z) ${item.term}?`,
        options: [item.definition, "A jogszabályok teljes mellőzését", "Egy kizárólag politikai fogalmat", "Olyan helyzetet, amelynek nincs jogi jelentősége"],
        answerIndex: 0,
        explanation: `A(z) ${item.term} helyes jelentése: ${item.definition}`
      });
      mc.push({
        question: `Melyik fogalomhoz kapcsolódik ez: ${item.definition}`,
        options: [item.term, concepts[(idx + 1) % concepts.length].term, "Jogalap nélküli büntetés", "Közbeszerzési ellenőrzés"],
        answerIndex: 0,
        explanation: `A meghatározás a(z) ${item.term} fogalomhoz tartozik.`
      });
    });
    rules.forEach((rule) => {
      mc.push({
        question: "Melyik állítás helyes a tétellel kapcsolatban?",
        options: [rule, "A formai szabályoknak soha nincs jelentősége.", "A jogi fogalmakat példák nélkül kell bemagolni.", "A felek jogai és kötelezettségei nem számítanak."],
        answerIndex: 0,
        explanation: "Ez a tétel egyik kiemelt szabálya, ezért vizsgán külön is elmondható."
      });
    });
    mc.push(
      { question: "Mi a jó vizsgaválasz alapfelépítése?", options: ["Fogalom, szabály, magyarázat, példa, összegzés", "Csak definíciók felsorolása", "Csak saját vélemény", "Csak törvényszámok magyarázat nélkül"], answerIndex: 0, explanation: "A jó felelet logikus és példával alátámasztott." },
      { question: "Miért fontos a gyakorlati példa?", options: ["Mert bizonyítja, hogy érted a szabály alkalmazását", "Mert helyettesíti a fogalmat", "Mert nem kell szabályt mondani", "Mert a jogi következmények nem fontosak"], answerIndex: 0, explanation: "A példa a szabály alkalmazását teszi érthetővé." },
      { question: "Mit jelent az, hogy vizsgán kiemelendő mondat?", options: ["Olyan tömör mondat, amely a tétel lényegét adja vissza", "Egy vicces megjegyzés", "Olyan rész, amit nem kell tudni", "Csak latin kifejezés"], answerIndex: 0, explanation: "A kiemelendő mondat segít erős zárást vagy átvezetést adni." }
    );
    while (mc.length < total) {
      const item = concepts[mc.length % concepts.length];
      mc.push({
        question: `Melyik válasz illik legjobban a(z) ${topic.title} témához?`,
        options: [item.term, "Idegenrendészeti vízum", "Közlekedési menetrend", "Sportegyesületi taktika"],
        answerIndex: 0,
        explanation: `A(z) ${item.term} közvetlenül ehhez a tételhez tartozó fogalom.`
      });
    }
    return mc.slice(0, total);
  }

  function makeMatching(topic, total) {
    const pairs = [];
    (topic.concepts || []).forEach((item) => pairs.push({ left: item.term, right: item.definition }));
    (topic.rules || []).forEach((rule, index) => pairs.push({ left: `Fontos szabály ${index + 1}`, right: rule }));
    pairs.push(
      { left: "Vizsgapélda", right: topic.examples?.[0] || "A tételhez kapcsolódó gyakorlati eset." },
      { left: "Jó feleleti sorrend", right: "Fogalom → szabály → magyarázat → példa → összefoglalás." },
      { left: "Óvodás magyarázat", right: "A bonyolult jogi lényeget nagyon egyszerű, mindennapi nyelven mondjuk el." }
    );
    while (pairs.length < total) {
      const item = topic.concepts[pairs.length % topic.concepts.length];
      pairs.push({ left: `${item.term} szerepe`, right: `A tételben ezt így kell magyarázni: ${item.definition}` });
    }
    return pairs.slice(0, total);
  }

  function makeTasks(topic) {
    const mc = makeMultipleChoice(topic, 20);
    return {
      trueFalse: [
        ...(topic.rules || []).map((rule) => ({ statement: rule, answer: true, explanation: `Igaz, mert ez a tétel egyik alapvető szabálya: ${rule}` })),
        { statement: "A vizsgán elég a fogalmakat magyarázat és példa nélkül felsorolni.", answer: false, explanation: "Hamis. A jó felelet fogalmat, szabályt, magyarázatot és példát is tartalmaz." },
        { statement: "A gyakorlati példa segíthet megmutatni, hogy érted a tételt.", answer: true, explanation: "Igaz. A példa az alkalmazást mutatja meg." },
        { statement: "A tétel összefoglalása teljesen felesleges.", answer: false, explanation: "Hamis. Az összefoglalás erős lezárást ad a szóbeli feleletnek." }
      ],
      matching: makeMatching(topic, 14),
      multipleChoice: mc,
      shortAnswer: [
        { question: `Magyarázd el röviden a tétel lényegét: ${topic.title}!`, solution: topic.summary },
        { question: `Mit jelent ez a fogalom: ${term(topic,0).term}?`, solution: term(topic,0).definition },
        { question: `Miért fontos ez a szabály: ${topic.rules?.[0] || "a tétel alapvető szabálya"}?`, solution: "Azért fontos, mert ez mutatja meg, hogyan kell a tételt a gyakorlatban alkalmazni." },
        { question: "Hogyan kezdenéd a szóbeli feleletet?", solution: `A feleletet a tétel fogalmával kezdeném: ${topic.title}, majd bemutatnám a fogalmakat, szabályokat és példákat.` },
        { question: "Mondj egy vizsgán használható példát!", solution: topic.examples?.[0] || "A tételhez kapcsolódó gyakorlati példát kell mondani." }
      ],
      fillIn: [
        { sentence: `A(z) ________ a ${topic.number}. tétel egyik kulcsfogalma.`, answer: term(topic,0).term, solution: term(topic,0).definition },
        { sentence: `Vizsgán a fogalom után mindig érdemes ________ is mondani.`, answer: "példát", solution: "A példa bizonyítja, hogy nem csak bemagoltad az anyagot." },
        { sentence: `A jó felelet sorrendje: fogalom, szabály, magyarázat, példa és ________.`, answer: "összefoglalás", solution: "Az összefoglalás lezárja a választ." },
        { sentence: `A tételhez kapcsolódó egyik szabály: ________.`, answer: topic.rules?.[0] || "fontos szabály", solution: topic.rules?.[0] || "A tétel szabályát kell beírni." },
        { sentence: `Óvodás nyelven a jogi fogalmat ________ kell elmagyarázni.`, answer: "egyszerűen", solution: "A lényeg, hogy hétköznapi példával érthető legyen." }
      ],
      caseStudy: [
        { case: topic.examples?.[0] || "Egy gyakorlati jogi helyzetben alkalmazni kell a tétel szabályait.", question: "Melyik fogalommal kezdenéd az eset megoldását?", solution: `A megoldást a(z) ${term(topic,0).term} fogalmával kezdeném, mert: ${term(topic,0).definition}` },
        { case: `A vizsgán a tanár ezt kérdezi: „Magyarázza el egyszerűen: ${topic.title}!”`, question: "Hogyan válaszolnál 3-4 mondatban?", solution: `Először megnevezném a fő fogalmakat, majd elmondanám: ${topic.summary}` },
        { case: "Egy hallgató csak felsorolja a fogalmakat, de nem mond példát.", question: "Mi hiányzik a válaszából?", solution: "Hiányzik a részletes magyarázat, a gyakorlati példa és a vizsgán kiemelendő összefoglaló." }
      ]
    };
  }

  function makeQuestionSet(topic) {
    const short = [
      `Mi a ${topic.number}. tétel címe?`,
      `Mi a tétel központi gondolata?`,
      `Mit jelent a(z) ${term(topic,0).term}?`,
      `Mit jelent a(z) ${term(topic,1).term}?`,
      `Mit jelent a(z) ${term(topic,2).term}?`,
      `Mit jelent a(z) ${term(topic,3).term}?`,
      `Melyik szabályt emelnéd ki elsőként?`,
      `Milyen példával magyaráznád el?`,
      `Hogyan magyaráznád el óvodás nyelven?`,
      `Miért fontos a tétel gyakorlati szempontból?`,
      `Milyen jogkövetkezmény vagy eljárási jelentőség kapcsolódik hozzá?`,
      `Milyen sorrendben felelnél?`,
      `Mi lehet tipikus vizsgáztatói kérdés ebből?`,
      `Mi a legfontosabb különbség a hasonló fogalmak között?`,
      `Hogyan zárnád le a feleletet egy erős mondattal?`
    ];
    return {
      short,
      multipleChoice: makeMultipleChoice(topic, 20),
      matching: makeMatching(topic, 10),
      essay: [
        `Fejtse ki részletesen a következő tételt: ${topic.title}!`,
        `Mutassa be a tétel alapfogalmait, szabályait és gyakorlati jelentőségét!`,
        `Magyarázza el a tételt úgy, hogy példával is szemlélteti!`,
        `Hasonlítsa össze a tételhez tartozó kulcsfogalmakat!`,
        `Foglalja össze, mit kell ebből a tételből vizsgán biztosan elmondani!`
      ],
      examSituations: [
        { situation: `A vizsgáztató azt mondja: „Kezdje a fogalmakkal: ${topic.title}.”`, expected: `Kezdd a(z) ${term(topic,0).term} fogalmával, majd haladj a többi fogalom és a szabályok felé.` },
        { situation: "A vizsgáztató példát kér.", expected: topic.examples?.[0] || "Mondj egy egyszerű, hétköznapi példát a szabály alkalmazására." },
        { situation: "A vizsgáztató azt kéri, foglald össze egy percben.", expected: topic.summary }
      ],
      oralSimulation: {
        scenario: `Szóbeli vizsga: húzott tétel – ${topic.title}`,
        prompts: [
          "Kezdje a tétel rövid meghatározásával!",
          "Sorolja fel és magyarázza meg a legfontosabb fogalmakat!",
          "Mondjon legalább két szabályt és egy gyakorlati példát!",
          "Zárja le a feleletet egy rövid összefoglalással!"
        ],
        evaluation: "A jó válasz akkor erős, ha nem csak felsorol, hanem magyaráz, példát mond, és a végén röviden összefoglalja a tétel lényegét."
      }
    };
  }

  window.EXAM_TOPICS = window.EXAM_TOPICS.map((topic) => {
    const detailed = firstFiveDetails[topic.number] || makeGenericDetails(topic);
    const flashcards = makeFlashcards(topic);
    const tasks = makeTasks(topic);
    const questionSet = makeQuestionSet(topic);
    const highlights = [
      ...(topic.rules || []).slice(0, 4),
      "Vizsgán mindig fogalommal kezdj, utána szabályt, magyarázatot és példát mondj.",
      topic.summary
    ];
    const speechText = [
      `${topic.number}. tétel. ${topic.title}.`,
      topic.intro,
      ...detailed,
      ...(topic.rules || []),
      ...(topic.examples || []),
      topic.summary
    ].join(" ");
    return {
      ...topic,
      detailed,
      flashcards,
      tasks,
      questionSet,
      highlights,
      speechText,
      kidolgozas: {
        ...(topic.kidolgozas || {}),
        reszletesMagyarazat: detailed,
        fontosSzabalyok: topic.rules || [],
        vizsganElmondhatoOsszefoglalo: topic.summary
      }
    };
  });
})();

/* === 8 PERCES BESZÉLŐ ANYAG + CSAK FELELETVÁLASZTÓS GYAKORLÁS – ChatGPT bővítés === */
(function makeEightMinuteSpeechAndOnlyMc() {
  if (!Array.isArray(window.EXAM_TOPICS)) return;

  function safe(value, fallback) {
    return value == null || value === "" ? fallback : value;
  }

  function concept(topic, index) {
    const fallback = { term: "alapfogalom", definition: "a tételhez tartozó fontos jogi fogalom" };
    return (topic.concepts && topic.concepts[index % topic.concepts.length]) || fallback;
  }

  function rule(topic, index) {
    const rules = topic.rules || [];
    return rules[index % Math.max(rules.length, 1)] || "A tételt mindig fogalommal, szabállyal, magyarázattal és példával kell bemutatni.";
  }

  function example(topic) {
    return (topic.examples && topic.examples[0]) || "Egy egyszerű gyakorlati helyzetben a tétel szabályait kell felismerni és alkalmazni.";
  }

  function introSentence(topic) {
    return safe(topic.intro, `${topic.title} olyan jogi téma, amelynél először a fogalmat kell tisztázni, majd a szabályokat és a gyakorlati jelentőséget kell bemutatni.`);
  }

  function buildEightMinuteDetails(topic) {
    const c0 = concept(topic, 0);
    const c1 = concept(topic, 1);
    const c2 = concept(topic, 2);
    const c3 = concept(topic, 3);
    const r0 = rule(topic, 0);
    const r1 = rule(topic, 1);
    const r2 = rule(topic, 2);
    const r3 = rule(topic, 3);
    const ex = example(topic);
    const title = topic.title;

    return [
      `Bevezetésként azt mondanám, hogy a(z) „${title}” tétel lényege nem pusztán néhány fogalom bemagolása, hanem annak megértése, hogy az adott jogintézmény vagy eljárási szabály miért fontos a gyakorlatban. Vizsgán érdemes úgy kezdeni, hogy először kijelölöm a tétel helyét a jogrendszerben, majd elmagyarázom a kulcsfogalmakat, végül példával is megmutatom, hogyan működik a szabály a valós életben.`,
      introSentence(topic),
      `Az első fontos fogalom a(z) ${c0.term}. Ennek egyszerű jelentése: ${c0.definition}. Ezt azért kell kiemelni, mert a tétel további részei erre épülnek. Ha ezt a fogalmat nem mondjuk el pontosan, akkor a későbbi magyarázat is bizonytalan lesz. Vizsgán nem elég kimondani a fogalom nevét, hanem hozzá kell tenni, hogy milyen helyzetben van jelentősége és milyen jogkövetkezmény kapcsolódhat hozzá.`,
      `A második kulcsfogalom a(z) ${c1.term}. Ez röviden azt jelenti, hogy ${c1.definition}. A feleletben ezt össze lehet kapcsolni az előző fogalommal, mert a jogi tételek általában nem különálló szavakból állnak, hanem egymásra épülő szabályokból. Jó vizsgamondat lehet: „A tétel megértéséhez külön kell választani a fogalmi elemeket és azok gyakorlati következményét.”`,
      `A harmadik fontos elem a(z) ${c2.term}, amelynek jelentése: ${c2.definition}. Itt érdemes hangsúlyozni, hogy a jogban a pontos megnevezésnek jelentősége van. Egy eljárási vagy anyagi jogi fogalom más következményt válthat ki, ezért a vizsgán törekedni kell arra, hogy ne csak körülírjam, hanem szabatosan is használjam a kifejezéseket.`,
      `A negyedik lényeges fogalom a(z) ${c3.term}. Ezt így lehet egyszerűen megfogalmazni: ${c3.definition}. Ennél a pontnál már át lehet térni a szabályokra. A szabályok azt mutatják meg, hogy a fogalmak nem önmagukért vannak, hanem egy eljárási rendet, jogosultságot, kötelezettséget vagy jogkövetkezményt írnak le.`,
      `Az első kiemelendő szabály: ${r0}. Ezt vizsgán nem érdemes túl gyorsan átfutni, mert általában ez adja meg a tétel gerincét. A szabály után rögtön mondanék egy rövid magyarázatot: ez a rendelkezés azért fontos, mert a jogbiztonságot, az átláthatóságot és az érintettek jogainak érvényesülését szolgálja.`,
      `A második fontos szabály: ${r1}. Ezt úgy lehet jól elmagyarázni, hogy nem csak a szövegét mondom el, hanem azt is, mi történne, ha ez a szabály nem létezne. Ilyenkor az eljárás bizonytalanabb lenne, a felek vagy az érintettek nehezebben tudnák, hogy mit tehetnek, milyen határidővel vagy milyen formában kell eljárniuk.`,
      `A harmadik szabály: ${r2}. Itt érdemes kiemelni, hogy a jogi szabályok gyakran garanciális szerepet töltenek be. Garanciális szabály az, amely védi az eljárás tisztaságát, a felek jogait, a döntés ellenőrizhetőségét vagy a jogviszonyok biztonságát. Ha ezt a szót használod vizsgán, az általában erősebbé teszi a feleletet.`,
      `A negyedik szabály: ${r3}. Ezt össze lehet kapcsolni azzal, hogy a jog nem csak elméleti rendszer, hanem gyakorlati működési rend. Vagyis a szabály célja nem önmagában a bonyolítás, hanem az, hogy mindenki tudja, milyen jogai és kötelezettségei vannak, és az ügyek rendezett módon haladjanak.`,
      `Gyakorlati példaként ezt lehet mondani: ${ex} A példát mindig úgy érdemes beépíteni a feleletbe, hogy először megnevezed a helyzetet, utána megmondod, melyik fogalom kapcsolódik hozzá, végül levonod a jogi következtetést. Így a vizsgáztató látja, hogy nem csak bemagoltad az anyagot, hanem alkalmazni is tudod.`,
      `Ha a vizsgán kérdeznek, érdemes a válaszban visszatérni a tétel fő logikájához. A(z) „${title}” témánál a legfontosabb, hogy a fogalmak, szabályok és példák egymásra épüljenek. Nem jó, ha a felelet szétesik felsorolássá; sokkal jobb, ha minden mondat kapcsolódik az előzőhöz.`,
      `Óvodás nyelven úgy magyaráznám el, hogy itt arról van szó: van egy szabályos rend, amit követni kell. Ha valaki valamit intéz, dönt, kér, átad vagy nyilvántart, akkor nem össze-vissza csinálja, hanem előre meghatározott szabályok szerint. Ettől lesz igazságosabb, ellenőrizhetőbb és biztonságosabb a helyzet.`,
      `Vizsgán nagyon hasznos mondat lehet: „A tétel jelentősége abban áll, hogy a jogi fogalmakhoz konkrét eljárási vagy anyagi jogi következmények kapcsolódnak.” Ez azt mutatja, hogy érted: a jogban a fogalom nem dísz, hanem a döntés vagy az eljárás alapja.`,
      `A felelet közepén érdemes röviden rendszerezni az elmondottakat. Mondhatod például: „Eddig bemutattam a fogalmakat, most pedig áttérek arra, hogy ezek milyen szabályokban és gyakorlati helyzetekben jelennek meg.” Ez segít abban, hogy a válaszod ne legyen kapkodó, hanem vizsgaszerűen felépített.`,
      `A jogi lényeg tehát az, hogy a(z) „${title}” nem önállóan, üresen áll, hanem kapcsolódik az eljárás rendjéhez, a jogosultságok gyakorlásához, a kötelezettségek teljesítéséhez és a jogkövetkezményekhez. Ezért kell a tételt mindig összefüggésben magyarázni.`,
      `A végén összefoglalásként ezt mondanám: ${safe(topic.summary, `A tétel lényege, hogy a kapcsolódó fogalmakat és szabályokat érthetően, példával együtt kell bemutatni.`)} Ezzel a lezárással kerek lesz a felelet, mert visszakapcsol a bevezetéshez, és egy mondatban megadja a tétel lényegét.`,
      `Gyors vizsgavázlatként így építeném fel a 8 perces választ: 1. a tétel helye és jelentősége; 2. a négy fő fogalom; 3. a legfontosabb szabályok; 4. gyakorlati példa; 5. óvodás nyelvű magyarázat; 6. vizsgán mondható összefoglalás. Ha ezt a sorrendet tartod, akkor a feleleted hosszú, érthető és logikus lesz.`
    ];
  }

  function makeOptionSet(correct, wrong1, wrong2, wrong3, answerIndex) {
    const options = [wrong1, wrong2, wrong3, correct];
    const wanted = Number.isInteger(answerIndex) ? answerIndex : 0;
    const current = 3;
    const temp = options[wanted];
    options[wanted] = options[current];
    options[current] = temp;
    return { options, answerIndex: wanted };
  }

  function mc(question, correct, explanation, wrongs, answerIndex) {
    const baseWrongs = wrongs && wrongs.length >= 3 ? wrongs : [
      "Nem kapcsolódik közvetlenül a tétel lényegéhez.",
      "Csak hétköznapi vélemény, jogi tartalom nélkül.",
      "Az ellenkezőjét állítja a helyes szabálynak."
    ];
    const set = makeOptionSet(correct, baseWrongs[0], baseWrongs[1], baseWrongs[2], answerIndex);
    return { question, options: set.options, answerIndex: set.answerIndex, explanation };
  }

  function buildLotsOfMc(topic) {
    const title = topic.title;
    const concepts = topic.concepts && topic.concepts.length ? topic.concepts : [
      { term: "alapfogalom", definition: "a tételhez tartozó kulcsfogalom" }
    ];
    const rules = topic.rules && topic.rules.length ? topic.rules : ["A tételt fogalommal, szabállyal, példával és összegzéssel kell bemutatni."];
    const items = [];

    concepts.forEach((c, i) => {
      items.push(mc(
        `Mit jelent a(z) „${c.term}” fogalma?`,
        c.definition,
        `A(z) ${c.term} helyes magyarázata: ${c.definition}`,
        ["A tételhez nem tartozó, pusztán hétköznapi kifejezés.", "Olyan szabály, amelynek nincs jogi következménye.", "Kizárólag büntetés-végrehajtási technikai adat."],
        i % 4
      ));
      items.push(mc(
        `Melyik fogalomhoz tartozik ez a meghatározás: „${c.definition}”?`,
        c.term,
        `Ez a meghatározás a(z) ${c.term} fogalomhoz tartozik.`,
        [concepts[(i + 1) % concepts.length].term || "másik fogalom", "általános panasz", "nem jogi szakkifejezés"],
        (i + 1) % 4
      ));
      items.push(mc(
        `Miért fontos a(z) „${c.term}” a(z) „${title}” tételnél?`,
        "Mert a tétel egyik alapfogalma, amelyre a magyarázat épül.",
        "A kulcsfogalmak pontos ismerete nélkül a tétel nem fejthető ki jól.",
        ["Mert csak díszítő kifejezés, vizsgán nem kell tudni.", "Mert kizárólag történelmi érdekesség.", "Mert mindig ugyanazt jelenti, mint bármelyik másik fogalom."],
        (i + 2) % 4
      ));
    });

    rules.forEach((r, i) => {
      items.push(mc(
        "Melyik állítás felel meg leginkább a tétel egyik fontos szabályának?",
        r,
        "Ez a tételhez tartozó kiemelt szabály, ezért vizsgán is elmondható.",
        ["A jogi szabályokat nem kell követni, ha kényelmetlenek.", "A fogalmakat mindig példa nélkül kell bemagolni.", "A felek jogai és kötelezettségei soha nem számítanak."],
        i % 4
      ));
      items.push(mc(
        "Mit kell tenni egy fontos szabály elmondása után a szóbeli vizsgán?",
        "Röviden meg kell magyarázni és példával kell alátámasztani.",
        "Így látszik, hogy nem csak bemagoltad, hanem érted is a szabályt.",
        ["Azonnal másik tételre kell ugrani.", "Nem szabad példát mondani.", "Csak annyit kell mondani, hogy ez jogszabály."],
        (i + 1) % 4
      ));
    });

    const general = [
      ["Mi a jó 8 perces felelet alapfelépítése?", "Bevezetés, fogalmak, szabályok, magyarázat, példa, összefoglalás.", "A jó felelet logikus sorrendben épül fel."],
      ["Miért kell példát mondani a tételhez?", "Mert a példa bizonyítja, hogy a szabályt alkalmazni is tudod.", "A gyakorlati példa erősíti a vizsgaválaszt."],
      ["Mi a legnagyobb hiba szóbeli feleletnél?", "Ha csak felsorolod a fogalmakat, de nem magyarázod meg őket.", "A felsorolás önmagában kevés egy jó szóbeli felelethez."],
      ["Mit jelent az, hogy vizsgán kiemelendő mondat?", "Olyan tömör mondat, amely a tétel lényegét pontosan összefoglalja.", "Ezzel erős lezárást lehet adni a válasznak."],
      ["Hogyan kell óvodás nyelven magyarázni egy jogi tételt?", "Egyszerű hétköznapi példával, bonyolult szavak nélkül.", "Ez segít megérteni a jogi lényeget."],
      ["Mire kell figyelni a fogalmak használatánál?", "Pontosan kell használni őket, mert eltérő jogkövetkezmény kapcsolódhat hozzájuk.", "A jogban a fogalmak pontos jelentése fontos."],
      ["Mivel lehet jól lezárni a feleletet?", "Egy rövid összefoglalással, amely visszamondja a tétel lényegét.", "A lezárás kerek egésszé teszi a választ."],
      ["Mit mutat meg a jogi szabály gyakorlati jelentősége?", "Azt, hogy a szabály hogyan hat az érintettek jogaira és kötelezettségeire.", "A jogi szabály célja gyakorlati következményekben jelenik meg."],
      ["Mitől lesz vizsgaszerű a válasz?", "Attól, hogy rendszerezett, fogalmakra épül, szabályt és példát is tartalmaz.", "A vizsgaszerű válasz nem csapong, hanem felépített."],
      ["Miért hasznos a gyors vizsgavázlat?", "Mert segít tartani a sorrendet és nem kihagyni a fontos részeket.", "A vázlat biztonságot ad felelés közben."]
    ];
    general.forEach((g, i) => items.push(mc(g[0], g[1], g[2], ["Csak a definíciókat kell bemagolni.", "A példák vizsgán tilosak.", "Az összefoglaló mindig felesleges."], i % 4)));

    let n = 0;
    while (items.length < 80) {
      const c = concepts[n % concepts.length];
      const r = rules[n % rules.length];
      const variants = [
        mc(`Melyik válasz kapcsolódik legjobban ehhez a tételhez: „${title}”?`, c.term, `A(z) ${c.term} a tétel egyik kulcsfogalma.`, ["közlekedési menetrend", "sporttaktika", "éttermi ajánlat"], n % 4),
        mc(`Melyik mondat lenne jó vizsgamondat a(z) „${title}” tételnél?`, r, "Ez a tétel egyik szabálya vagy lényegi állítása.", ["A jogi fogalmaknak nincs jelentőségük.", "A vizsgán nem kell összefüggéseket mondani.", "A példák mindig félreviszik a választ."], (n + 1) % 4),
        mc(`Mi legyen a válaszban a(z) „${c.term}” után?`, "Magyarázat és gyakorlati példa.", "A fogalom után magyarázni és alkalmazni kell.", ["Teljes témaváltás.", "Csak egy dátum.", "Semmi, mert a fogalom önmagában elég."], (n + 2) % 4)
      ];
      items.push(variants[n % variants.length]);
      n += 1;
    }
    return items.slice(0, 80);
  }

  window.EXAM_TOPICS = window.EXAM_TOPICS.map((topic) => {
    const detailed = buildEightMinuteDetails(topic);
    const speechText = [
      `${topic.number}. tétel: ${topic.title}.`,
      ...detailed
    ].join("\n\n");
    const mc = buildLotsOfMc(topic);
    return {
      ...topic,
      detailed,
      speechText,
      highlights: [
        "A feleletet fogalommal kezdem, majd szabályt, magyarázatot és példát mondok.",
        "A vizsgán nem csak felsorolni kell, hanem összefüggően beszélni.",
        safe(topic.summary, "A tétel lényegét rövid összefoglalással zárom.")
      ],
      kidolgozas: {
        ...(topic.kidolgozas || {}),
        reszletesMagyarazat: detailed,
        vizsganElmondhatoOsszefoglalo: speechText
      },
      tasks: {
        multipleChoice: mc.slice(0, 60)
      },
      questionSet: {
        multipleChoice: mc
      },
      questions: {
        multipleChoice: mc
      }
    };
  });
})();
