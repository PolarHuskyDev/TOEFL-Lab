/** Writing Practice 10 — transcribed from a YouTube writing test. See ./index.js for the data format. */
export default {
  id: 'writing-10',
  title: 'Writing Practice 10',
  sentences: [
    { prompt: 'My internet connection has been unstable all week.', response: '[Has] [the issue] [been] [reported] [to] [your provider]?', chunks: ['reported', 'the issue', 'has', 'your provider', 'to', 'been'] },
    { prompt: 'I’m thinking about volunteering on weekends.', response: '[What] [kind] [of] [work] [would] [you] [enjoy doing]?', chunks: ['kind', 'what', 'work', 'enjoy doing', 'you', 'of', 'would'] },
    { prompt: 'I accidentally deleted an important file.', response: '[The document] [might] [still be] [stored] [in the] [recycle] [bin].', chunks: ['recycle', 'still be', 'stored', 'bin', 'in the', 'might', 'the document'] },
    { prompt: "I'm planning a trip to Japan next year.", response: '[Have] [you decided] [which cities] [you] [want to] [visit]?', chunks: ['visit', 'have', 'want to', 'which cities', 'you', 'you decided'] },
    { prompt: 'I heard that Emma quit her job.', response: '[Do] [you] [know] [why] [she] [decided] [to] [leave]?', chunks: ['why', 'know', 'leave', 'to', 'decided', 'do', 'she', 'you'] },
    { prompt: 'The meeting was canceled this morning.', response: '[Do] [you] [know] [who] [made] [that] [decision]?', chunks: ['that', 'who', 'know', 'decision', 'do', 'made', 'you'] },
    { prompt: "I'm trying to choose a topic for my research paper.", response: '[What] [subjects] [are] [you] [interested] [in] [writing] [about]?', chunks: ['writing', 'interested', 'subjects', 'are', 'about', 'what', 'in', 'you'] },
    { prompt: "My package still hasn't arrived.", response: '[Have] [you] [contacted] [the] [company] [that] [shipped] [it]?', chunks: ['company', 'contacted', 'shipped', 'have', 'the', 'that', 'you', 'it'] },
    { prompt: "I'm thinking about taking a gap year after university.", response: '[That] [sounds like] [a good] [opportunity] [to gain] [some] [life experience].', chunks: ['to gain', 'opportunity', 'sounds like', 'some', 'a good', 'that', 'life experience'] },
    { prompt: "I'm considering applying for a scholarship.", response: '[Applying early] [usually increases] [your chances] [of being] [accepted].', chunks: ['accepted', 'usually increases', 'your chances', 'of being', 'applying early'] },
  ],
  email: {
    scenario: 'Your friend Sophie recently adopted a cat from a local animal shelter. You have not spoken to her for several weeks, and you are curious about the cat’s personality and whether having a pet has changed her daily routine.',
    instruction: 'Write an email to your friend. In your email, do the following:',
    bullets: ['Ask about the cat’s personality and behavior.', 'Ask how your friend is adjusting to pet ownership.', 'Suggest meeting soon so you can see the cat.'],
    to: 'sophie.miller89@gmail.com',
    subject: 'Your New Cat',
  },
  discussion: {
    course: 'economics',
    professor:
      'In many countries, people are using digital payment methods more frequently than cash. Supporters of a cashless society argue that electronic payments are faster, safer, and more convenient. However, others believe cash should remain important because not everyone has equal access to technology, and digital systems can fail. In your opinion, should societies move toward becoming mostly cashless?',
    students: [
      { name: 'Andrea', text: 'I support digital payments because they make everyday transactions much more convenient. People no longer need to carry large amounts of money, and payments can be completed almost instantly. Digital systems also make it easier to track spending and reduce certain types of crime.' },
      { name: 'Joshua', text: 'I think cash should continue to play an important role. Some people, especially older adults, may struggle with digital technology. In addition, technical problems or power outages could prevent people from accessing their money when they need it.' },
    ],
  },
}
