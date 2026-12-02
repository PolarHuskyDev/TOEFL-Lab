/** Writing Practice 7 — transcribed from a YouTube writing test. See ./index.js for the data format. */
export default {
  id: 'writing-7',
  title: 'Writing Practice 7',
  sentences: [
    { prompt: 'I don’t know what brushes to buy for our art project.', response: '[Whichever] [you] [buy] [will] [work].', chunks: ['buy', 'will', 'you', 'whichever', 'work'] },
    { prompt: 'What are we waiting for?', response: '[We] [can’t] [start] the [meeting] [unless] [everyone] [joins].', chunks: ['start', 'everyone', 'joins', 'can’t', 'unless', 'meeting', 'we'] },
    { prompt: 'Is going to sleep on time that important?', response: '[Getting] [enough] [sleep] [improves] [concentration].', chunks: ['sleep', 'improves', 'getting', 'enough', 'concentration'] },
    { prompt: 'The deadlines are too short.', response: '[Working] [under] [time] [pressure] [can] [increase] [anxiety].', chunks: ['under', 'anxiety', 'can', 'increase', 'working', 'time', 'pressure'] },
    { prompt: 'What were you talking about with Lucy?', response: '[She] [asked] [whether] [we] [needed] [additional] [materials].', chunks: ['whether', 'additional', 'asked', 'materials', 'she', 'we', 'needed'] },
    { prompt: 'The professor explained the concept again during the lecture today.', response: '[That’s] [because] [I] [didn’t] [fully understand] [it] [and asked] [for clarification].', chunks: ['for clarification', 'and asked', 'because', 'didn’t', 'fully understand', 'that’s', 'I', 'it'] },
    { prompt: 'Is the meeting already over?', response: '[The] [speaker] [suggested] [taking] [a] [short break] [before] [continuing].', chunks: ['continuing', 'short break', 'before', 'taking', 'suggested', 'the', 'a', 'speaker'] },
    { prompt: 'It looks like it is going to rain.', response: '[Unless] [the weather] [improves], [the] [outdoor event] [will] [be] [canceled].', chunks: ['be', 'improves', 'outdoor event', 'the weather', 'unless', 'will', 'canceled', 'the'] },
    { prompt: 'What materials did you use to prepare for the test?', response: '[The resources] [recommended] [by] [the] [professor] [were] [very helpful].', chunks: ['the', 'recommended', 'were', 'the resources', 'very helpful', 'professor', 'by'] },
    { prompt: 'I’ll take the exam tomorrow.', response: '[I] [recommend] [that] [you] [review] [your notes] [before] [the test].', chunks: ['before', 'review', 'you', 'the test', 'your notes', 'that', 'recommend', 'I'] },
  ],
  email: {
    scenario: 'You recently started an internship, but you discovered that the assigned working hours conflict with one of your required university classes.',
    instruction: 'Write an email to your internship supervisor. In your email, do the following:',
    bullets: ['Explain the scheduling conflict.', 'Describe why both the internship and the class are important to you.', 'Request a possible adjustment to your schedule.'],
    to: 'Internship Supervisor',
    subject: 'Request for schedule adjustment',
  },
  discussion: {
    course: 'sociology',
    professor:
      'Music is often described as a universal language. It can bring people together across cultures and generations. However, some argue that music styles are so different that they don’t always connect people. Do you think music truly unites people, or are cultural differences too strong?',
    students: [
      { name: 'Carolina', text: 'I think music unites people because emotions are universal. Even without understanding the words, people can feel the rhythm, and events like concerts show how music brings different backgrounds together.' },
      { name: 'Leo', text: 'I believe music does not always unite people because cultural and generational differences affect how it is perceived. Some styles may feel unfamiliar, so music can also highlight differences.' },
    ],
  },
}
