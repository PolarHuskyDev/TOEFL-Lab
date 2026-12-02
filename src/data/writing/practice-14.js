/** Writing Practice 14 — transcribed from a YouTube writing test. See ./index.js for the data format. */
export default {
  id: 'writing-14',
  title: 'Writing Practice 14',
  sentences: [
    { prompt: 'What is your new manager like?', response: '[She] [is] [very easy] [to work] [with] and supportive.', chunks: ['to work', 'is', 'with', 'she', 'very easy'] },
    { prompt: 'Why does Anna go to the gym so often?', response: 'She [tends] [to exercise] [regularly] [to] [stay fit].', chunks: ['to', 'to exercise', 'stay fit', 'regularly', 'tends'] },
    { prompt: 'Why are you taking the bus instead of driving?', response: 'My car’s [engine] [has been] [acting] [up] [lately].', chunks: ['engine', 'acting', 'has been', 'lately', 'up'] },
    { prompt: 'Are we staying in the same room this semester?', response: 'I [forgot] [to] [check] [the] [room assignment] [list].', chunks: ['room assignment', 'to', 'forgot', 'the', 'list', 'check'] },
    { prompt: "Why didn't you tell Tim about the change?", response: "I [didn't] [want to] [cause] [him] [any problems].", chunks: ['any problems', 'want to', "didn't", 'him', 'cause'] },
    { prompt: 'Why did Tyson put off the call?', response: 'He [wasn’t] [feeling] [prepared] [enough] [to give] [an answer].', chunks: ['enough', 'feeling', 'to give', 'wasn’t', 'an answer', 'prepared'] },
    { prompt: 'Do you eat meat?', response: 'I [try to] [avoid] [eating it] [whenever] [possible].', chunks: ['whenever', 'eating it', 'try to', 'avoid', 'possible', 'types'] },
    { prompt: "Why didn't you buy the jacket?", response: '[Do you] [think] [it] [goes well] [with] [my eye color]?', chunks: ['goes well', 'think', 'it', 'my eye color', 'do you', 'with'] },
    { prompt: 'What were you and your brother discussing?', response: 'He [apologized] [for] [not making] [it] [on time].', chunks: ['for', 'apologized', 'it', 'discussing', 'on time', 'not making'] },
    { prompt: 'I need to get something for my cousin.', response: '[Do] [you know] [what] [kinds of] [presents] [she] [likes]?', chunks: ['does', 'she', 'kinds of', 'likes', 'what', 'do', 'presents', 'you know'] },
  ],
  email: {
    scenario: 'You recently enrolled in a language course at a local education center. However, the course materials you were given are for a different level than the one you registered for.',
    instruction: 'Write an email to the course coordinator. In your email, do the following:',
    bullets: ['Explain the problem with the materials.', 'Describe the level you registered for.', 'Ask how you can receive the correct materials.'],
    to: 'coordinator@languagecenter.org',
    subject: 'Issue with Course Materials',
  },
  discussion: {
    course: 'school policies',
    professor:
      "Many universities are debating whether class attendance should count toward students' final grades. Supporters argue that regular attendance encourages participation, improves learning, and creates a stronger classroom environment. Critics believe students should be evaluated only on their academic performance because adults should be responsible for deciding how they learn. What is your opinion?",
    students: [
      { name: 'Jane', text: 'I believe attendance should be included in the final grade because students often learn valuable information through discussions and classroom activities that cannot easily be replaced by reading notes later. Regular attendance also encourages responsibility and helps create a more active learning environment.' },
      { name: 'Marvin', text: 'I disagree because students have different learning styles and personal responsibilities. Some students can learn the material independently and perform well on assignments and exams without attending every class. Grades should reflect what students know rather than how often they are physically present.' },
    ],
  },
}
