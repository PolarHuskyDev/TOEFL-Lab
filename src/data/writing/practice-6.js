/** Writing Practice 6 — transcribed from a YouTube writing test. See ./index.js for the data format. */
export default {
  id: 'writing-6',
  title: 'Writing Practice 6',
  sentences: [
    { prompt: 'Her presentation was impressive and extremely well-structured.', response: '[Clearly], [she] [was] [very] [prepared].', chunks: ['very', 'prepared', 'clearly', 'she', 'was'] },
    { prompt: 'The meeting ended much later than scheduled.', response: '[I] [didn’t] [expect] [it] [to] [last] [so] [long].', chunks: ['expect', 'didn’t', 'to', 'so', 'I', 'last', 'it', 'long'] },
    { prompt: 'The company plans to introduce a new policy next quarter.', response: '[How] [will] [employees] [be] [affected]?', chunks: ['affected', 'be', 'will', 'employees', 'how'] },
    { prompt: 'I’m not sure if I understood the requirements for this assignment correctly.', response: '[I] [suggest] [you] [speak] [with] [your instructor] [about] [this issue].', chunks: ['you', 'suggest', 'this issue', 'your instructor', 'about', 'speak', 'I', 'with'] },
    { prompt: 'The software update includes several new security features.', response: 'Please [explain] [how] [these] [features] [help] [protect] [users].', chunks: ['protecting', 'users', 'these', 'protect', 'features', 'help', 'explain', 'how'] },
    { prompt: 'We need to finish the group project before the deadline.', response: '[We] [should] [decide] [how] [to] [divide] [the] [tasks].', chunks: ['tasks', 'how', 'to', 'divide', 'decide', 'should', 'the', 'we'] },
    { prompt: 'Where will we meet to work on our group project?', response: '[The] [café] [where] [we] [usually] [study] [closes] [early] today.', chunks: ['today', 'café', 'early', 'closes', 'the', 'usually', 'where', 'we', 'study'] },
    { prompt: 'Why is it taking so long?', response: '[They] [are] [discussing] [whether] [the new policy] [will] [be] [effective].', chunks: ['whether', 'discussing', 'effective', 'will', 'they', 'the new policy', 'are', 'be'] },
    { prompt: 'A new documentary about global education systems was released last month.', response: '[Do] [you] [know] [if] [it] [is] [available] [on] [any] [streaming platforms]?', chunks: ['available', 'streaming platforms', 'any', 'is', 'on', 'if', 'it', 'know', 'you', 'do'] },
    { prompt: 'Do you know anyone here?', response: '[The] [woman] [wearing] [a blue dress] [is] [a] [very] [famous engineer].', chunks: ['is', 'very', 'famous engineer', 'a', 'woman', 'wearing', 'the', 'a blue dress'] },
  ],
  email: {
    scenario: 'Your campus café increased its prices. Because the café is a popular and convenient place for students to buy meals between classes, many students are now discussing the higher prices and expressing concerns about affordability.',
    instruction: 'Write an email to the student council. In your email, do the following:',
    bullets: ['Describe the problem.', 'Share student opinions.', 'Suggest possible solutions.'],
    to: 'Student Council',
    subject: 'Concern about price increase',
  },
  discussion: {
    course: 'psychology',
    professor:
      'Philosophers have long debated the primary purpose of education. Some argue that education should mainly prepare individuals for the workforce and economic productivity, while others believe its central goal is to cultivate critical thinking, ethical awareness, and personal development. Given these differing perspectives, which purpose of education do you consider more important?',
    students: [
      { name: 'Hannah', text: 'Education should prioritize critical thinking because this skill is valuable in every aspect of life. Individuals who think critically can solve problems, evaluate information carefully, and adapt successfully to changing circumstances.' },
      { name: 'Samuel', text: 'I believe preparing students for employment is more important since financial stability strongly influences quality of life. Education that develops practical skills helps individuals secure jobs, achieve independence, and contribute productively to society.' },
    ],
  },
}
