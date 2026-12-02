/** Writing Practice 2 — transcribed from a YouTube writing test. See ./index.js for the data format. */
export default {
  id: 'writing-2',
  title: 'Writing Practice 2',
  sentences: [
    { prompt: "I'm worried about the math test tomorrow.", response: '[We] [could] [have] [a study] [session] [tonight].', chunks: ['session', 'has', 'tonight', 'have', 'we', 'could', 'a study'] },
    { prompt: 'The café near the park has great coffee.', response: '[Have] [you] [ever] [been] [there]?', chunks: ['there', 'ever', 'been', 'have', 'you', 'to'] },
    { prompt: 'My cousin is getting married in July.', response: '[Where] [is] [the] [wedding] [held]?', chunks: ['wedding', 'where', 'the', 'held', 'is'] },
    { prompt: 'I lost my umbrella this morning.', response: '[You] [could] [get] another [one] [at the] [store].', chunks: ['could', 'one', 'store', 'go', 'you', 'get', 'to', 'at the'] },
    { prompt: 'Our professor canceled class today.', response: '[We’ll] [have] [an] online [meeting] [instead].', chunks: ['a', 'meeting', 'an', 'have', 'instead', 'we’ll'] },
    { prompt: "I'm looking for a part-time job.", response: '[Where] [are] [you] [going] [to] [apply]?', chunks: ['apply', 'job', 'where', 'to', 'going', 'are', 'you'] },
    { prompt: 'My friend just moved into a new apartment.', response: '[How] [much] [rent] [does] [he] [pay]?', chunks: ['he', 'much', 'how', 'rent', 'does', 'pay'] },
    { prompt: 'The concert tickets sold out fast.', response: '[When] [do] [you] [think] [they will] [have] [another] [concert]?', chunks: ['another', 'think', 'concert', 'they will', 'you', 'have', 'when', 'do'] },
    { prompt: 'I need to print my assignment.', response: '[The] [printers] [are] [on the] [second] [floor].', chunks: ['printers', 'the', 'on the', 'floor', 'second', 'are'] },
    { prompt: 'I really liked the restaurant we tried yesterday.', response: '[What] [was] [your] [favorite] [dish] [there]?', chunks: ['dish', 'favorite', 'your', 'was', 'what', 'there'] },
  ],
  email: {
    scenario: 'You reserved a study room in the library, but when you arrived, it was already occupied.',
    instruction: 'Write an email to the library staff. In your email, do the following:',
    bullets: ['Describe the problem.', 'Explain why you need the room.', 'Ask for a solution.'],
    to: 'Library staff',
    subject: 'Study Room Reservation',
  },
  discussion: {
    course: 'social studies',
    professor:
      'Some countries have recently shortened the standard workweek to four days instead of five. Supporters say this leads to better work-life balance, higher productivity, and happier employees. Critics worry that it could harm businesses and reduce overall output. Do you think a four-day workweek is a good idea? Why or why not?',
    students: [
      { text: 'I think a four-day workweek is a great idea because people are more productive when they rest more. Working fewer but more focused days can improve results and give employees more time for family and relaxation.' },
      { text: 'I don’t support a shorter workweek because some industries need constant attention. Paying the same salary for fewer hours could hurt businesses, and some employees might still work long, stressful days.' },
    ],
  },
}
