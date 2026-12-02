/** Writing Practice 5 — transcribed from a YouTube writing test. See ./index.js for the data format. */
export default {
  id: 'writing-5',
  title: 'Writing Practice 5',
  sentences: [
    { prompt: 'I’m thinking about applying for a scholarship next semester.', response: '[Do] [you] [know] [what] [the] [requirements] [are]?', chunks: ['are', 'what', 'you', 'know', 'requirements', 'the', 'do'] },
    { prompt: 'I need to improve my writing skills for the upcoming exam.', response: '[Would] [you] [like] [me] [to] [recommend] [any] [resources]?', chunks: ['resources', 'any', 'to', 'you', 'recommend', 'me', 'like', 'would'] },
    { prompt: 'I couldn’t attend the webinar because my internet stopped working.', response: '[Let] [me] [check] [if] [the recording] [is] [available].', chunks: ['if', 'available', 'the recording', 'check', 'me', 'is', 'let'] },
    { prompt: 'The apartment that we wanted to rent was taken by someone else.', response: '[Did] [you] [check] [if] [there] [are] [still] [other options] [available]?', chunks: ['check', 'available', 'if', 'are', 'did', 'still', 'other options', 'there', 'you'] },
    { prompt: 'The scientist who led the study presented the results at the conference yesterday.', response: '[Where] [can] [we] [find] [the] [full] published [report]?', chunks: ['show', 'where', 'can', 'find', 'we', 'the', 'full', 'report'] },
    { prompt: 'The stocks grew by 5% yesterday.', response: '[We] [need] [to] decide [whether] [we should] [invest] [now] [or] wait.', chunks: ['we', 'or', 'now', 'whether', 'invest', 'we should', 'to', 'wait', 'decide', 'need'] },
    { prompt: 'The book that you recommended turned out to be extremely insightful.', response: '[Which] [part] [of] [the book] [did] [you] [find] [most] [helpful]?', chunks: ['helpful', 'you', 'which', 'most', 'part', 'the book', 'did', 'of', 'find'] },
    { prompt: 'The committee finally approved the proposal, which had been under review for months.', response: 'Please [summarize] [the main] [points] [that] [were] [discussed] [during the meeting].', chunks: ['were', 'you', 'summarize', 'points', 'that', 'discussed', 'the main', 'during the meeting'] },
    { prompt: 'The report was finally published.', response: '[Could] [you] [highlight] [which] [findings] [are] [the] [most] [significant]?', chunks: ['the', 'highlight', 'findings', 'you', 'are', 'most', 'which', 'significant', 'could'] },
    { prompt: 'What did the experts say?', response: '[They] [recommended] [trying] [a] [different] [strategy] [for] [the] [experiment].', chunks: ['for', 'a', 'experiment', 'different', 'strategy', 'recommended', 'the', 'they', 'trying'] },
  ],
  email: {
    scenario: 'You are interested in enrolling in a course next semester, but the course description on the university website is unclear and does not provide enough details about requirements and workload.',
    instruction: 'Write an email to the academic advisor. In your email, do the following:',
    bullets: ['Explain why you are interested in the course.', 'Ask specific questions about requirements and expectations.', 'Request additional information to help you decide.'],
    to: 'Academic Advisor',
    subject: 'Request for course information',
  },
  discussion: {
    course: 'psychology',
    professor:
      'Psychologists continue to debate whether intelligence is largely determined by genetic factors or whether it can significantly improve through sustained effort, effective education, and enriched environments. This issue has important implications not only for educational policy but also for personal motivation and self-belief. In your view, is intelligence mostly fixed at birth, or can it meaningfully develop over time?',
    students: [
      { name: 'Mina', text: 'I think intelligence can improve with consistent effort because practice, challenging tasks, and quality education gradually strengthen cognitive skills. When individuals actively engage in learning and problem-solving, they can expand their abilities beyond what they initially believed possible.' },
      { name: 'Carlos', text: 'I believe genetics set relatively clear limits on intelligence, even if effort and education can help to some extent. While practice may refine certain skills, a person’s overall intellectual capacity is largely influenced by inherited biological factors.' },
    ],
  },
}
