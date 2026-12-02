/** Writing Practice 15 — transcribed from a YouTube writing test. See ./index.js for the data format. */
export default {
  id: 'writing-15',
  title: 'Writing Practice 15',
  sentences: [
    { prompt: 'What are your plans after graduation?', response: "[I'm] [hoping] [to find] [a good] [job] [near] my house.", chunks: ['job', 'to find', 'near', 'hoping', 'a good', "I'm"] },
    { prompt: "I can't decide which phone to buy.", response: 'Choosing [one] [with] [a long] [battery life] [might be] [a good idea].', chunks: ['battery life', 'with', 'might be', 'one', 'a good idea', 'a long'] },
    { prompt: 'How did you learn to use that software?', response: 'I [watched] [the tutorials] [that] [were] [recommended] [by my colleague].', chunks: ['were', 'by my colleague', 'the tutorials', 'recommended', 'watched', 'that'] },
    { prompt: "I can't find my tablet stylus anywhere.", response: '[Have] [you] [checked] [where] [you] [last] used it?', chunks: ['checked', 'where', 'have', 'last', 'you', 'you'] },
    { prompt: 'What did your teacher tell you about your essay?', response: '[She] [said] that [the examples] [I] [had included] [were] [very effective].', chunks: ['the examples', 'had included', 'said', 'very effective', 'were', 'I', 'she'] },
    { prompt: 'Why are you looking through your old notes?', response: "[I'm] [checking] [to see] [whether] [I missed] [any] [important information].", chunks: ['checking', 'important information', 'whether', 'to see', 'any', 'I missed', "I'm"] },
    { prompt: 'What did you like most about your internship?', response: '[The people] [who] [worked] [with me] [were] [very supportive].', chunks: ['who', 'with me', 'very supportive', 'worked', 'the people', 'were'] },
    { prompt: 'This hotel was the best I’ve ever stayed at.', response: '[What] [was] [so] [special] [about] [it]?', chunks: ['so', 'about', 'what', 'it', 'was', 'special'] },
    { prompt: 'Why are you watching that video again?', response: "[I'm] [trying to] [understand] [what] [the speaker] [meant].", chunks: ['the speaker', 'trying to', 'understand', 'meant', 'what', "I'm"] },
    { prompt: 'ChatGPT keeps hallucinating.', response: '[Your conversation] [might] [have] [gotten] [too long].', chunks: ['too long', 'have', 'might', 'your conversation', 'gotten'] },
  ],
  email: {
    scenario: 'You registered for a lecture on modern art at a local museum, but you have not received the confirmation email that was supposed to arrive after registration.',
    instruction: "Write an email to the museum's event coordinator. In your email, do the following:",
    bullets: ['Explain when and how you registered.', 'Describe the problem with the confirmation.', 'Ask whether your registration was successfully received.'],
    to: 'Event Coordinator',
    subject: 'Registration confirmation',
  },
  discussion: {
    course: 'museum studies',
    professor:
      'Some people believe museums should offer free admission to everyone because they provide valuable educational and cultural experiences. Others argue that charging an entrance fee is necessary to help cover operating costs, preserve collections, and organize new exhibitions. In your opinion, should museums be free to the public, or should visitors continue paying for admission?',
    students: [
      { name: 'Leny', text: 'I support free museum admission because it allows more people to experience history, science, and art regardless of their financial situation. Museums provide educational opportunities for both children and adults, and removing admission fees can encourage more members of the community to visit regularly.' },
      { name: 'Peter', text: 'I think charging admission is reasonable because museums have significant operating costs. They need funding to preserve collections, organize exhibitions, and maintain their facilities. Without ticket revenue, many museums might have difficulty providing the same quality of educational experiences.' },
    ],
  },
}
