/** Writing Practice 4 — transcribed from a YouTube writing test. See ./index.js for the data format. */
export default {
  id: 'writing-4',
  title: 'Writing Practice 4',
  sentences: [
    { prompt: 'Why haven’t you finished the report?', response: '[Some] [data] [is] [still] [missing].', chunks: ['missing', 'data', 'still', 'is', 'some', 'you'] },
    { prompt: 'A few important tasks were not completed on time.', response: '[Who] [is] [responsible] [for] [this] [delay]?', chunks: ['this', 'is', 'for', 'delay', 'responsible', 'who', 'does', 'of'] },
    { prompt: 'I invited Anna to visit us.', response: '[When] did [she] [say] [she] [would] [come]?', chunks: ['she', 'would', 'she', 'come', 'say', 'when'] },
    { prompt: 'Should we follow up on this request?', response: '[That] [is] [a good idea] [if] [no] [response] [has] [been] [received].', chunks: ['response', 'if', 'a good idea', 'that', 'no', 'received', 'been', 'has', 'is'] },
    { prompt: 'Why is this product cheaper?', response: '[It] [has] [fewer] [features than] [the] [one] [that] [was released] [last year].', chunks: ['was released', 'features than', 'has', 'the', 'last year', 'it', 'that', 'one', 'fewer'] },
    { prompt: 'The professor whose lectures I enjoy the most is offering a new course next semester.', response: '[Could] [you] [explain] [what] [skills] [the] [course] [requires]?', chunks: ['explain', 'requires', 'the', 'what', 'course', 'next', 'skills', 'you', 'could'] },
    { prompt: 'Does Helen already know her results?', response: 'Yes, [the] [assignment] [that] [she] [submitted] [received] [excellent] [feedback].', chunks: ['excellent', 'received', 'assignment', 'feedback', 'she', 'submitted', 'that', 'the'] },
    { prompt: 'What was he told to do?', response: '[The] [doctor] [suggested] [that] [he] [reduce] [his] [sugar] [intake].', chunks: ['reduce', 'intake', 'that', 'his', 'suggested', 'doctor', 'he', 'sugar', 'the'] },
    { prompt: 'Why do you look so upset?', response: '[The] [laptop] [that] [I] [bought] [last year] [is] [already] [malfunctioning].', chunks: ['already', 'bought', 'laptop', 'I', 'that', 'malfunctioning', 'is', 'last year', 'the'] },
    { prompt: 'How did he react when you showed him the findings?', response: '[He] [wondered] [whether] [the] [results] [could] [be] [trusted].', chunks: ['trusted', 'wondered', 'results', 'be', 'could', 'the', 'he', 'whether'] },
  ],
  email: {
    scenario: 'You borrowed a textbook from your classmate, Mia, but accidentally spilled coffee on it while you were having lunch at the cafeteria.',
    instruction: 'Write an email to Mia. In your email, do the following:',
    bullets: ['Explain what happened.', 'Offer to replace or repair the book.', 'Apologize for the inconvenience.'],
    to: 'Mia',
    subject: 'Apology about the textbook',
  },
  discussion: {
    course: 'psychology',
    professor:
      'Our topic today is personal identity. Some philosophers argue that identity is stable and continuous over time, meaning that a person remains essentially the same despite changes in circumstances. Others claim that identity constantly evolves due to experiences, relationships, culture, and social influences. Considering these perspectives, would you say identity is fixed or flexible?',
    students: [
      { name: 'Taylor', text: 'I believe identity is flexible because people gradually change their beliefs, values, and behaviors as they gain new experiences and interact with different environments. Over time, relationships, education, and challenges reshape how individuals see themselves.' },
      { name: 'Jean', text: 'I think there is a stable core personality that remains consistent despite external changes and new experiences. Although people may adapt their behavior to different situations, their fundamental traits and basic character tend to stay the same.' },
    ],
  },
}
