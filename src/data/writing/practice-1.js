/** Writing Practice 1 — transcribed from a YouTube writing test. See ./index.js for the data format. */
export default {
  id: 'writing-1',
  title: 'Writing Practice 1',
  sentences: [
    { prompt: "I can't believe how hot it is today.", response: '[How] [many] [degrees] [is] [it] [outside today]?', chunks: ['degrees', 'is', 'many', 'it', 'how', 'outside today'] },
    { prompt: 'You are going to the bookstore this afternoon, right?', response: '[Do] [you] [want] [me] [to get] [you anything]?', chunks: ['want', 'you', 'me', 'you anything', 'do', 'to get'] },
    { prompt: 'Did you hear any news about Tom?', response: '[He] [got] [a new] [job] [in the] [city].', chunks: ['he', 'a new', 'got', 'city', 'in the', 'job'] },
    { prompt: "I'm thinking of redecorating my room.", response: '[What] [colors are] [you] [going to] [choose]?', chunks: ['colors are', 'what', 'you', 'choose', 'going to'] },
    { prompt: "I can't find my phone anywhere.", response: '[I] [saw] it on [the] [kitchen] [table] [last].', chunks: ['last', 'the', 'table', 'saw', 'I', 'kitchen'] },
    { prompt: "I'm so tired after work.", response: '[Maybe] [you] [should] [take] [a] [little] [nap].', chunks: ['take', 'nap', 'you', 'a', 'should', 'maybe', 'little'] },
    { prompt: 'I really liked the lecture this morning.', response: '[Who] [was] [the] [professor]?', chunks: ['in', 'the', 'who', 'professor', 'was'] },
    { prompt: 'I might join the gym near campus.', response: '[Are] [any] [of] [your] [friends] [members] already?', chunks: ['any', 'members', 'are', 'of', 'friends', 'your'] },
    { prompt: 'My parents are visiting next week.', response: '[How] [long] [are] [they] [staying]?', chunks: ['they', 'for', 'how', 'staying', 'are', 'long'] },
    { prompt: 'The bakery downtown just reopened.', response: '[What] [types] [of] [bread] [are] [they] [offering]?', chunks: ['bread', 'offering', 'they', 'what', 'are', 'types', 'of'] },
  ],
  email: {
    scenario: 'You are the president of your university’s photography club. The club booked a guest speaker, but the speaker just canceled. Write an email to the club members.',
    instruction: 'Write an email to the club members. In your email, do the following:',
    bullets: ['Explain the situation.', 'Apologize for the inconvenience.', 'Suggest an alternative activity for the meeting.'],
    to: 'Club members',
    subject: 'Speaker Unable to Attend',
  },
  discussion: {
    course: 'sustainability',
    professor:
      'Many cities are investing in bike lanes to encourage cycling as a healthier and more environmentally friendly alternative to driving. Supporters argue that bike lanes reduce traffic, improve air quality, and promote exercise. Critics say they take up valuable road space and can cause accidents when cars and bikes mix. Do you think cities should continue to expand bike lane networks, or should they focus on other forms of transportation?',
    students: [
      { text: 'I think cities should continue to expand bike lanes because cycling is one of the cleanest forms of transport. It reduces pollution and helps people improve their health at the same time.' },
      { text: 'I don’t think expanding bike lanes should be the priority for most cities. Not everyone is able or willing to cycle, especially in places with bad weather or long commuting distances. Cities should invest more in public transport, which can benefit a larger number of people.' },
    ],
  },
}
