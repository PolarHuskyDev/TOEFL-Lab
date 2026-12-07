/**
 * Written feedback on finished writing attempts, shown in the review. Keyed by session id
 * (copy it from "Export for evaluation" in the review).
 *
 * Format:
 * {
 *   [sessionId]: {
 *     summary?: string,                     // overall comment, shown at the top
 *     sentences?: { [index]: string },      // comment per Build a Sentence question (0-based)
 *     email?: TaskFeedback,
 *     discussion?: TaskFeedback,
 *   }
 * }
 *
 * TaskFeedback: {
 *   score: 0–5,                             // ETS rubric score given by the evaluator
 *   strengths?: string[],
 *   issues?: { quote?: string, fix?: string, note: string }[], // quote = your words, fix = better version
 *   tips?: string[],
 *   improved?: string,                      // rewritten version of the response
 * }
 */
export const WRITING_FEEDBACK = {
  // Writing Practice 1 — 2026-12-02
  '44ecba70-7897-4a3f-9359-e9cd1036f9bf': {
    summary:
      'Buen resultado en Build a Sentence (8/10): los dos fallos son de orden de palabras en preguntas. En las tareas escritas se entiende lo que quieres decir y en la discusión aportas un ejemplo propio muy bueno (La Paz), pero bajan la nota la falta de un punto pedido en el email y los errores de ortografía y de calco del español (soul/suelo, plane/plano, irracional, In this days).\n\nPrioridades: 1) cumplir los tres puntos del email uno por uno; 2) revisar 1 minuto al final buscando ortografía y "this/these"; 3) en la discusión, decir tu postura en la primera frase y explicar por qué la matizas.',
    sentences: {
      0: 'En preguntas con "how many + sustantivo" el verbo va antes del sujeto: How many degrees IS IT outside today? "it is" es el orden de una afirmación; solo se usa en preguntas indirectas ("Do you know how many degrees it is?").',
      7: '"any of your friends" es el sujeto: "¿Alguno de tus amigos ya es miembro?". El patrón es any/some/none + of + your/the + plural, y en la pregunta va después de "are": Are [any of your friends] members already? "members of any" no tiene sentido.',
    },
    email: {
      score: 3,
      strengths: [
        'Formato correcto: saludo, párrafos y despedida con tu nombre.',
        'Explicas la situación desde la primera frase y terminaste dentro de los 7 minutos.',
        'Buena intención de proponer una solución (buscar otro ponente).',
      ],
      issues: [
        {
          note: 'Falta uno de los tres puntos: la tarea pide sugerir una ACTIVIDAD alternativa para la reunión (un photo walk, un taller de edición, compartir fotos…). Buscar otro ponente o cancelar no es una actividad alternativa. Un punto sin cumplir limita la nota a 3 como máximo.',
        },
        {
          quote: 'I\'m sorry to have to tell you',
          fix: 'I sincerely apologize for the inconvenience',
          note: 'Expresa pesar, pero no es una disculpa clara por las molestias, que era otro de los puntos. Hazla explícita.',
        },
        { quote: 'Dear members of photography club', fix: 'Dear photography club members', note: 'Falta "the" (members of the photography club), o usa la forma más corta.' },
        {
          quote: 'our guest speaker just canceled for the booked activity',
          fix: 'the guest speaker we booked for our next meeting has just canceled',
          note: '"cancel for" no se usa así; con "just" usa present perfect.',
        },
        { quote: 'in order to not lose the loggistics already done', fix: 'so that the preparations we have already made are not wasted', note: 'Ortografía: logistics. "logistics already done" suena a traducción literal.' },
        { quote: "if we wouldn't find a replace", fix: "if we can't find a replacement", note: 'En condicionales reales: if + presente. "replace" es verbo; el sustantivo es "replacement".' },
        { quote: 'inform the attentands', fix: 'inform the attendees', note: 'Ortografía: attendees (asistentes).' },
        { quote: 'Please, we can do the best to save this activity.', fix: "Let's do our best to save this activity.", note: 'Para proponer algo en grupo usa "Let\'s"; "do our best", no "do the best".' },
        { quote: 'Best regarts', fix: 'Best regards', note: 'Ortografía.' },
      ],
      tips: [
        'Antes de escribir, apunta los 3 puntos y dedica 1–2 frases a cada uno, en orden. Los evaluadores lo revisan como una lista.',
        'Añade un detalle concreto a cada punto (cuándo, dónde, qué haremos) para "elaborar", que es lo que separa un 3 de un 4–5.',
        'Reserva el último minuto para revisar ortografía.',
      ],
      improved:
        "Dear photography club members,\nI'm sorry to let you know that the guest speaker we booked for our next meeting has just canceled. I sincerely apologize for the inconvenience, especially since many of you were looking forward to the talk.\nSince the room is already reserved, I suggest we keep the meeting and turn it into a photo walk around campus instead. We could meet at the usual time, take photos for an hour, and then come back to share our best shots. In the meantime, I will contact other speakers so we can reschedule the talk.\nPlease reply to this email if you have any other ideas.\nBest regards,\nWilber",
    },
    discussion: {
      score: 3,
      strengths: [
        'El ejemplo de La Paz es una contribución propia y concreta: justo lo que pide "make a contribution in your own words".',
        'Das razones (costo de un vehículo, trayectos cortos) y consideras el otro lado del debate.',
        'Llegas a ~100 palabras y organizas en dos párrafos con conectores (Furthermore, On the other hand).',
      ],
      issues: [
        {
          note: 'Postura poco clara: empiezas con "I agree… cities should invest more in bike lanes" y terminas diciendo que es mejor invertir en transporte público. Si tu opinión es "depende de la geografía", dilo en la primera frase.',
        },
        { quote: 'I agree with my classmate', fix: 'I partly agree with the first student', note: 'Di con quién estás de acuerdo; hay dos compañeros con posturas opuestas.' },
        { quote: 'shoud', fix: 'should', note: 'Ortografía.' },
        { quote: 'In this days, not everyone can invest on a vehicle', fix: 'These days, not everyone can afford a vehicle', note: '"this" + plural → "these". "afford" = poder pagar; "invest in", no "on".' },
        { quote: 'it is irracional to take public transport or drive just few blocks', fix: 'it is irrational to take public transport or drive just a few blocks', note: '"irrational" con una r antes de -ational. "a few" = unos pocos; "few" solo = casi ninguno.' },
        { quote: 'there are cities that the soul is not plane', fix: 'there are cities where the ground is not flat', note: 'Calco del español: suelo = ground (soul = alma), plano = flat (plane = avión). Con lugares usa "where".' },
        { quote: 'In this types of cities cycling is much more dificult', fix: 'In these types of cities, cycling is much more difficult', note: '"these" + plural; ortografía: difficult.' },
        { quote: 'Is easy to go to down direction than return', fix: 'It is easy to ride downhill, but hard to come back up', note: 'En inglés el sujeto "it" es obligatorio. "downhill/uphill" para pendientes.' },
        { quote: 'Although, mountains make some routes longer cycling than walking', fix: 'In fact, on some steep routes it is slower to cycle than to walk', note: '"Although" une dos ideas en una frase, no inicia una idea nueva. Para añadir usa "In fact" o "Moreover".' },
        { quote: 'So in this cities is better invest on public transport', fix: 'So in these cities, it is better to invest in public transport', note: 'these + plural, sujeto "it", "to invest in".' },
      ],
      tips: [
        'Estructura de 4 frases fijas: postura → razón + ejemplo → reacción a un compañero por su nombre → conclusión.',
        'Te pasaste 17 s de los 10 minutos: escribe primero y deja 1 minuto para revisar.',
        'Busca 120–150 palabras; con 100 justas cualquier error pesa más.',
      ],
      improved:
        "I partly agree with the first student: in many cities, expanding bike lanes is a smart investment. These days, not everyone can afford a car, and for short trips of five or six blocks, taking a bus or driving makes little sense. A safe bike lane gives people a cheap, healthy and fast option.\nHowever, I think the answer depends on geography. In cities that are not flat, such as La Paz, Bolivia, cycling is much more difficult. Riding downhill is easy, but coming back up is exhausting, and on some steep routes it is actually faster to walk. In places like this, bike lanes would help very few people, so investing in public transport, like La Paz's cable cars, is the better choice. In short, each city should decide based on its terrain.",
    },
  },

  // Writing Practice 2 — 2026-12-07
  'bb84786b-3741-4773-b06e-e79993d90762': {
    summary:
      'Muy buen Build a Sentence (9/10): solo fallaste la posición de "ever". En las dos tareas escritas se entiende tu idea y la estructura es correcta (saludo/cierre en el email; postura + compañeros + idea nueva en la discusión), pero los errores de ortografía y los calcos del español (perjudicial, pass time, more happy) y algunas frases sin verbo bajan ambas a 3/5.\n\nPrioridades: 1) en el email, desarrolla cada punto con una frase completa (por qué necesitas la sala = examen concreto; qué solución quieres ahora); 2) reserva el último minuto para revisar ortografía (writing, been, regards, heard, mention); 3) usa comparativos correctos: happier, more … than.',
    sentences: {
      1: '"ever" va entre el auxiliar y el participio: Have you EVER been there? El orden es auxiliar (have) + sujeto (you) + adverbio de frecuencia (ever/never/already) + participio (been). "been ever" suena a español ("¿has estado alguna vez?").',
    },
    email: {
      score: 3,
      strengths: [
        'Formato correcto: saludo, frase de cortesía inicial, cierre y firma.',
        'Describes el problema desde el principio y terminaste dentro de los 7 minutos.',
        'Tono educado al pedir ("Would it be possible…").',
      ],
      issues: [
        {
          note: 'Puntos pedidos incompletos: "por qué necesitas la sala" queda en una frase rota ("due we are in exam dates") y la solución que pides es solo para el futuro (actualizar la plataforma). Pide también algo para ti ahora: otra sala, una nueva reserva o prioridad esta semana.',
        },
        { quote: 'I am writting', fix: 'I am writing', note: 'Ortografía: writing lleva una sola t.' },
        { quote: 'I reversed with anticipation', fix: 'I reserved a room in advance', note: '"reverse" = invertir/dar marcha atrás. "con anticipación" = in advance ("anticipation" es expectativa).' },
        { quote: 'when I go to the room, it was already in use', fix: 'when I went to the room, it was already in use', note: 'Mantén el pasado en toda la historia: went.' },
        { quote: 'This inconvenience was really perjudicial for me', fix: 'This was a serious problem for me', note: '"perjudicial" no existe en inglés; usa harmful, a problem o "it affected my studies".' },
        { quote: 'Specifically, due we are in exam dates.', fix: 'I needed the room because I have final exams this week.', note: 'Frase sin verbo principal. "due" necesita "to" + sustantivo (due to my exams); con sujeto y verbo usa "because". "exam dates" → exam period / final exams.' },
        { quote: 'in order to avoid this happen again in the future.', fix: 'to prevent this from happening again?', note: '"avoid" va con -ing, pero aquí suena mejor "prevent this from happening". Es una pregunta: termina con "?".' },
        { quote: 'Best regarts', fix: 'Best regards', note: 'Ortografía.' },
      ],
      tips: [
        'Una frase o dos por cada punto del enunciado, en el mismo orden: problema → por qué necesitas la sala → qué solución pides.',
        'Da un detalle concreto (día, hora, número de sala, examen de qué materia): eso es la "elaboración" que puntúa ETS.',
        'Apunta a 100–120 palabras; con 81 queda poco desarrollado.',
      ],
      improved:
        'Dear Library Staff,\nI hope this email finds you well. I am writing about a problem with my study room reservation. I booked Room 3 online two days in advance for Tuesday at 4 p.m., but when I arrived, another group was already using it.\nThis was a serious problem for me because I have my final exams this week, and I needed a quiet place to prepare with my study group. We ended up studying in the noisy main hall.\nWould it be possible to reserve another room for me this Thursday afternoon? I would also suggest checking the booking system so that this does not happen to other students.\nThank you for your time and help.\nBest regards,\nWilber',
    },
    discussion: {
      score: 3,
      strengths: [
        'Postura clara en la primera frase.',
        'Mencionas a los dos compañeros y dices con cuál estás de acuerdo y por qué.',
        'Aportas ideas nuevas (familia, creatividad) con "Beyond what has already been mentioned", un buen conector.',
        'Llegaste a 107 palabras.',
      ],
      issues: [
        { quote: 'workweek of four days will be better for the society', fix: 'a four-day workweek would be better for society', note: 'Compuesto con número delante: a four-day workweek (sin -s en "day"). "society" en general va sin "the". "would" para algo hipotético.' },
        { quote: 'While student 2 doesn´t support it, because of attention needed on some companies.', fix: 'While Student 2 argues that some industries need constant attention, I agree more with Student 1 that people work better when they are well rested.', note: 'Una frase que empieza por "While" necesita una oración principal: únela a la siguiente. Usa el apóstrofo recto (doesn’t / doesn\'t), no la tilde ´.' },
        { quote: 'ben', fix: 'been', note: 'Ortografía.' },
        { quote: 'people will be more happy', fix: 'people would be happier', note: 'Adjetivos cortos: happy → happier (no "more happy").' },
        { quote: 'they could pass more time with their family', fix: 'they could spend more time with their families', note: 'Calco: "pasar tiempo" = spend time. "pass time" significa entretenerse/matar el tiempo.' },
        { quote: 'Sometime I head about a research that mencion', fix: 'I once heard about research showing', note: '"heard" (oír), no "head" (cabeza). "research" es incontable: sin "a". "mention" con t; aquí mejor "showing/found".' },
        { quote: 'more revolutionary ideas that people that are working most time', fix: 'more creative ideas than people who work most of the time', note: 'Comparativo: more … THAN. Para personas, "who". "most of the time".' },
        { quote: 'So even if people do not need that extra day, maybe it will be better for the companies.', note: 'La conclusión no queda clara: ¿quieres decir que el día libre beneficia a las empresas aunque la gente no lo necesite? Dilo directamente: "So a shorter week could benefit companies as well as workers."' },
      ],
      tips: [
        'Usaste los 10 minutos completos: escribe más rápido el borrador y deja 1 minuto para revisar ortografía.',
        'Desarrolla la idea nueva con un ejemplo concreto (un país o empresa que lo haya probado) en vez de "a research".',
        'Busca 120–150 palabras con frases completas; cuantas menos frases rotas, más sube la nota.',
      ],
      improved:
        'In my opinion, a four-day workweek would be better for society. While Student 2 argues that some industries need constant attention, I agree more with Student 1 that people work better when they are well rested.\nBeyond what has already been mentioned, I think people would be happier and could spend more time with their families. I once read about research showing that employees with more free time come up with more creative ideas than those who work most of the time. For example, when Iceland tested shorter workweeks, many workplaces kept the same productivity. So a four-day week could benefit companies as well as workers, as long as businesses that need constant service organize their staff in shifts.',
    },
  },
}

export function getWritingFeedback(sessionId) {
  return WRITING_FEEDBACK[sessionId] ?? null
}
