/** Writing Practice 13 — transcribed from a YouTube writing test. See ./index.js for the data format. */
export default {
  id: 'writing-13',
  title: 'Writing Practice 13',
  sentences: [
    { prompt: 'I heard the university is opening a new research center.', response: '[Do] [you] [know] [when] [it] [will] [open]?', chunks: ['will', 'when', 'you', 'know', 'open', 'do', 'it'] },
    { prompt: 'We need to choose a hotel for our trip.', response: 'I’d prefer [one] [that] [is] [located] [near] [the train station].', chunks: ['is', 'that', 'located', 'one', 'near', 'the train station'] },
    { prompt: 'Sarah isn’t answering my emails.', response: "[I wonder] [why] [she] [couldn't] [attend] [the meeting].", chunks: ['why', "couldn't", 'attend', 'she', 'the meeting', 'I wonder'] },
    { prompt: 'What is the new training program for?', response: 'It [was] [designed] [to] [help] [employees] [improve] [their skills].', chunks: ['employees', 'designed', 'help', 'was', 'to', 'their skills', 'improve'] },
    { prompt: "I'm not sure whether I should apply for the scholarship.", response: 'I suggest [applying] [if] [you] [meet] [all] [the requirements].', chunks: ['applying', 'if', 'meet', 'apply', 'you', 'the requirements', 'all'] },
    { prompt: 'The library is much quieter in the morning.', response: '[Students] [who] [need to] [concentrate] often [come] [here] to study early.', chunks: ['who', 'students', 'come', 'concentrate', 'need to', 'here'] },
    { prompt: 'Tom said he wanted to apply for a job at the university.', response: 'He [asked me] [where] [he] [could] [find] [the information].', chunks: ['where', 'could', 'the information', 'asked me', 'find', 'he'] },
    { prompt: 'Is it true that the university plans to reduce the cost of textbooks?', response: 'Yes, students [will] [be able] [to purchase] [them] [at] [a lower price].', chunks: ['at', 'them', 'will', 'a lower price', 'to purchase', 'be able'] },
    { prompt: 'How is the apartment search going?', response: 'It turns [out] [that] [new apartments] [are] [much more expensive] [than I expected].', chunks: ['out', 'much more expensive', 'are', 'than I expected', 'that', 'new apartments'] },
    { prompt: 'We need to finish the project before Friday.', response: 'We won’t be [able to] [submit it] [unless] [we] [finish it] [by] Thursday.', chunks: ['unless', 'finish it', 'we', 'submit it', 'by', 'able to'] },
  ],
  email: {
    scenario: 'Your friend recently told you that they often miss assignment deadlines because they have trouble organizing their schedule. They asked whether you have any advice that could help them manage their time more effectively.',
    instruction: 'Write an email to your friend. In your email, do the following:',
    bullets: ['Suggest a strategy for staying organized.', 'Explain how it has helped you or someone you know.', 'Encourage your friend to try it.'],
    to: 'superman1994_12@email.com',
    subject: 'Time management tips',
  },
  discussion: {
    course: 'AI',
    professor:
      'Many employers now use artificial intelligence to review job applications before a human reads them. Supporters argue that AI can process large numbers of applications quickly and make the hiring process more efficient. Critics worry that qualified candidates may be rejected because the software cannot always recognize valuable experience or skills. Do you think employers should rely on AI during the hiring process?',
    students: [
      { name: 'Eunice', text: 'Using AI can make hiring much more efficient. It can quickly review thousands of applications and identify candidates whose qualifications match the job requirements. This allows recruiters to spend more time interviewing strong applicants instead of reading every résumé individually.' },
      { name: 'James', text: 'I think companies should be careful about relying too much on AI. Qualified applicants may describe their experience in different ways and be rejected simply because the software fails to recognize relevant skills. Human judgment is still important when evaluating candidates.' },
    ],
  },
}
