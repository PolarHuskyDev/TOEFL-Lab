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
}

export function getWritingFeedback(sessionId) {
  return WRITING_FEEDBACK[sessionId] ?? null
}
