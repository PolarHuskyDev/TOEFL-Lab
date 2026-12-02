/** Writing Practice 11 — transcribed from a YouTube writing test. See ./index.js for the data format. */
export default {
  id: 'writing-11',
  title: 'Writing Practice 11',
  sentences: [
    { prompt: 'My laptop was repaired yesterday.', response: '[Who] [fixed] [it] [for] [you]?', chunks: ['you', 'fixed', 'I', 'who', 'for', 'it'] },
    { prompt: "I'm thinking of changing my major.", response: '[What] [are you] [hoping] [to study] [instead]?', chunks: ['hoping', 'are you', 'instead', 'to study', 'what'] },
    { prompt: 'Why are you learning French?', response: 'I [want to] [travel] [to] [France] [someday].', chunks: ['someday', 'want to', 'to', 'travel', 'France'] },
    { prompt: 'What are you doing this weekend?', response: '[I’m] [visiting] [my] [grandparents] [in] [the] [countryside].', chunks: ['the', 'countryside', 'my', 'visiting', 'in', 'grandparents', 'I’m'] },
    { prompt: 'Why are you looking so tired today?', response: '[I] [stayed] [up] [too] [late] [last] [night].', chunks: ['too', 'stayed', 'last', 'up', 'I', 'late', 'night'] },
    { prompt: 'I heard that the exam format has changed.', response: '[Do] [you] [know] [how] [the new test] [is] structured?', chunks: ['how', 'is', 'know', 'the new test', 'do', 'you'] },
    { prompt: 'I finally understood this math problem.', response: '[Can] [you] [explain] [what] [the teacher] [meant]?', chunks: ['the teacher', 'what', 'explain', 'can', 'meant', 'you'] },
    { prompt: 'I was offered a promotion at work.', response: '[Have] [you decided] [whether] [you are] [going to] [accept it]?', chunks: ['whether', 'going to', 'you decided', 'you are', 'have', 'accept it'] },
    { prompt: "I'm looking for a new apartment.", response: 'Do [you know] [anyone] [who] [is renting] [a place] [right now]?', chunks: ['right now', 'you know', 'a place', 'who', 'anyone', 'is renting'] },
    { prompt: 'I need to submit my assignment by Friday.', response: '[Have] [you] [finished] [writing] [the report] [yet]?', chunks: ['the report', 'yet', 'finished', 'writing', 'have', 'an', 'you'] },
  ],
  email: {
    scenario: 'You recently moved into a new apartment and scheduled an internet installation appointment because you need internet access for work. However, no technician arrived, and you did not receive any explanation.',
    instruction: 'Write an email to customer service. In your email, do the following:',
    bullets: ['Describe the missed appointment.', 'Explain how the delay is affecting your daily activities.', 'Request a new appointment and ask for an explanation.'],
    to: 'support@fastconnectinternet.com',
    subject: 'Missed Appointment',
  },
  discussion: {
    course: 'scientific research',
    professor:
      'Animal testing has contributed to many important medical discoveries throughout history. Nevertheless, growing concerns about animal welfare have led people to question whether these practices should continue. Supporters argue that animal testing remains necessary for scientific progress, while opponents believe alternative technologies should replace it whenever possible. Do you think animal testing should continue to be used in scientific research?',
    students: [
      { name: 'Trisha', text: 'I think some animal testing is still necessary because many medicines and treatments cannot be safely tested on humans immediately. Medical research has saved millions of lives, and completely banning animal testing could slow scientific progress considerably.' },
      { name: 'Kevin', text: 'I disagree because animals should not suffer for human benefit if alternatives exist. Scientists are developing advanced computer simulations and laboratory techniques that may eventually replace many forms of animal testing while avoiding ethical concerns.' },
    ],
  },
}
