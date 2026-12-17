// HablaYa core content: high-frequency Spanish (Spain) in frequency bands.
// Format per line: spanish | english | example (es) | example (en)
const BAND_TITLES = [
  "Núcleo: the 100 words you hear every minute",
  "Everyday life: people, time, places, core actions",
  "Home, town, food & routines",
  "Describing things, feelings, days & numbers",
  "Getting things done: errands, health, admin, directions",
  "Sounding natural: connectors, Spain slang, bar & social life",
  "Upper level: abstract ideas, opinions, nature & nuance"
];

const BANDS_RAW = [
`de|of, from|Soy de Irlanda.|I'm from Ireland.
que|that, what|Creo que sí.|I think so.
no|no, not|No pasa nada.|It's no big deal.
a|to, at|Voy a casa.|I'm going home.
el / la|the|La casa es grande.|The house is big.
y|and|Pan y agua.|Bread and water.
en|in, on, at|Estoy en casa.|I'm at home.
un / una|a, an, one|Un café, por favor.|A coffee, please.
ser|to be (identity, permanent)|Es muy simpática.|She's very nice.
estar|to be (state, location)|¿Dónde estás?|Where are you?
por|for, by, through|Gracias por todo.|Thanks for everything.
con|with|Café con leche.|Coffee with milk.
para|for, in order to|Es para ti.|It's for you.
lo|it, the (neuter)|Lo sé.|I know.
yo|I|Yo también.|Me too.
tú|you (informal)|¿Y tú?|And you?
él / ella|he / she|Ella vive aquí.|She lives here.
nosotros|we|Nosotros vamos mañana.|We're going tomorrow.
vosotros|you all (Spain)|¿Vosotros venís?|Are you guys coming?
ellos|they|Ellos ya lo saben.|They already know.
me|me, myself|Me gusta.|I like it.
te|you, yourself|Te quiero.|I love you.
se|himself, herself, oneself|Se llama Ana.|Her name is Ana.
le|to him, to her|Le digo la verdad.|I tell him the truth.
mi|my|Mi mujer habla muy bien.|My wife speaks very well.
tu|your|¿Es tu coche?|Is it your car?
su|his, her, their, your (formal)|Su casa es bonita.|Their house is pretty.
este / esta|this|Esta calle es nueva.|This street is new.
ese / esa|that|¿Qué es eso?|What's that?
qué|what|¿Qué quieres?|What do you want?
cómo|how|¿Cómo estás?|How are you?
dónde|where|¿Dónde está el baño?|Where's the bathroom?
cuándo|when (question)|¿Cuándo llegas?|When do you arrive?
por qué|why|¿Por qué no?|Why not?
porque|because|Porque estoy cansado.|Because I'm tired.
quién|who|¿Quién es?|Who is it?
cuánto|how much|¿Cuánto cuesta?|How much does it cost?
sí|yes|Sí, claro.|Yes, of course.
muy|very|Muy bien.|Very good.
más|more|Un poco más.|A bit more.
menos|less|Más o menos.|More or less.
bien|well, fine|Estoy bien.|I'm fine.
mal|bad, badly|Me siento mal.|I feel bad.
también|also, too|Ella también viene.|She's coming too.
tampoco|neither|Yo tampoco.|Me neither.
ya|already, now|Ya está.|Done. / That's it.
todavía|still, yet|Todavía no.|Not yet.
aquí|here|Ven aquí.|Come here.
allí|there|Está allí.|It's over there.
ahora|now|Ahora no puedo.|I can't right now.
hoy|today|Hoy hace calor.|It's hot today.
mañana|tomorrow, morning|Hasta mañana.|See you tomorrow.
ayer|yesterday|Ayer fui al médico.|Yesterday I went to the doctor.
siempre|always|Siempre llega tarde.|He's always late.
nunca|never|Nunca lo he visto.|I've never seen it.
pero|but|Quiero, pero no puedo.|I want to, but I can't.
o|or|¿Té o café?|Tea or coffee?
si|if|Si quieres, vamos.|If you want, let's go.
cuando|when (statement)|Cuando llegues, llámame.|When you arrive, call me.
como|like, as|Como tú quieras.|As you like.
todo|all, everything|Todo bien.|All good.
nada|nothing|Nada más, gracias.|Nothing else, thanks.
algo|something|¿Quieres algo?|Do you want something?
mucho|a lot, much|Mucho gusto.|Nice to meet you.
poco|little, few|Un poco.|A little.
otro|other, another|Otro café, por favor.|Another coffee, please.
mismo|same|Es lo mismo.|It's the same.
tener|to have|Tengo dos hijos.|I have two kids.
hacer|to do, to make|¿Qué haces?|What are you doing?
poder|can, to be able to|¿Puedo pagar con tarjeta?|Can I pay by card?
decir|to say, to tell|¿Qué has dicho?|What did you say?
ir|to go|Vamos a la playa.|Let's go to the beach.
ver|to see, to watch|Nos vemos luego.|See you later.
dar|to give|Dame un segundo.|Give me a second.
saber|to know (facts, how to)|No sé.|I don't know.
querer|to want, to love|Quiero un café.|I want a coffee.
haber|to have (auxiliary)|He comido ya.|I've already eaten.
hay|there is, there are|¿Hay pan?|Is there any bread?
venir|to come|¿Vienes con nosotros?|Are you coming with us?
llegar|to arrive|Llego en diez minutos.|I'll be there in ten minutes.
pasar|to happen, to pass, to spend (time)|¿Qué pasa?|What's going on?
poner|to put|Ponlo aquí.|Put it here.
salir|to go out, to leave|Salgo a las seis.|I leave at six.
gustar|to like (to please)|Me gusta mucho.|I really like it.
hablar|to speak|¿Hablas inglés?|Do you speak English?
creer|to believe, to think|Creo que no.|I don't think so.
deber|must, should, to owe|Debo irme.|I must go.
necesitar|to need|Necesito ayuda.|I need help.
conocer|to know (people, places)|¿Conoces a Pedro?|Do you know Pedro?
pensar|to think|Pienso en ti.|I'm thinking of you.
día|day|Buenos días.|Good morning.
vez|time (occasion)|Otra vez.|Again.
año|year|El año que viene.|Next year.
tiempo|time, weather|No tengo tiempo.|I don't have time.
casa|house, home|Estamos en casa.|We're at home.
cosa|thing|Una cosa más.|One more thing.
gente|people|Hay mucha gente.|There are lots of people.
hombre|man|Ese hombre es mi vecino.|That man is my neighbour.
mujer|woman, wife|Mi mujer es más rápida.|My wife is quicker.
amigo|friend|Es un buen amigo.|He's a good friend.
bueno|good; well...|¡Bueno, vale!|Well, OK!
grande|big|Una casa grande.|A big house.
pequeño|small|Un piso pequeño.|A small flat.
nuevo|new|Tengo un móvil nuevo.|I have a new phone.
vale|OK (Spain)|Vale, nos vemos.|OK, see you.
gracias|thank you|Muchas gracias.|Thank you very much.
por favor|please|Una caña, por favor.|A small beer, please.
hola|hello|Hola, ¿qué tal?|Hi, how's it going?`,

`señor|sir, Mr.|Buenos días, señor.|Good morning, sir.
señora|madam, Mrs.|La señora del quinto.|The lady on the fifth floor.
hijo|son, child|Mi hijo tiene cinco años.|My son is five.
hija|daughter|Su hija estudia aquí.|Her daughter studies here.
padre|father|Mi padre vive en Londres.|My father lives in London.
madre|mother|Llamo a mi madre.|I'm calling my mum.
familia|family|Toda la familia viene.|The whole family is coming.
vida|life|Así es la vida.|That's life.
mundo|world|Todo el mundo lo sabe.|Everybody knows it.
trabajo|work, job|Voy al trabajo.|I'm going to work.
dinero|money|No tengo dinero.|I have no money.
hora|hour, time|¿Qué hora es?|What time is it?
momento|moment|Un momento, por favor.|One moment, please.
noche|night|Buenas noches.|Good night.
tarde|afternoon; late|Buenas tardes.|Good afternoon.
semana|week|La semana que viene.|Next week.
mes|month|El mes pasado.|Last month.
problema|problem|No hay problema.|No problem.
parte|part|En parte, sí.|Partly, yes.
lugar|place|Es un lugar bonito.|It's a nice place.
ciudad|city|Me encanta esta ciudad.|I love this city.
país|country|España es un país precioso.|Spain is a beautiful country.
calle|street|¿En qué calle vives?|What street do you live on?
agua|water|Un agua sin gas.|A still water.
comida|food, lunch|La comida está lista.|Lunch is ready.
nombre|name|¿Cuál es tu nombre?|What's your name?
manera|way, manner|De ninguna manera.|No way.
forma|form, shape, way|Estoy en forma.|I'm in shape.
caso|case|En ese caso, vale.|In that case, OK.
verdad|truth; right?|Es verdad.|It's true.
idea|idea|¡Buena idea!|Good idea!
favor|favour|¿Me haces un favor?|Can you do me a favour?
pregunta|question|Tengo una pregunta.|I have a question.
mejor|better, best|Mejor mañana.|Better tomorrow.
peor|worse, worst|Es peor.|It's worse.
primero|first|Primero, el café.|First, coffee.
último|last|La última vez.|The last time.
cada|each, every|Cada día.|Every day.
algún|some, any|¿Algún problema?|Any problem?
ningún|no, not any|Ningún problema.|No problem at all.
alguien|someone|¿Hay alguien?|Is anyone there?
nadie|nobody|No hay nadie.|There's nobody.
solo|alone; only|Solo un poco.|Just a little.
tan|so, as|Es tan fácil.|It's so easy.
tanto|so much|Te quiero tanto.|I love you so much.
entonces|then, so|Entonces, ¿qué hacemos?|So, what do we do?
luego|later, then|Hasta luego.|See you later.
después|after, afterwards|Después de comer.|After eating.
antes|before|Antes de salir.|Before going out.
pronto|soon|Hasta pronto.|See you soon.
temprano|early|Me levanto temprano.|I get up early.
casi|almost|Casi nunca.|Almost never.
bastante|quite, enough|Bastante bien.|Pretty good.
demasiado|too, too much|Es demasiado caro.|It's too expensive.
sobre|about, on top of|Hablamos sobre el piso.|We talked about the flat.
entre|between, among|Entre tú y yo.|Between you and me.
hasta|until, even|Hasta el lunes.|Until Monday.
desde|since, from|Desde hace tres años.|For three years now.
sin|without|Sin azúcar.|Without sugar.
hacia|towards|Hacia el centro.|Towards the centre.
durante|during|Durante la semana.|During the week.
cerca|near|Está cerca.|It's close.
lejos|far|¿Está lejos?|Is it far?
dentro|inside|Está dentro.|It's inside.
fuera|outside|Comemos fuera.|We're eating out.
encima|on top|Encima de la mesa.|On top of the table.
debajo|underneath|Debajo de la cama.|Under the bed.
delante|in front|Delante de la iglesia.|In front of the church.
detrás|behind|Detrás de ti.|Behind you.
tomar|to take, to have (food/drink)|¿Qué vas a tomar?|What are you having?
llevar|to carry, to wear, to have been|Llevo tres años aquí.|I've been here three years.
dejar|to leave, to let|Déjalo.|Leave it.
seguir|to follow, to keep going|Sigue recto.|Go straight on.
encontrar|to find|No encuentro las llaves.|I can't find the keys.
llamar|to call|Te llamo luego.|I'll call you later.
volver|to come back|Vuelvo enseguida.|I'll be right back.
vivir|to live|Vivimos en España.|We live in Spain.
sentir|to feel, to be sorry|Lo siento.|I'm sorry.
quedar|to remain, to meet up|¿Quedamos a las ocho?|Shall we meet at eight?
parecer|to seem|Me parece bien.|Sounds good to me.
esperar|to wait, to hope|Espera un momento.|Wait a moment.
buscar|to look for|Busco la farmacia.|I'm looking for the pharmacy.
entrar|to go in|¿Puedo entrar?|Can I come in?
trabajar|to work|Trabajo desde casa.|I work from home.
entender|to understand|No entiendo.|I don't understand.
pedir|to ask for, to order|Voy a pedir la cuenta.|I'll ask for the bill.
comer|to eat, to have lunch|¿Comemos juntos?|Shall we have lunch together?
beber|to drink|¿Qué quieres beber?|What do you want to drink?
dormir|to sleep|No he dormido bien.|I haven't slept well.
mirar|to look at|Mira esto.|Look at this.
escuchar|to listen|Escúchame.|Listen to me.
empezar|to start|¿A qué hora empieza?|What time does it start?
terminar|to finish|Ya he terminado.|I've already finished.
abrir|to open|¿A qué hora abren?|What time do they open?
cerrar|to close|Cierran a las dos.|They close at two.
comprar|to buy|Voy a comprar pan.|I'm going to buy bread.
pagar|to pay|Pago yo.|I'll pay.
ayudar|to help|¿Te ayudo?|Shall I help you?
preguntar|to ask (a question)|Pregunta al camarero.|Ask the waiter.
contar|to count, to tell|Cuéntame.|Tell me.
recordar|to remember|No recuerdo su nombre.|I don't remember his name.
olvidar|to forget|No lo olvides.|Don't forget it.`,

`cambiar|to change|Las cosas cambian.|Things change.
conseguir|to get, to manage|Lo he conseguido.|I managed it.
aprender|to learn|Estoy aprendiendo español.|I'm learning Spanish.
leer|to read|Me gusta leer.|I like reading.
escribir|to write|Escríbeme.|Write to me.
jugar|to play|Los niños juegan fuera.|The kids are playing outside.
perder|to lose, to miss|He perdido el tren.|I've missed the train.
ganar|to win, to earn|Ganamos el partido.|We won the match.
traer|to bring|¿Me traes la carta?|Could you bring me the menu?
usar|to use|¿Puedo usar el baño?|Can I use the bathroom?
intentar|to try|Lo intento.|I'll try.
probar|to try, to taste|¿Puedo probarlo?|Can I try it?
cocinar|to cook|Hoy cocino yo.|I'm cooking today.
limpiar|to clean|Hay que limpiar la cocina.|We need to clean the kitchen.
lavar|to wash|Lávate las manos.|Wash your hands.
andar|to walk|Vamos andando.|Let's walk.
caminar|to walk|Caminamos por la playa.|We walk along the beach.
correr|to run|Salgo a correr.|I go running.
subir|to go up, to upload|Sube al tercero.|Go up to the third floor.
bajar|to go down, to get off|Bajo en la próxima.|I'm getting off at the next stop.
viajar|to travel|Nos encanta viajar.|We love travelling.
conducir|to drive|Conduzco yo.|I'll drive.
enviar|to send|Te lo envío por WhatsApp.|I'll send it to you on WhatsApp.
recibir|to receive|¿Has recibido el paquete?|Did you get the parcel?
explicar|to explain|¿Me lo explicas?|Can you explain it to me?
repetir|to repeat|¿Puede repetir, por favor?|Could you repeat that, please?
decidir|to decide|Tú decides.|You decide.
elegir|to choose|Elige tú.|You choose.
preferir|to prefer|Prefiero el tinto.|I prefer red wine.
encantar|to love (a thing)|Me encanta.|I love it.
importar|to matter, to mind|No me importa.|I don't mind.
preocupar|to worry|No te preocupes.|Don't worry.
doler|to hurt|Me duele la cabeza.|My head hurts.
faltar|to be missing, to lack|Falta sal.|It needs salt.
sobrar|to be left over|Sobra comida.|There's food left over.
acabar|to finish; to have just|Acabo de llegar.|I've just arrived.
levantarse|to get up|Me levanto a las siete.|I get up at seven.
acostarse|to go to bed|Nos acostamos tarde.|We go to bed late.
ducharse|to shower|Me ducho por la mañana.|I shower in the morning.
vestirse|to get dressed|Vístete, que nos vamos.|Get dressed, we're leaving.
sentarse|to sit down|Siéntate.|Sit down.
irse|to leave, to go away|Me voy.|I'm off.
quedarse|to stay|Me quedo en casa.|I'm staying home.
llamarse|to be called|¿Cómo te llamas?|What's your name?
piso|flat; floor|Vivimos en un piso.|We live in a flat.
habitación|room, bedroom|Una habitación doble.|A double room.
cocina|kitchen; cooking|Está en la cocina.|It's in the kitchen.
baño|bathroom|El baño está al fondo.|The bathroom is at the back.
puerta|door|Cierra la puerta.|Close the door.
ventana|window|Abre la ventana.|Open the window.
mesa|table|Una mesa para dos.|A table for two.
silla|chair|Coge una silla.|Grab a chair.
cama|bed|Me voy a la cama.|I'm going to bed.
llave|key|¿Tienes las llaves?|Have you got the keys?
coche|car (Spain)|Aparca el coche aquí.|Park the car here.
móvil|mobile phone (Spain)|Se me ha muerto el móvil.|My phone has died.
ordenador|computer (Spain)|El ordenador no funciona.|The computer isn't working.
tienda|shop|La tienda cierra a las nueve.|The shop closes at nine.
mercado|market|Vamos al mercado.|Let's go to the market.
supermercado|supermarket|Voy al súper.|I'm going to the supermarket.
farmacia|pharmacy|¿Hay una farmacia cerca?|Is there a pharmacy nearby?
médico|doctor|Tengo cita con el médico.|I have a doctor's appointment.
hospital|hospital|Lo llevaron al hospital.|They took him to hospital.
banco|bank; bench|El banco abre a las ocho y media.|The bank opens at half past eight.
playa|beach|La playa está llena.|The beach is packed.
pueblo|town, village|Es un pueblo precioso.|It's a lovely village.
barrio|neighbourhood|Me gusta nuestro barrio.|I like our neighbourhood.
centro|centre, town centre|Vamos al centro.|We're going into town.
estación|station; season|¿Dónde está la estación?|Where's the station?
tren|train|El tren sale a las diez.|The train leaves at ten.
autobús|bus|Cojo el autobús.|I take the bus.
billete|ticket; banknote|Un billete de ida y vuelta.|A return ticket.
cita|appointment, date|Hay que pedir cita previa.|You need to book an appointment.
cuenta|bill; account|La cuenta, por favor.|The bill, please.
precio|price|¿Cuál es el precio?|What's the price?
café|coffee|Un café solo.|An espresso.
leche|milk|Sin leche, gracias.|No milk, thanks.
pan|bread|Una barra de pan.|A baguette.
vino|wine|Un vino tinto.|A red wine.
cerveza|beer|Una cerveza bien fría.|A nice cold beer.
desayuno|breakfast|El desayuno está incluido.|Breakfast is included.
cena|dinner|¿Qué hay de cena?|What's for dinner?
carne|meat|No como carne.|I don't eat meat.
pescado|fish (food)|El pescado está fresco.|The fish is fresh.
fruta|fruit|Compra fruta.|Buy some fruit.
verdura|vegetables|Más verdura, por favor.|More veg, please.
pollo|chicken|Pollo con patatas.|Chicken and chips.
huevo|egg|Una docena de huevos.|A dozen eggs.
queso|cheese|Un poco de queso manchego.|A bit of Manchego cheese.
aceite|oil|Aceite de oliva.|Olive oil.
sal|salt|¿Me pasas la sal?|Can you pass the salt?
azúcar|sugar|¿Con azúcar?|With sugar?
cuerpo|body|Me duele todo el cuerpo.|My whole body hurts.
cabeza|head|Tengo dolor de cabeza.|I have a headache.
mano|hand|Dame la mano.|Give me your hand.
ojo|eye; watch out|¡Ojo!|Watch out!
pie|foot|Vamos a pie.|Let's go on foot.
ropa|clothes|Tengo que lavar la ropa.|I have to do the washing.
perro|dog|Saco al perro.|I'm taking the dog out.
gato|cat|El gato está durmiendo.|The cat is sleeping.
niño|child, boy|Los niños están en el cole.|The kids are at school.`,

`bonito|pretty, nice|¡Qué bonito!|How lovely!
feo|ugly|Es un poco feo.|It's a bit ugly.
fácil|easy|Es muy fácil.|It's very easy.
difícil|difficult|El español no es tan difícil.|Spanish isn't that hard.
caro|expensive|¡Qué caro!|How expensive!
barato|cheap|Aquí es más barato.|It's cheaper here.
rico|rich; tasty|¡Está riquísimo!|It's delicious!
lleno|full|Estoy lleno.|I'm full.
vacío|empty|La calle está vacía.|The street is empty.
largo|long|Un día muy largo.|A very long day.
corto|short (length)|El pelo corto.|Short hair.
alto|tall, high, loud|Es muy alto.|He's very tall.
bajo|short, low, quiet|Habla más bajo.|Speak more quietly.
viejo|old|Un edificio viejo.|An old building.
joven|young|Es muy joven.|She's very young.
mayor|older, elderly|Mi hermano mayor.|My older brother.
cansado|tired|Estoy muy cansado.|I'm really tired.
contento|happy, pleased|Estoy contento.|I'm happy.
triste|sad|¿Por qué estás triste?|Why are you sad?
enfadado|angry (Spain)|¿Estás enfadada?|Are you angry?
nervioso|nervous|Estoy un poco nervioso.|I'm a bit nervous.
tranquilo|calm, relaxed|Tranquilo, no pasa nada.|Relax, it's fine.
ocupado|busy|Estoy ocupado ahora.|I'm busy right now.
libre|free (available)|¿Estás libre el sábado?|Are you free on Saturday?
listo|ready; clever|¿Estás lista?|Are you ready?
seguro|sure; safe|¿Estás seguro?|Are you sure?
claro|clear; of course|¡Claro que sí!|Of course!
cierto|true, certain|Es cierto.|It's true.
posible|possible|Si es posible.|If possible.
importante|important|Es muy importante.|It's very important.
necesario|necessary|No es necesario.|It's not necessary.
igual|same; maybe|Me da igual.|I don't mind either way.
distinto|different|Aquí es distinto.|It's different here.
propio|own|Mi propio negocio.|My own business.
junto|together|Vamos juntos.|Let's go together.
calor|heat|Hace mucho calor.|It's really hot.
frío|cold|Hace frío hoy.|It's cold today.
lluvia|rain|Me encanta la lluvia.|I love the rain.
llover|to rain|Está lloviendo.|It's raining.
sol|sun|Hace sol.|It's sunny.
hambre|hunger|Tengo hambre.|I'm hungry.
sed|thirst|Tengo sed.|I'm thirsty.
sueño|sleepiness; dream|Tengo sueño.|I'm sleepy.
miedo|fear|Tengo miedo.|I'm scared.
prisa|hurry|Tengo prisa.|I'm in a hurry.
razón|reason; right|Tienes razón.|You're right.
suerte|luck|¡Buena suerte!|Good luck!
ganas|desire, urge|Tengo ganas de verte.|I'm looking forward to seeing you.
gusto|pleasure; taste|Con mucho gusto.|With pleasure.
lunes|Monday|El lunes empiezo.|I start on Monday.
martes|Tuesday|Los martes voy al gimnasio.|On Tuesdays I go to the gym.
miércoles|Wednesday|Nos vemos el miércoles.|See you on Wednesday.
jueves|Thursday|El jueves es fiesta.|Thursday is a bank holiday.
viernes|Friday|¡Por fin es viernes!|Finally it's Friday!
sábado|Saturday|El sábado salimos.|We're going out on Saturday.
domingo|Sunday|Los domingos todo está cerrado.|On Sundays everything is closed.
fin de semana|weekend|¿Qué haces este fin de semana?|What are you doing this weekend?
uno|one|Solo uno.|Just one.
dos|two|Dos cafés.|Two coffees.
tres|three|A las tres.|At three.
cuatro|four|Somos cuatro.|There are four of us.
cinco|five|Cinco minutos.|Five minutes.
seis|six|Seis euros.|Six euros.
siete|seven|Son las siete.|It's seven o'clock.
ocho|eight|Ocho horas.|Eight hours.
nueve|nine|El nueve de mayo.|The ninth of May.
diez|ten|Diez euros.|Ten euros.
veinte|twenty|Veinte minutos andando.|Twenty minutes on foot.
cien|a hundred|Cien por cien.|A hundred percent.
mil|thousand|Mil gracias.|Thanks a million.
medio|half|Las dos y media.|Half past two.
cuarto|quarter; room|Las tres y cuarto.|Quarter past three.
mediodía|midday|Comemos a mediodía.|We eat at midday.
minuto|minute|Un minuto.|One minute.
fecha|date|¿Qué fecha es hoy?|What's the date today?
fiesta|party, festival, holiday|Hay fiesta en el pueblo.|There's a festival in town.
vacaciones|holidays|Nos vamos de vacaciones.|We're going on holiday.
cumpleaños|birthday|¡Feliz cumpleaños!|Happy birthday!
hermano|brother|Mi hermano viene en mayo.|My brother is coming in May.
hermana|sister|Tengo una hermana.|I have a sister.
novio / novia|boyfriend / girlfriend|Su novio es de Sevilla.|Her boyfriend is from Seville.
marido|husband|Mi marido está aprendiendo.|My husband is learning.
vecino|neighbour|El vecino es muy majo.|The neighbour is really nice.
jefe|boss|Mi jefe es muy exigente.|My boss is very demanding.
majo|nice, lovely (Spain)|¡Qué majos son!|They're so nice!
guapo|good-looking|¡Qué guapa estás!|You look great!
simpático|friendly, nice|Es muy simpático.|He's very friendly.
raro|strange|¡Qué raro!|How strange!
normal|normal|Es normal.|It's normal.
genial|great|¡Genial!|Great!
increíble|incredible|¡Es increíble!|It's incredible!
horrible|horrible|¡Qué horrible!|How awful!
perfecto|perfect|¡Perfecto!|Perfect!`,

`ocurrir|to happen, to occur|¿Qué ha ocurrido?|What's happened?
mostrar|to show|Muéstrame.|Show me.
enseñar|to teach, to show|¿Me enseñas a cocinar?|Will you teach me to cook?
estudiar|to study|Estudio cada día.|I study every day.
practicar|to practise|Practicamos juntos.|We practise together.
mejorar|to improve|Mi español está mejorando.|My Spanish is improving.
cumplir|to fulfil; to turn (age)|Cumplo cuarenta.|I'm turning forty.
celebrar|to celebrate|Hay que celebrarlo.|We have to celebrate.
invitar|to invite, to treat|Te invito.|It's on me.
compartir|to share|¿Compartimos una ración?|Shall we share a portion?
reservar|to book|Quiero reservar una mesa.|I'd like to book a table.
cancelar|to cancel|Tengo que cancelar la cita.|I have to cancel the appointment.
alquilar|to rent|Alquilamos un piso.|We rent a flat.
arreglar|to fix|¿Puedes arreglarlo?|Can you fix it?
romper|to break|Se ha roto.|It's broken.
funcionar|to work (machines)|No funciona.|It doesn't work.
apagar|to turn off|Apaga la luz.|Turn off the light.
encender|to turn on|Enciende la tele.|Turn on the TV.
cargar|to charge, to load|Tengo que cargar el móvil.|I need to charge my phone.
coger|to take, to catch (Spain)|Coge un taxi.|Take a taxi.
tirar|to throw (away); to pull|Tira la basura.|Throw out the rubbish.
empujar|to push|Empuja la puerta.|Push the door.
guardar|to keep, to save|Guárdame un sitio.|Save me a seat.
mandar|to send; to order|Mándame la ubicación.|Send me the location.
contestar|to answer|No contesta.|He's not answering.
responder|to reply|Respóndeme pronto.|Reply soon.
preparar|to prepare|Preparo la cena.|I'll make dinner.
descansar|to rest|Necesito descansar.|I need to rest.
disfrutar|to enjoy|¡Disfruta!|Enjoy!
divertirse|to have fun|Nos divertimos mucho.|We had a lot of fun.
aburrirse|to get bored|Me aburro.|I'm bored.
enfadarse|to get angry|No te enfades.|Don't get angry.
equivocarse|to make a mistake|Me he equivocado.|I've made a mistake.
darse cuenta|to realise|Me di cuenta tarde.|I realised too late.
acordarse|to remember|¿Te acuerdas?|Do you remember?
quejarse|to complain|Siempre se queja.|He's always complaining.
casarse|to get married|Se casan en junio.|They're getting married in June.
mudarse|to move house|Nos mudamos hace tres años.|We moved three years ago.
tardar|to take (time)|¿Cuánto tardas?|How long will you be?
soler|to usually (do)|Suelo comer a las dos.|I usually have lunch at two.
valer|to be worth, to cost|¿Cuánto vale?|How much is it?
costar|to cost; to be hard|Me cuesta mucho.|I find it really hard.
merecer|to deserve|Merece la pena.|It's worth it.
tocar|to touch; to play; to be one's turn|Te toca a ti.|It's your turn.
oír|to hear|¿Me oyes?|Can you hear me?
sonar|to sound, to ring|Me suena.|It rings a bell.
oler|to smell|Huele muy bien.|It smells great.
nacer|to be born|Nací en Dublín.|I was born in Dublin.
morir|to die|Me muero de hambre.|I'm starving.
crecer|to grow|Los niños crecen muy rápido.|Kids grow up so fast.
vender|to sell|Venden el piso.|They're selling the flat.
cobrar|to charge, to get paid|¿Cuánto cobras?|How much do you charge?
ahorrar|to save (money)|Queremos ahorrar.|We want to save.
gastar|to spend|Gastamos demasiado.|We spend too much.
permitir|to allow|No está permitido.|It's not allowed.
prohibir|to forbid|Prohibido fumar.|No smoking.
cuidar|to look after|Cuídate.|Take care.
salud|health; cheers|¡Salud!|Cheers! / Bless you!
enfermo|ill, sick|Estoy enfermo.|I'm ill.
dolor|pain|Tengo dolor de muelas.|I have toothache.
receta|prescription; recipe|Necesito una receta.|I need a prescription.
pastilla|pill|Tómate una pastilla.|Take a pill.
seguro|insurance|¿Tiene seguro médico?|Do you have health insurance?
urgencias|A&E, emergency room|Fuimos a urgencias.|We went to A&E.
ayuntamiento|town hall|Hay que ir al ayuntamiento.|We have to go to the town hall.
papeles|paperwork, documents|Tengo todos los papeles.|I have all the paperwork.
trámite|procedure, red tape|Es un trámite largo.|It's a long procedure.
empadronamiento|town hall registration|Necesito el certificado de empadronamiento.|I need the registration certificate.
gestor|agent for paperwork (gestoría)|Mi gestor lo lleva todo.|My gestor handles everything.
factura|invoice, bill|La factura de la luz.|The electricity bill.
luz|light; electricity|Se ha ido la luz.|The power has gone off.
recibo|receipt; direct debit bill|¿Me da el recibo?|Can I have the receipt?
tarjeta|card|¿Aceptan tarjeta?|Do you take card?
efectivo|cash|Solo efectivo.|Cash only.
cambio|change (money); exchange|No tengo cambio.|I don't have any change.
oficina|office|Trabajo en una oficina.|I work in an office.
empresa|company|Una empresa pequeña.|A small company.
reunión|meeting|Tengo una reunión.|I have a meeting.
correo|email; post|Te mando un correo.|I'll send you an email.
mensaje|message|Te dejo un mensaje.|I'll leave you a message.
número|number|¿Me das tu número?|Can I have your number?
dirección|address; direction|¿Cuál es la dirección?|What's the address?
esquina|corner|En la esquina.|On the corner.
derecha|right|Gira a la derecha.|Turn right.
izquierda|left|A la izquierda.|On the left.
recto|straight|Todo recto.|Straight ahead.
semáforo|traffic light|En el semáforo, gira.|Turn at the traffic lights.
aparcar|to park|No hay donde aparcar.|There's nowhere to park.
gasolinera|petrol station|¿Hay una gasolinera cerca?|Is there a petrol station nearby?`,

`pues|well, so|Pues no sé.|Well, I don't know.
o sea|I mean, so|O sea, que no vienes.|So you're not coming.
es decir|that is|Es decir, mañana.|That is, tomorrow.
además|besides, also|Además, es barato.|Besides, it's cheap.
sin embargo|however|Sin embargo, me gusta.|However, I like it.
aunque|although, even if|Aunque llueva, voy.|Even if it rains, I'm going.
mientras|while|Mientras cocino, escucho la radio.|While I cook, I listen to the radio.
por eso|that's why|Por eso te llamo.|That's why I'm calling you.
así que|so|Así que nos vamos.|So we're leaving.
de todas formas|anyway|De todas formas, gracias.|Anyway, thanks.
en cambio|on the other hand|Yo, en cambio, prefiero el mar.|I, on the other hand, prefer the sea.
por ejemplo|for example|Por ejemplo, el lunes.|For example, on Monday.
la verdad es que|the truth is|La verdad es que no sé.|To be honest, I don't know.
a lo mejor|maybe|A lo mejor vamos.|Maybe we'll go.
quizás|perhaps|Quizás mañana.|Perhaps tomorrow.
seguramente|probably|Seguramente llegue tarde.|He'll probably be late.
de repente|suddenly|De repente, se fue la luz.|Suddenly the power went out.
al final|in the end|Al final no fuimos.|In the end we didn't go.
por fin|finally, at last|¡Por fin!|At last!
de hecho|in fact|De hecho, ya lo sabía.|In fact, I already knew.
en serio|seriously|¿En serio?|Really?
menos mal|thank goodness|Menos mal que viniste.|Thank goodness you came.
da igual|it doesn't matter|Da igual.|It doesn't matter.
qué va|no way, not at all|¡Qué va!|Not at all!
venga|come on; OK (Spain)|¡Venga, vamos!|Come on, let's go!
hombre|man! (exclamation)|¡Hombre, claro!|Well, of course!
mira|look (to get attention)|Mira, te explico.|Look, let me explain.
oye|hey, listen|Oye, ¿tienes un momento?|Hey, have you got a moment?
fíjate|just imagine, look|Fíjate qué casualidad.|Imagine that, what a coincidence.
a ver|let's see|A ver, ¿qué pasa?|Let's see, what's up?
tío / tía|mate, dude (Spain); uncle / aunt|¡Tío, qué fuerte!|Mate, that's crazy!
qué fuerte|wow, that's crazy|¡Qué fuerte!|No way, that's crazy!
guay|cool (Spain)|¡Qué guay!|How cool!
mola|it's cool, I like it (Spain)|Me mola mucho.|I really like it.
flipar|to be amazed (Spain)|¡Flipo!|I'm blown away!
currar|to work (Spain, informal)|Mañana curro.|I'm working tomorrow.
pasta|money (informal); pasta|Cuesta mucha pasta.|It costs a lot of money.
chulo|cool, nice (Spain)|¡Qué chulo!|How cool!
liado|busy, tied up|Estoy muy liado.|I'm really busy.
madrugar|to get up early|Mañana madrugo.|I'm up early tomorrow.
tapa|tapa, small dish|Con cada caña ponen una tapa.|They give you a tapa with every beer.
caña|small draught beer|Dos cañas, por favor.|Two small beers, please.
ración|portion (to share)|Una ración de calamares.|A portion of squid.
camarero|waiter|¡Perdona, camarero!|Excuse me!
carta|menu; letter|¿Nos trae la carta?|Could you bring us the menu?
menú del día|set lunch menu|¿Qué hay de menú del día?|What's on the set menu?
plato|plate, dish, course|De primer plato, ensalada.|Salad for the first course.
postre|dessert|¿Qué hay de postre?|What's for dessert?
propina|tip|Deja propina.|Leave a tip.
terraza|terrace|¿Nos sentamos en la terraza?|Shall we sit on the terrace?
sobremesa|chatting at the table after a meal|Me encanta la sobremesa.|I love the after-lunch chat.
siesta|nap|Voy a echar una siesta.|I'm going to have a nap.
paseo|walk, stroll|Damos un paseo.|We go for a stroll.
tema|topic, issue|Cambiando de tema...|Changing the subject...
pena|pity, sorrow|¡Qué pena!|What a shame!
culpa|fault, blame|Es culpa mía.|It's my fault.
ayuda|help|Gracias por tu ayuda.|Thanks for your help.
opinión|opinion|En mi opinión...|In my opinion...
acuerdo|agreement|Estoy de acuerdo.|I agree.
duda|doubt, question|Tengo una duda.|I have a question.
error|mistake|Fue un error.|It was a mistake.
cuidado|care; careful|¡Cuidado!|Careful!
paciencia|patience|Ten paciencia.|Be patient.
costumbre|habit, custom|Es una costumbre española.|It's a Spanish custom.
historia|story; history|Es una larga historia.|It's a long story.
noticia|piece of news|Tengo buenas noticias.|I've got good news.
película|film|Vemos una película.|We're watching a film.
serie|TV series|Estoy viendo una serie.|I'm watching a series.
música|music|Pon música.|Put some music on.
libro|book|Estoy leyendo un libro.|I'm reading a book.
juego|game|Es solo un juego.|It's just a game.
partido|match; political party|¿Has visto el partido?|Did you see the match?
equipo|team; equipment|¿De qué equipo eres?|Which team do you support?
deporte|sport|Hago deporte.|I do sport.
gimnasio|gym|Voy al gimnasio.|I go to the gym.
idioma|language|Hablo dos idiomas.|I speak two languages.
palabra|word|¿Qué significa esta palabra?|What does this word mean?
frase|sentence, phrase|Una frase muy útil.|A really useful phrase.`,

`lograr|to achieve|Lo hemos logrado.|We've done it.
desarrollar|to develop|Hay que desarrollar el plan.|We need to develop the plan.
mantener|to maintain, to keep|Mantén la calma.|Keep calm.
evitar|to avoid|Intento evitar el tráfico.|I try to avoid the traffic.
suponer|to suppose|Supongo que sí.|I suppose so.
imaginar|to imagine|¡Imagínate!|Just imagine!
proponer|to propose|Te propongo algo.|I've got a suggestion.
sugerir|to suggest|¿Qué sugieres?|What do you suggest?
aconsejar|to advise|Te aconsejo que vayas.|I advise you to go.
recomendar|to recommend|¿Qué me recomienda?|What do you recommend?
convencer|to convince|Me has convencido.|You've convinced me.
confiar|to trust|Confío en ti.|I trust you.
dudar|to doubt|Lo dudo.|I doubt it.
negar|to deny|No lo niego.|I don't deny it.
reconocer|to recognise, to admit|Reconozco que tienes razón.|I admit you're right.
comprobar|to check|Compruébalo.|Check it.
averiguar|to find out|Voy a averiguarlo.|I'll find out.
darse prisa|to hurry up|¡Date prisa!|Hurry up!
echar de menos|to miss (someone)|Te echo de menos.|I miss you.
hacer falta|to be needed|No hace falta.|There's no need.
tener en cuenta|to take into account|Tenlo en cuenta.|Bear it in mind.
llevarse bien|to get on well|Nos llevamos muy bien.|We get on really well.
ponerse|to become (temporary); to put on|Se puso nervioso.|He got nervous.
volverse|to become (lasting change)|Se ha vuelto loco.|He's gone mad.
hacerse|to become (gradually)|Se hace tarde.|It's getting late.
desear|to wish|Te deseo lo mejor.|I wish you all the best.
esperanza|hope|Siempre hay esperanza.|There's always hope.
sentimiento|feeling|Es un sentimiento raro.|It's a strange feeling.
relación|relationship|Tenemos buena relación.|We have a good relationship.
pareja|couple; partner|Somos pareja.|We're a couple.
boda|wedding|La boda es en Málaga.|The wedding is in Málaga.
recuerdo|memory; souvenir|Un recuerdo muy bonito.|A lovely memory.
futuro|future|En el futuro.|In the future.
pasado|past; last|Eso es el pasado.|That's in the past.
presente|present|Vive el presente.|Live in the present.
situación|situation|Es una situación difícil.|It's a difficult situation.
oportunidad|opportunity|Es una gran oportunidad.|It's a great opportunity.
experiencia|experience|Fue una experiencia increíble.|It was an amazing experience.
nivel|level|Mi nivel es intermedio.|My level is intermediate.
paso|step|Paso a paso.|Step by step.
resultado|result|El resultado es bueno.|The result is good.
diferencia|difference|¿Cuál es la diferencia?|What's the difference?
sociedad|society|La sociedad española.|Spanish society.
gobierno|government|El gobierno ha anunciado cambios.|The government has announced changes.
ley|law|Es la ley.|It's the law.
política|politics; policy|No hablo de política.|I don't talk about politics.
economía|economy|La economía va mejor.|The economy is doing better.
alquiler|rent|El alquiler ha subido.|The rent has gone up.
contrato|contract|Firma el contrato.|Sign the contract.
propietario|owner, landlord|Llama al propietario.|Call the landlord.
obras|building work, roadworks|Hay obras en la calle.|There are roadworks in the street.
ruido|noise|Hay mucho ruido.|It's really noisy.
basura|rubbish|Saca la basura.|Take the rubbish out.
medio ambiente|environment|Hay que cuidar el medio ambiente.|We must look after the environment.
naturaleza|nature|Me encanta la naturaleza.|I love nature.
campo|countryside; field|Vivimos en el campo.|We live in the countryside.
montaña|mountain|Vamos a la montaña.|We're going to the mountains.
mar|sea|Vivimos cerca del mar.|We live near the sea.
río|river|El río está seco.|The river is dry.
árbol|tree|Un árbol enorme.|A huge tree.
flor|flower|Unas flores para ti.|Some flowers for you.
cielo|sky|El cielo está despejado.|The sky is clear.
tormenta|storm|Viene una tormenta.|There's a storm coming.
viento|wind|Hace mucho viento.|It's very windy.
nube|cloud|Hay muchas nubes.|It's very cloudy.
primavera|spring|En primavera todo florece.|In spring everything blooms.
verano|summer|En verano hace calor.|It's hot in summer.
otoño|autumn|Me gusta el otoño.|I like autumn.
invierno|winter|El invierno es suave aquí.|Winter is mild here.
mitad|half|La mitad es tuya.|Half is yours.
resto|rest, remainder|El resto lo pago yo.|I'll pay the rest.
cantidad|amount|Una gran cantidad.|A large amount.
mayoría|majority|La mayoría está de acuerdo.|Most people agree.
según|according to|Según él, sí.|According to him, yes.
incluso|even|Incluso los domingos.|Even on Sundays.
apenas|hardly, barely|Apenas duermo.|I hardly sleep.
enseguida|right away|Enseguida te atiendo.|I'll be right with you.
de momento|for now|De momento, bien.|So far, so good.
a menudo|often|Vamos a menudo.|We go often.
a veces|sometimes|A veces me cuesta.|Sometimes I find it hard.
de vez en cuando|from time to time|Nos vemos de vez en cuando.|We see each other now and then.
cada vez más|more and more|Cada vez hablo mejor.|I speak better and better.
aún|still, yet|Aún no ha llegado.|He hasn't arrived yet.
ojalá|hopefully, I wish|¡Ojalá!|I hope so!`
];

// High-utility phrases & sentence frames (the "chunks" fluent speakers reuse all day).
const CHUNKS_RAW = `¿Me puedes ayudar?|Can you help me?
¿Puede hablar más despacio, por favor?|Can you speak more slowly, please?
No te he entendido.|I didn't understand you.
¿Cómo se dice "receipt" en español?|How do you say "receipt" in Spanish?
¿Qué significa eso?|What does that mean?
Estoy aprendiendo español.|I'm learning Spanish.
Llevo tres años viviendo aquí.|I've been living here for three years.
Me gustaría reservar una mesa.|I'd like to book a table.
Quería un café con leche.|I'd like a white coffee, please.
¿Me pones una caña?|Can I get a small beer?
Para llevar, por favor.|To take away, please.
¿Nos cobras cuando puedas?|Can we pay whenever you're ready?
¿Tienen mesa para dos?|Do you have a table for two?
Tengo que irme.|I have to go.
Hay que reservar antes.|You have to book in advance.
Voy a llamar al técnico.|I'm going to call the technician.
Acabo de llegar.|I've just arrived.
Estoy a punto de salir.|I'm about to leave.
Sigo trabajando.|I'm still working.
Vuelvo a intentarlo.|I'll try again.
He dejado de fumar.|I've stopped smoking.
Me cuesta entender a la gente mayor.|I find it hard to understand older people.
Me da miedo conducir aquí.|Driving here scares me.
Me da pena irme.|I'm sad to leave.
Me apetece una cerveza.|I fancy a beer.
¿Te apetece tomar algo?|Do you fancy a drink?
¿Qué te parece si vamos mañana?|How about we go tomorrow?
¿Te viene bien el martes?|Does Tuesday work for you?
Cuenta conmigo.|Count me in.
No me lo puedo creer.|I can't believe it.
Lo que pasa es que no tengo tiempo.|The thing is, I don't have time.
Lo bueno es que está cerca.|The good thing is it's close.
Lo malo es que es caro.|The bad thing is that it's expensive.
Depende del día.|It depends on the day.
Tiene sentido.|It makes sense.
No tiene nada que ver.|It's got nothing to do with it.
Es que estoy muy cansado.|It's just that I'm really tired.
Por si acaso.|Just in case.
¿Te importa si abro la ventana?|Do you mind if I open the window?
Perdona que te moleste.|Sorry to bother you.
Disculpe, ¿sabe dónde está la farmacia?|Excuse me, do you know where the pharmacy is?
¿Me dejas pasar?|Can I get past?
¿Quién es el último?|Who's last in the queue?
¿A qué hora cierran?|What time do you close?
Quería pedir cita.|I'd like to make an appointment.
Tengo cita a las diez.|I have an appointment at ten.
Vengo a recoger un paquete.|I've come to pick up a parcel.
Creo que me han cobrado de más.|I think I've been overcharged.
Se ha estropeado la lavadora.|The washing machine has broken down.
¿Cuándo puede venir el técnico?|When can the technician come?
Me duele aquí.|It hurts here.
Llevo dos días con fiebre.|I've had a fever for two days.
Soy alérgico a los frutos secos.|I'm allergic to nuts.
No me encuentro bien.|I don't feel well.
¿Qué me recomiendas?|What do you recommend?
¿Me lo puedes repetir?|Could you say that again?
Ni idea.|No idea.
Ya veremos.|We'll see.
Ya te contaré.|I'll let you know how it goes.
¡Qué bien!|How great!
¡Qué rollo!|What a drag!
¡Qué susto!|What a fright!
¡Qué vergüenza!|How embarrassing!
¡Enhorabuena!|Congratulations!
¡Que te mejores!|Get well soon!
¡Que lo pases bien!|Have a great time!
¡Que aproveche!|Enjoy your meal!
¡Buen viaje!|Have a good trip!
Hace mucho que no te veo.|I haven't seen you for ages.
¿Qué tal te va?|How's it going for you?
¿Qué has hecho este fin de semana?|What did you do this weekend?
He estado muy liado.|I've been really busy.
Estoy hecho polvo.|I'm shattered.
Estoy harto del calor.|I'm fed up with the heat.
Tengo ganas de ir a la playa.|I really feel like going to the beach.
Estoy pensando en cambiar de trabajo.|I'm thinking about changing jobs.
Si fuera tú, iría.|If I were you, I'd go.
Si tuviera tiempo, iría al gimnasio.|If I had time, I'd go to the gym.
Me alegro de que estés bien.|I'm glad you're well.
Espero que te guste.|I hope you like it.
Quiero que vengas.|I want you to come.
Es mejor que lo hagas hoy.|It's better if you do it today.
Cuando tenga tiempo, te llamo.|When I have time, I'll call you.
Antes de que te vayas, una cosa.|Before you go, one thing.
No creo que sea verdad.|I don't think it's true.
Ojalá haga sol mañana.|I hope it's sunny tomorrow.
Deberías descansar.|You should rest.
Podríamos ir al cine.|We could go to the cinema.
¿Podrías ayudarme?|Could you help me?
Te lo dije.|I told you so.
Me lo pensaré.|I'll think about it.
No me queda otra.|I have no other choice.
Me he quedado sin batería.|My battery has died.
Se me han caído las llaves.|I've dropped my keys.
Me pilla de camino.|It's on my way.
Quedamos en la plaza.|Let's meet in the square.
¿Te paso a buscar?|Shall I pick you up?
Voy tirando.|I'm getting by.
Poco a poco.|Little by little.
Más vale tarde que nunca.|Better late than never.
Estás en las nubes.|You're daydreaming.
Tengo que ponerme las pilas.|I need to get my act together.
Me estás tomando el pelo.|You're pulling my leg.
He metido la pata.|I've put my foot in it.
¿Me echas una mano?|Can you give me a hand?
Es pan comido.|It's a piece of cake.
Cuesta un ojo de la cara.|It costs an arm and a leg.
No pasa nada, tranquilo.|It's fine, don't worry.
¿Cómo lo llevas?|How are you getting on?
¿A qué te dedicas?|What do you do (for work)?
Me dedico al marketing.|I work in marketing.
¿De dónde eres?|Where are you from?
Encantado de conocerte.|Pleased to meet you.
¡Cuánto tiempo!|Long time no see!
Nos vemos otro día.|See you another day.`;
