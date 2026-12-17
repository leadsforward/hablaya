// ---------- Placement: grammar + listening ----------
const PLACEMENT_GRAMMAR = [
  { lvl: "A1", q: "Yo ___ de Irlanda.", opts: ["soy", "estoy", "tengo", "hay"], a: 0, en: "I'm from Ireland." },
  { lvl: "A1", q: "¿Dónde ___ el baño?", opts: ["está", "es", "hay", "tiene"], a: 0, en: "Where's the bathroom?" },
  { lvl: "A2", q: "Me ___ mucho las tapas.", opts: ["gustan", "gusta", "gusto", "gustas"], a: 0, en: "I really like tapas." },
  { lvl: "A2", q: "Ayer ___ al médico.", opts: ["fui", "voy", "iré", "vaya"], a: 0, en: "Yesterday I went to the doctor." },
  { lvl: "A2", q: "Mañana ___ a llover.", opts: ["va", "voy", "vamos", "es"], a: 0, en: "It's going to rain tomorrow." },
  { lvl: "B1", q: "Cuando era pequeño, ___ en Londres.", opts: ["vivía", "viví", "he vivido", "viviré"], a: 0, en: "When I was little, I lived in London." },
  { lvl: "B1", q: "Esta mañana ___ un café con Ana.", opts: ["he tomado", "tomaba", "tomaré", "tome"], a: 0, en: "This morning I had a coffee with Ana. (Spain uses the perfect for today)" },
  { lvl: "B1", q: "Espero que ___ bien.", opts: ["estés", "estás", "estarás", "estabas"], a: 0, en: "I hope you're well." },
  { lvl: "B2", q: "Busco un piso que ___ terraza.", opts: ["tenga", "tiene", "tendrá", "tuvo"], a: 0, en: "I'm looking for a flat that has a terrace." },
  { lvl: "B2", q: "Si tuviera más tiempo, ___ más.", opts: ["leería", "leeré", "leo", "leía"], a: 0, en: "If I had more time, I'd read more." },
  { lvl: "C1", q: "Si me lo hubieras dicho, te ___ ayudado.", opts: ["habría", "había", "haya", "he"], a: 0, en: "If you'd told me, I would have helped you." },
  { lvl: "C1", q: "Por mucho que ___, no lo va a entender.", opts: ["se lo expliques", "se lo explicarás", "se lo explicabas", "se lo explicar"], a: 0, en: "However much you explain it to him, he won't get it." }
];

const PLACEMENT_LISTEN = [
  { lvl: "A1", es: "Hola, me llamo Carmen y vivo en Valencia.", opts: ["Hi, I'm Carmen and I live in Valencia.", "Hi, I'm calling Carmen in Valencia.", "Carmen is visiting Valencia tomorrow.", "Carmen used to live in Valencia."], a: 0 },
  { lvl: "A2", es: "Ayer fuimos al mercado y compramos fruta muy barata.", opts: ["Yesterday we went to the market and bought very cheap fruit.", "Tomorrow we'll go to the market to buy fruit.", "The market was closed yesterday.", "We sell cheap fruit at the market."], a: 0 },
  { lvl: "B1", es: "Si llegas antes que yo, espérame en la puerta del bar.", opts: ["If you get there before me, wait for me at the door of the bar.", "If I arrive late, go into the bar.", "Meet me at the bar after work.", "I'll wait for you inside the bar."], a: 0 },
  { lvl: "B2", es: "Me habría encantado ir, pero al final tuve que quedarme currando hasta tarde.", opts: ["I'd have loved to go, but in the end I had to stay working late.", "I loved going, but I left early for work.", "I'll go later after I finish working.", "I didn't want to go because I was tired."], a: 0 }
];

// ---------- Graded stories (comprehensible input + shadowing) ----------
const STORIES = [
  { id: "s1", lvl: "A1", title: "En la cafetería", lines: [
    ["Son las nueve de la mañana.", "It's nine in the morning."],
    ["Tom entra en la cafetería de su barrio.", "Tom walks into the café in his neighbourhood."],
    ["—¡Buenos días! ¿Qué te pongo?", "—Good morning! What can I get you?"],
    ["—Hola. Un café con leche y una tostada, por favor.", "—Hi. A white coffee and some toast, please."],
    ["—¿Con tomate o con mantequilla?", "—With tomato or with butter?"],
    ["—Con tomate y aceite, por favor.", "—With tomato and oil, please."],
    ["—Muy bien. ¿Para tomar aquí o para llevar?", "—Great. To have here or to take away?"],
    ["—Para tomar aquí. ¿Cuánto es?", "—To have here. How much is it?"],
    ["—Son tres euros con cincuenta.", "—That's three euros fifty."],
    ["—Aquí tiene. ¡Gracias, hasta mañana!", "—Here you go. Thanks, see you tomorrow!"]
  ], qs: [
    ["¿Qué pide Tom para comer?", ["Una tostada", "Un bocadillo", "Un cruasán"], 0],
    ["¿Cuánto cuesta todo?", ["3,50 €", "5,30 €", "2,50 €"], 0]
  ]},
  { id: "s2", lvl: "A1", title: "Mi barrio", lines: [
    ["Vivo en un piso pequeño en el centro.", "I live in a small flat in the centre."],
    ["Mi barrio es tranquilo y muy bonito.", "My neighbourhood is quiet and very pretty."],
    ["Cerca de mi casa hay una panadería, una farmacia y un bar.", "Near my house there's a bakery, a pharmacy and a bar."],
    ["Todos los días compro pan por la mañana.", "Every day I buy bread in the morning."],
    ["La panadera se llama Lola y es muy maja.", "The baker is called Lola and she's really nice."],
    ["Por la tarde, doy un paseo con mi mujer.", "In the afternoon, I go for a stroll with my wife."],
    ["Los domingos, las tiendas están cerradas.", "On Sundays, the shops are closed."],
    ["Pero los bares siempre están abiertos.", "But the bars are always open."]
  ], qs: [
    ["¿Cómo es el barrio?", ["Tranquilo y bonito", "Ruidoso y feo", "Grande y caro"], 0],
    ["¿Qué está abierto los domingos?", ["Los bares", "Las tiendas", "La farmacia"], 0]
  ]},
  { id: "s3", lvl: "A1", title: "En el mercado", lines: [
    ["—Buenos días. ¿Quién es el último?", "—Good morning. Who's last in the queue?"],
    ["—Soy yo, señora.", "—I am, madam."],
    ["—Gracias. Entonces voy después de usted.", "—Thanks. Then I'm after you."],
    ["—Hola, guapa. ¿Qué te pongo?", "—Hello, love. What can I get you?"],
    ["—Un kilo de tomates y medio kilo de fresas.", "—A kilo of tomatoes and half a kilo of strawberries."],
    ["—¿Algo más?", "—Anything else?"],
    ["—Sí, una lechuga. Nada más, gracias.", "—Yes, a lettuce. Nothing else, thanks."],
    ["—Son seis euros. ¿Quieres bolsa?", "—That's six euros. Do you want a bag?"],
    ["—No, gracias, traigo la mía.", "—No thanks, I've brought my own."]
  ], qs: [
    ["¿Qué pregunta la señora al llegar?", ["¿Quién es el último?", "¿Cuánto cuesta?", "¿Hay fresas?"], 0],
    ["¿Necesita bolsa?", ["No, trae la suya", "Sí, dos bolsas", "No lo dice"], 0]
  ]},
  { id: "s4", lvl: "A2", title: "El fin de semana pasado", lines: [
    ["El sábado pasado fuimos a la playa con unos amigos.", "Last Saturday we went to the beach with some friends."],
    ["Salimos de casa temprano porque hacía mucho calor.", "We left home early because it was very hot."],
    ["Por la mañana nadamos y tomamos el sol.", "In the morning we swam and sunbathed."],
    ["A mediodía comimos en un chiringuito: paella y sardinas.", "At midday we ate at a beach bar: paella and sardines."],
    ["Después de comer, mi marido se echó una siesta en la arena.", "After lunch, my husband had a nap on the sand."],
    ["Por la tarde, tomamos un helado en el paseo marítimo.", "In the afternoon, we had an ice cream on the seafront."],
    ["Volvimos a casa muy cansados pero muy contentos.", "We came home very tired but very happy."],
    ["El domingo no hicimos nada. ¡Fue perfecto!", "On Sunday we did nothing. It was perfect!"]
  ], qs: [
    ["¿Por qué salieron temprano?", ["Porque hacía calor", "Porque llovía", "Porque tenían prisa"], 0],
    ["¿Qué hicieron el domingo?", ["Nada", "Fueron a la playa", "Comieron paella"], 0]
  ]},
  { id: "s5", lvl: "A2", title: "Una cita con el médico", lines: [
    ["—Buenos días, ¿qué le pasa?", "—Good morning, what's the matter?"],
    ["—Llevo tres días con dolor de garganta y un poco de fiebre.", "—I've had a sore throat and a bit of a temperature for three days."],
    ["—¿Tiene tos?", "—Do you have a cough?"],
    ["—Sí, sobre todo por la noche. No duermo bien.", "—Yes, especially at night. I'm not sleeping well."],
    ["—Vamos a ver. Abra la boca, por favor.", "—Let's see. Open your mouth, please."],
    ["—Tiene la garganta inflamada. No es grave.", "—Your throat is inflamed. It's nothing serious."],
    ["—Le voy a recetar un jarabe. Tome una cucharada cada ocho horas.", "—I'm going to prescribe a syrup. Take a spoonful every eight hours."],
    ["—Y beba mucha agua. Si no mejora en una semana, vuelva.", "—And drink lots of water. If it doesn't get better in a week, come back."]
  ], qs: [
    ["¿Desde cuándo está enfermo?", ["Desde hace tres días", "Desde ayer", "Desde hace una semana"], 0],
    ["¿Cada cuánto tiene que tomar el jarabe?", ["Cada ocho horas", "Una vez al día", "Por la noche"], 0]
  ]},
  { id: "s6", lvl: "A2", title: "El vecino del quinto", lines: [
    ["En mi edificio vive un señor mayor que se llama Paco.", "In my building there lives an older man called Paco."],
    ["Siempre está en el ascensor cuando yo bajo.", "He's always in the lift when I go down."],
    ["Al principio, no entendía nada de lo que decía.", "At first, I didn't understand anything he said."],
    ["Habla muy rápido y se come las letras.", "He talks very fast and swallows his letters."],
    ["Pero ahora hablamos todos los días del tiempo y del fútbol.", "But now we talk every day about the weather and football."],
    ["Ayer me dio tomates de su huerto.", "Yesterday he gave me tomatoes from his vegetable garden."],
    ["Yo le hice una tarta para darle las gracias.", "I made him a cake to say thank you."],
    ["Ahora Paco dice que soy medio español.", "Now Paco says I'm half Spanish."]
  ], qs: [
    ["¿Por qué era difícil entender a Paco?", ["Hablaba rápido", "Hablaba en inglés", "No hablaba"], 0],
    ["¿Qué le dio Paco?", ["Tomates", "Una tarta", "Un libro"], 0]
  ]},
  { id: "s7", lvl: "B1", title: "Cuando llegamos a España", lines: [
    ["Cuando llegamos a España hace tres años, todo nos parecía nuevo.", "When we arrived in Spain three years ago, everything seemed new to us."],
    ["No sabíamos que la gente cenaba a las diez de la noche.", "We didn't know people had dinner at ten at night."],
    ["El primer mes, íbamos a los restaurantes a las siete y estaban vacíos.", "The first month, we'd go to restaurants at seven and they were empty."],
    ["Tampoco entendíamos por qué las tiendas cerraban a mediodía.", "We didn't understand why shops closed at midday either."],
    ["Poco a poco, nos acostumbramos al ritmo de aquí.", "Little by little, we got used to the pace here."],
    ["Ahora comemos a las dos, echamos la siesta y cenamos tarde.", "Now we have lunch at two, take a siesta and have dinner late."],
    ["Lo que más nos ha costado ha sido el idioma.", "What's been hardest for us has been the language."],
    ["Mi mujer lo habla bastante bien, pero yo todavía me pierdo cuando hablan rápido.", "My wife speaks it quite well, but I still get lost when people speak fast."],
    ["Por eso hemos decidido ponernos las pilas este año.", "That's why we've decided to get our act together this year."]
  ], qs: [
    ["¿Por qué los restaurantes estaban vacíos?", ["Porque iban demasiado pronto", "Porque estaban cerrados", "Porque era domingo"], 0],
    ["¿Qué ha sido lo más difícil?", ["El idioma", "La comida", "El calor"], 0]
  ]},
  { id: "s8", lvl: "B1", title: "El empadronamiento", lines: [
    ["Para empadronarnos, primero tuvimos que pedir cita previa por internet.", "To register at the town hall, first we had to book an appointment online."],
    ["La web no funcionaba, así que fuimos directamente al ayuntamiento.", "The website wasn't working, so we went straight to the town hall."],
    ["La funcionaria nos dijo que sin cita no podía atendernos.", "The civil servant told us she couldn't see us without an appointment."],
    ["Al final, conseguimos cita para dos semanas después.", "In the end, we got an appointment for two weeks later."],
    ["Ese día llevamos el pasaporte, el contrato de alquiler y una fotocopia de todo.", "That day we brought our passports, the rental contract and a photocopy of everything."],
    ["Nos faltaba un papel firmado por el propietario.", "We were missing a document signed by the landlord."],
    ["Menos mal que el propietario contestó al teléfono enseguida y nos lo mandó por correo.", "Thank goodness the landlord answered the phone right away and emailed it to us."],
    ["Salimos con el certificado en la mano. ¡Qué alivio!", "We left with the certificate in hand. What a relief!"]
  ], qs: [
    ["¿Por qué no los atendieron el primer día?", ["No tenían cita", "Faltaba el pasaporte", "Estaba cerrado"], 0],
    ["¿Quién les ayudó al final?", ["El propietario", "Un gestor", "Un vecino"], 0]
  ]},
  { id: "s9", lvl: "B1", title: "Una cena con amigos", lines: [
    ["El viernes nos invitaron a cenar unos amigos de Laura.", "On Friday some of Laura's friends invited us to dinner."],
    ["Llegamos a las nueve y media, con una botella de vino.", "We arrived at half past nine, with a bottle of wine."],
    ["Había tanta comida que pensábamos que venía más gente.", "There was so much food we thought more people were coming."],
    ["Todos hablaban a la vez y muy rápido, pero nadie se enfadaba.", "Everyone talked at the same time and very fast, but nobody got annoyed."],
    ["Después de cenar, nos quedamos dos horas de sobremesa.", "After dinner, we stayed chatting at the table for two hours."],
    ["Hablamos de política, de fútbol y de los precios de los pisos.", "We talked about politics, football and flat prices."],
    ["Yo entendí más de lo que esperaba, aunque hablé poco.", "I understood more than I expected, though I didn't say much."],
    ["La próxima vez quiero contar alguna historia yo también.", "Next time I want to tell a story myself too."]
  ], qs: [
    ["¿Qué llevaron a la cena?", ["Una botella de vino", "Un postre", "Flores"], 0],
    ["¿Cómo se sintió el narrador?", ["Entendió más de lo que esperaba", "No entendió nada", "Habló todo el tiempo"], 0]
  ]},
  { id: "s10", lvl: "B2", title: "Si pudiera elegir", lines: [
    ["Mi amiga Marta me preguntó el otro día dónde viviría si pudiera elegir cualquier ciudad.", "My friend Marta asked me the other day where I'd live if I could choose any city."],
    ["Le dije que, sinceramente, me quedaría aquí.", "I told her that, honestly, I'd stay here."],
    ["Aunque a veces echo de menos a mi familia, la calidad de vida es increíble.", "Although I sometimes miss my family, the quality of life is incredible."],
    ["Si no fuera por el calor de agosto, sería perfecto.", "If it weren't for the August heat, it would be perfect."],
    ["Ella se rió y me dijo que eso lo dice todo el mundo hasta que pasa un verano entero aquí.", "She laughed and told me everyone says that until they spend a whole summer here."],
    ["Luego me confesó que ella se iría a vivir a Irlanda sin pensarlo.", "Then she confessed she'd move to Ireland without a second thought."],
    ["No me lo podía creer: ¡quiere la lluvia que yo dejé atrás!", "I couldn't believe it: she wants the rain I left behind!"],
    ["Al final llegamos a la conclusión de que nadie está contento con lo que tiene.", "In the end we concluded that nobody is happy with what they've got."]
  ], qs: [
    ["¿Qué cambiaría el narrador de su ciudad?", ["El calor de agosto", "La gente", "La comida"], 0],
    ["¿Dónde viviría Marta?", ["En Irlanda", "En Madrid", "Aquí"], 0]
  ]},
  { id: "s11", lvl: "B2", title: "La avería", lines: [
    ["Hace una semana se nos estropeó la lavadora en pleno ciclo.", "A week ago our washing machine broke down mid-cycle."],
    ["Llamé al servicio técnico y me dijeron que vendrían en un plazo de 48 horas.", "I called the repair service and they said they'd come within 48 hours."],
    ["Pasaron cuatro días y no vino nadie, así que volví a llamar.", "Four days went by and nobody came, so I called again."],
    ["Esta vez me armé de paciencia y les expliqué que teníamos la ropa empapada dentro.", "This time I summoned my patience and explained that we had soaking clothes inside."],
    ["La chica, muy amable, me pidió disculpas y me dio una cita para el día siguiente.", "The woman, very kindly, apologised and gave me an appointment for the next day."],
    ["El técnico tardó diez minutos en arreglarla: era un filtro atascado.", "The technician took ten minutes to fix it: it was a blocked filter."],
    ["Me dijo que si lo hubiera limpiado antes, no habría pasado nada.", "He told me that if I'd cleaned it earlier, nothing would have happened."],
    ["Lo bueno es que hice toda la gestión en español y sin colgar ni una vez.", "The good thing is I handled the whole thing in Spanish without hanging up once."]
  ], qs: [
    ["¿Qué le pasaba a la lavadora?", ["Tenía un filtro atascado", "Estaba rota del todo", "No tenía luz"], 0],
    ["¿Cuántas veces llamó?", ["Dos veces", "Una vez", "Cuatro veces"], 0]
  ]},
  { id: "s12", lvl: "B2", title: "Las fiestas del pueblo", lines: [
    ["En agosto, el pueblo de al lado celebra sus fiestas patronales durante una semana entera.", "In August, the next village holds its patron saint festival for a whole week."],
    ["Hay verbena todas las noches, con orquesta en la plaza hasta las cinco de la mañana.", "There's an open-air dance every night, with a band in the square until five in the morning."],
    ["Los vecinos montan peñas y se pasan el día cocinando y cantando.", "Locals form social clubs and spend the day cooking and singing."],
    ["El año pasado una peña nos invitó a comer y acabamos bailando pasodobles con abuelos de ochenta años.", "Last year a club invited us to eat and we ended up dancing pasodobles with eighty-year-old grandparents."],
    ["Nadie nos preguntó de dónde éramos; simplemente nos pusieron un plato delante.", "Nobody asked where we were from; they simply put a plate in front of us."],
    ["Fue entonces cuando me di cuenta de que hablar el idioma no es solo una cuestión de gramática.", "That's when I realised that speaking the language isn't just a matter of grammar."],
    ["Es la puerta de entrada a una manera de vivir.", "It's the gateway to a way of life."],
    ["Este año queremos ir y poder charlar con todo el mundo sin miedo.", "This year we want to go and be able to chat with everyone without fear."]
  ], qs: [
    ["¿Hasta qué hora hay música?", ["Hasta las cinco de la mañana", "Hasta medianoche", "Hasta las dos"], 0],
    ["¿Qué entendió el narrador?", ["Que el idioma es más que gramática", "Que no le gustan las fiestas", "Que bailar es difícil"], 0]
  ]}
];

// ---------- Real-life missions (the bridge from app to fluency) ----------
const MISSIONS = {
  1: [
    "Order your coffee and breakfast entirely in Spanish, including '¿para tomar aquí o para llevar?'",
    "In any queue, ask '¿Quién es el último?' and reply when someone asks you.",
    "Greet 3 neighbours or shopkeepers and ask '¿Qué tal?' and listen to the answer.",
    "At the market or a shop, ask for an amount ('medio kilo de…') and answer '¿algo más?'",
    "Switch your phone's language to Spanish (and keep it that way).",
    "Watch 15 minutes of a Spanish series with SPANISH subtitles.",
    "Describe your day to your partner in Spanish for 3 minutes, without switching to English.",
    "Ask for the bill and add one compliment: 'Estaba todo buenísimo.'",
    "Listen to 15 minutes of a Spanish podcast for learners while walking.",
    "Send a 5-line WhatsApp in Spanish to a Spanish friend or neighbour.",
    "Phone a shop or restaurant and ask what time they open.",
    "Read the labels of 5 products out loud at the supermarket.",
    "Ask a stranger for directions, even if you already know the way."
  ],
  2: [
    "Tell someone what you did last weekend using the past tense (fui, comí, vimos…).",
    "Ask a waiter '¿Qué me recomienda?' and ask one follow-up question.",
    "Politely query something: 'Perdona, creo que hay un error en la cuenta.'",
    "Book a table or an appointment by phone, in Spanish only.",
    "Chat for 5 minutes with a neighbour about the weather, fiestas or football.",
    "Tell your partner a childhood story using the imperfect (cuando era pequeño…).",
    "Read a short news article (20minutos, El País) and summarise it out loud in 1 minute.",
    "Ask a pharmacist for advice about something minor.",
    "Go to an intercambio (language exchange) or a social event and talk to 2 people.",
    "Explain to someone why you moved to Spain and what you like most.",
    "Record a 1-minute voice note about your week and listen back for mistakes.",
    "Watch an episode of a Spanish show with Spanish subtitles, then explain the plot to your partner."
  ],
  3: [
    "Have a 10-minute conversation with someone new (bar, gym, park, neighbour).",
    "Give your opinion on something using 'creo que…' and 'no creo que + subjunctive'.",
    "Make plans with 'cuando + subjunctive': 'Cuando terminemos, vamos a…'",
    "Spend a whole evening with your partner speaking only Spanish. No exceptions.",
    "Watch a Spanish film without subtitles and tell your partner what you understood.",
    "Answer this aloud for 2 minutes: 'Si pudieras vivir en cualquier sitio, ¿dónde vivirías?'",
    "Handle a phone call with a company (telecom, electricity, bank) in Spanish.",
    "Tell a funny or embarrassing story at a dinner or bar.",
    "Ask someone for a recommendation (restaurant, place, series) and keep the chat going for 5 minutes.",
    "Explain something you know well (your job, a hobby) in Spanish for 3 minutes.",
    "Disagree politely with someone: 'Entiendo lo que dices, pero…'",
    "Do all your errands for one day without a single word of English."
  ]
};

const PHASES = [
  { n: 1, name: "Cimientos", en: "Foundations", days: [1, 30], goal: "Lock in the top ~400 words, present tense and the past (pretérito). Start speaking every day, even badly." },
  { n: 2, name: "Expansión", en: "Expansion", days: [31, 60], goal: "Reach ~700 words + 100 chunks. Tell stories in the past (imperfect vs pretérito), handle phone calls and complaints." },
  { n: 3, name: "Fluidez", en: "Fluency", days: [61, 90], goal: "Speak for minutes at a time: opinions, plans, hypotheticals (subjunctive + conditional). Live in Spanish." }
];

// ---------- Verb engine ----------
const PERSONS = ["yo", "tú", "él / ella / usted", "nosotros", "vosotros", "ellos / ustedes"];
const TENSES = {
  pres: { name: "Presente", en: "Present (I do / I'm doing)", cue: "Normalmente…", lvl: 0, tip: "Habits, facts, and things happening now. Also for near future: 'Mañana voy.'" },
  perf: { name: "Pretérito perfecto", en: "Present perfect (I have done)", cue: "Hoy… / Esta semana…", lvl: 1, tip: "In Spain, used for anything that happened TODAY or 'this week/year': 'Hoy he comido paella.'" },
  ind: { name: "Pretérito indefinido", en: "Simple past (I did)", cue: "Ayer… / El año pasado…", lvl: 1, tip: "Finished actions at a specific past time: 'Ayer fui al médico.'" },
  imp: { name: "Imperfecto", en: "Past habit / background (I used to / I was -ing)", cue: "Cuando era pequeño…", lvl: 2, tip: "Background, descriptions and habits in the past: 'Cuando vivía en Londres, llovía mucho.'" },
  fut: { name: "Futuro", en: "Future (I will)", cue: "El año que viene…", lvl: 2, tip: "Will / probability. In speech, 'voy a + infinitive' is more common for plans." },
  cond: { name: "Condicional", en: "Conditional (I would)", cue: "Si tuviera dinero…", lvl: 3, tip: "Would. Super useful for polite requests: '¿Podrías…?', 'Me gustaría…'" },
  subj: { name: "Presente de subjuntivo", en: "Present subjunctive", cue: "Espero que… / Cuando…", lvl: 3, tip: "After wishes, doubts, emotions, and 'cuando' for the future: 'Espero que vengas.' 'Cuando llegues, llámame.'" }
};
// Irregular & stem-changing verbs (only the irregular parts are listed; everything else is generated).
const VERB_DATA = {
  ser: { en: "to be", pres: "soy,eres,es,somos,sois,son", ind: "fui,fuiste,fue,fuimos,fuisteis,fueron", imp: "era,eras,era,éramos,erais,eran", subj: "sea,seas,sea,seamos,seáis,sean" },
  estar: { en: "to be (state/place)", pres: "estoy,estás,está,estamos,estáis,están", ind: "estuve,estuviste,estuvo,estuvimos,estuvisteis,estuvieron", subj: "esté,estés,esté,estemos,estéis,estén" },
  tener: { en: "to have", pres: "tengo,tienes,tiene,tenemos,tenéis,tienen", ind: "tuve,tuviste,tuvo,tuvimos,tuvisteis,tuvieron", fut: "tendr", subj: "tenga,tengas,tenga,tengamos,tengáis,tengan" },
  hacer: { en: "to do/make", pres: "hago,haces,hace,hacemos,hacéis,hacen", ind: "hice,hiciste,hizo,hicimos,hicisteis,hicieron", fut: "har", subj: "haga,hagas,haga,hagamos,hagáis,hagan", part: "hecho" },
  ir: { en: "to go", pres: "voy,vas,va,vamos,vais,van", ind: "fui,fuiste,fue,fuimos,fuisteis,fueron", imp: "iba,ibas,iba,íbamos,ibais,iban", subj: "vaya,vayas,vaya,vayamos,vayáis,vayan" },
  poder: { en: "can", pres: "puedo,puedes,puede,podemos,podéis,pueden", ind: "pude,pudiste,pudo,pudimos,pudisteis,pudieron", fut: "podr", subj: "pueda,puedas,pueda,podamos,podáis,puedan" },
  decir: { en: "to say", pres: "digo,dices,dice,decimos,decís,dicen", ind: "dije,dijiste,dijo,dijimos,dijisteis,dijeron", fut: "dir", subj: "diga,digas,diga,digamos,digáis,digan", part: "dicho" },
  ver: { en: "to see", pres: "veo,ves,ve,vemos,veis,ven", ind: "vi,viste,vio,vimos,visteis,vieron", imp: "veía,veías,veía,veíamos,veíais,veían", subj: "vea,veas,vea,veamos,veáis,vean", part: "visto" },
  dar: { en: "to give", pres: "doy,das,da,damos,dais,dan", ind: "di,diste,dio,dimos,disteis,dieron", subj: "dé,des,dé,demos,deis,den" },
  saber: { en: "to know", pres: "sé,sabes,sabe,sabemos,sabéis,saben", ind: "supe,supiste,supo,supimos,supisteis,supieron", fut: "sabr", subj: "sepa,sepas,sepa,sepamos,sepáis,sepan" },
  querer: { en: "to want", pres: "quiero,quieres,quiere,queremos,queréis,quieren", ind: "quise,quisiste,quiso,quisimos,quisisteis,quisieron", fut: "querr", subj: "quiera,quieras,quiera,queramos,queráis,quieran" },
  venir: { en: "to come", pres: "vengo,vienes,viene,venimos,venís,vienen", ind: "vine,viniste,vino,vinimos,vinisteis,vinieron", fut: "vendr", subj: "venga,vengas,venga,vengamos,vengáis,vengan" },
  poner: { en: "to put", pres: "pongo,pones,pone,ponemos,ponéis,ponen", ind: "puse,pusiste,puso,pusimos,pusisteis,pusieron", fut: "pondr", subj: "ponga,pongas,ponga,pongamos,pongáis,pongan", part: "puesto" },
  salir: { en: "to go out", pres: "salgo,sales,sale,salimos,salís,salen", fut: "saldr", subj: "salga,salgas,salga,salgamos,salgáis,salgan" },
  pensar: { en: "to think", pres: "pienso,piensas,piensa,pensamos,pensáis,piensan", subj: "piense,pienses,piense,pensemos,penséis,piensen" },
  volver: { en: "to come back", pres: "vuelvo,vuelves,vuelve,volvemos,volvéis,vuelven", subj: "vuelva,vuelvas,vuelva,volvamos,volváis,vuelvan", part: "vuelto" },
  pedir: { en: "to ask for", pres: "pido,pides,pide,pedimos,pedís,piden", ind: "pedí,pediste,pidió,pedimos,pedisteis,pidieron", subj: "pida,pidas,pida,pidamos,pidáis,pidan" },
  dormir: { en: "to sleep", pres: "duermo,duermes,duerme,dormimos,dormís,duermen", ind: "dormí,dormiste,durmió,dormimos,dormisteis,durmieron", subj: "duerma,duermas,duerma,durmamos,durmáis,duerman" },
  empezar: { en: "to start", pres: "empiezo,empiezas,empieza,empezamos,empezáis,empiezan", ind: "empecé,empezaste,empezó,empezamos,empezasteis,empezaron", subj: "empiece,empieces,empiece,empecemos,empecéis,empiecen" },
  seguir: { en: "to continue", pres: "sigo,sigues,sigue,seguimos,seguís,siguen", ind: "seguí,seguiste,siguió,seguimos,seguisteis,siguieron", subj: "siga,sigas,siga,sigamos,sigáis,sigan" },
  sentir: { en: "to feel", pres: "siento,sientes,siente,sentimos,sentís,sienten", ind: "sentí,sentiste,sintió,sentimos,sentisteis,sintieron", subj: "sienta,sientas,sienta,sintamos,sintáis,sientan" },
  conocer: { en: "to know (people)", pres: "conozco,conoces,conoce,conocemos,conocéis,conocen", subj: "conozca,conozcas,conozca,conozcamos,conozcáis,conozcan" },
  llegar: { en: "to arrive", ind: "llegué,llegaste,llegó,llegamos,llegasteis,llegaron", subj: "llegue,llegues,llegue,lleguemos,lleguéis,lleguen" },
  pagar: { en: "to pay", ind: "pagué,pagaste,pagó,pagamos,pagasteis,pagaron", subj: "pague,pagues,pague,paguemos,paguéis,paguen" },
  encontrar: { en: "to find", pres: "encuentro,encuentras,encuentra,encontramos,encontráis,encuentran", subj: "encuentre,encuentres,encuentre,encontremos,encontréis,encuentren" },
  hablar: { en: "to speak" }, trabajar: { en: "to work" }, vivir: { en: "to live" }, comer: { en: "to eat" },
  llamar: { en: "to call" }, comprar: { en: "to buy" }, tomar: { en: "to take/have" }, necesitar: { en: "to need" },
  escribir: { en: "to write", part: "escrito" }, aprender: { en: "to learn" }, abrir: { en: "to open", part: "abierto" },
  beber: { en: "to drink" }, esperar: { en: "to wait/hope" }, llevar: { en: "to carry/wear" }, quedar: { en: "to meet up" }
};
const VERB_ORDER = ["ser","estar","tener","hacer","ir","poder","decir","querer","hablar","vivir","comer","saber","ver","dar","venir","poner","salir","llegar","pensar","volver","trabajar","llamar","tomar","pedir","dormir","empezar","seguir","encontrar","conocer","sentir","comprar","necesitar","escribir","aprender","abrir","beber","esperar","llevar","quedar","pagar"];

function conjugate(inf, tense) {
  const v = VERB_DATA[inf] || {};
  if (v[tense] && tense !== "fut") return v[tense].split(",");
  const end = inf.slice(-2), stem = inf.slice(0, -2);
  const ar = end === "ar", er = end === "er";
  const E = {
    pres: ar ? ["o","as","a","amos","áis","an"] : er ? ["o","es","e","emos","éis","en"] : ["o","es","e","imos","ís","en"],
    ind: ar ? ["é","aste","ó","amos","asteis","aron"] : ["í","iste","ió","imos","isteis","ieron"],
    imp: ar ? ["aba","abas","aba","ábamos","abais","aban"] : ["ía","ías","ía","íamos","íais","ían"],
    subj: ar ? ["e","es","e","emos","éis","en"] : ["a","as","a","amos","áis","an"]
  };
  if (tense === "fut") { const s = v.fut || inf; return ["é","ás","á","emos","éis","án"].map(e => s + e); }
  if (tense === "cond") { const s = v.fut || inf; return ["ía","ías","ía","íamos","íais","ían"].map(e => s + e); }
  if (tense === "perf") { const p = v.part || (stem + (ar ? "ado" : "ido")); return ["he","has","ha","hemos","habéis","han"].map(h => h + " " + p); }
  return E[tense].map(e => stem + e);
}
