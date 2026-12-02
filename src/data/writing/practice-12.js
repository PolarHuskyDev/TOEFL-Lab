/** Writing Practice 12 — transcribed from a YouTube writing test. See ./index.js for the data format. */
export default {
  id: 'writing-12',
  title: 'Writing Practice 12',
  sentences: [
    { prompt: "Why didn't you come to class yesterday?", response: "[I] [wasn't] [feeling] [very] [well].", chunks: ['feeling', 'very', "wasn't", 'I', 'well'] },
    { prompt: 'Why are you comparing these two laptops?', response: "[I'm] [trying to] [decide] [which] [one] [to buy].", chunks: ['decide', 'to buy', 'trying to', 'one', 'which', "I'm"] },
    { prompt: 'What did your parents say about your plan?', response: '[They] [said] [that] [it] [sounded] [very promising].', chunks: ['very promising', 'sounded', 'said', 'it', 'that', 'they', 'planned'] },
    { prompt: 'What did you think of the movie?', response: '[It] [was] [much] [better] [than] [I expected].', chunks: ['I expected', 'much', 'than', 'was', 'better', 'it'] },
    { prompt: 'Why did you buy a new laptop?', response: '[My] [old one] [stopped] [working] [properly].', chunks: ['properly', 'buying', 'stopped', 'old one', 'my', 'working'] },
    { prompt: "I'm thinking about starting my own business.", response: 'What [kind of] [company] [are] [you] [interested in] [setting up]?', chunks: ['interested in', 'company', 'are', 'setting up', 'kind of', 'you'] },
    { prompt: "I haven't seen Mark in months.", response: '[Do] [you] [happen to] [know] [where] [he] [is working now]?', chunks: ['is working now', 'know', 'happen to', 'he', 'where', 'do', 'you'] },
    { prompt: "I'm trying to learn how to cook better.", response: '[What] [dishes] [would] [you like] [to learn] to make?', chunks: ['dishes', 'to learn', 'would', 'what', 'you like'] },
    { prompt: 'What did your friend ask about your course?', response: '[She] [wanted to] [know] [how difficult] [it] [was].', chunks: ['it', 'how difficult', 'know', 'wanted to', 'was', 'she'] },
    { prompt: "I'm considering moving abroad after graduation.", response: 'Have [you thought] [about] [which country] [would suit] [you] [best]?', chunks: ['would suit', 'you', 'about', 'best', 'which country', 'you thought'] },
  ],
  email: {
    scenario: 'You are taking an online certification course. Last night, the platform suddenly stopped saving your quiz answers, and you lost most of your work when you refreshed the page.',
    instruction: 'Write an email to technical support. In your email, do the following:',
    bullets: ['Describe the technical problem you experienced.', 'Explain when it happened and how much work was lost.', 'Ask whether your progress can be recovered or the deadline extended.'],
    to: 'support@skillmasteracademy.com',
    subject: 'Quiz Issue',
  },
  discussion: {
    course: 'psychology',
    professor:
      'Many people believe multitasking helps them become more productive because they can handle several responsibilities at once. However, cognitive research suggests that rapidly switching between tasks may reduce focus and increase errors. What do you think: Is multitasking generally an effective productivity strategy, or is focusing on one task at a time better? Why?',
    students: [
      { name: 'Shaira', text: 'I think multitasking can be effective for simple tasks. For example, answering routine emails while waiting for files to load may save time. Some activities require little mental effort, so combining them is practical. I think multitasking is useful when tasks are not too demanding.' },
      { name: 'Henry', text: 'I think focusing on one task at a time is better because concentration improves quality. Constantly switching attention wastes mental energy and increases mistakes. Complex tasks especially require deep focus to be done well. In my opinion, single-tasking leads to better long-term productivity.' },
    ],
  },
}
