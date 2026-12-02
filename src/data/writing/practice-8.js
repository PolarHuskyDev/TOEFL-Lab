/** Writing Practice 8 — transcribed from a YouTube writing test. See ./index.js for the data format. */
export default {
  id: 'writing-8',
  title: 'Writing Practice 8',
  sentences: [
    { prompt: 'I’m thinking about joining a gym.', response: '[Do] [you] [know] [which] [membership plans] [are being] [offered]?', chunks: ['membership plans', 'which', 'know', 'offered', 'are being', 'do', 'you'] },
    { prompt: 'My phone battery keeps dying quickly.', response: '[Have] [you tried] [using] [the charger] [that came] [with the device]?', chunks: ['using', 'have', 'the charger', 'that came', 'you tried', 'with the device'] },
    { prompt: 'I’m considering taking online yoga classes.', response: '[What] [benefits] [are you] [hoping] [to get] [from] [practicing] regularly?', chunks: ['benefits', 'practicing', 'hoping', 'what', 'to get', 'are you', 'from'] },
    { prompt: 'I spilled coffee on my keyboard this morning.', response: '[Has] [it] [been] [checked by] [a technician] [yet]?', chunks: ['checked by', 'a technician', 'yet', 'been', 'has', 'it', 'having'] },
    { prompt: 'I’m planning to redecorate my apartment.', response: '[Which] [colors] [would make] [the room] [look] [bigger]?', chunks: ['look', 'colors', 'bigger', 'the room', 'would make', 'which'] },
    { prompt: 'My neighbor just adopted a puppy.', response: '[Do] [you] [know] [what] [breed] [it] [is]?', chunks: ['breed', 'know', 'do', 'what', 'stay', 'is', 'it', 'you'] },
    { prompt: 'I’ve been having trouble sleeping lately.', response: '[What] usually [helps] [you] [fall] [asleep] [faster]?', chunks: ['fall', 'faster', 'helps', 'asleep', 'what', 'you'] },
    { prompt: 'I need to renew my passport soon.', response: '[Do] [you] [know] [whether] [appointments] [are booked] [far in advance]?', chunks: ['appointments', 'whether', 'know', 'are booked', 'far in advance', 'do', 'you'] },
    { prompt: 'I’m trying to reduce my screen time.', response: '[How] [are] [you] [managing] [to avoid] [checking] [your phone]?', chunks: ['checking', 'managing', 'are', 'your phone', 'to avoid', 'how', 'you'] },
    { prompt: 'My package still hasn’t arrived.', response: '[Have] [you] [contacted] [the company] [that] [shipped it]?', chunks: ['the company', 'contacted', 'shipped it', 'you', 'have', 'that'] },
  ],
  email: {
    scenario: 'You signed up for a weekend photography workshop offered by a community center. However, you received two emails with different starting times for the class, and you are unsure which one is correct.',
    instruction: 'Write an email to the workshop coordinator. In your email, do the following:',
    bullets: ['Explain the conflicting information you received.', 'Mention why confirming the schedule is important for you.', 'Ask which starting time is correct and whether updated details will be sent.'],
    to: 'Workshop Coordinator',
    subject: 'Question about start time',
  },
  discussion: {
    course: 'education',
    professor:
      'Competition is common in education through grades, rankings, and awards. Some educators argue that competition motivates students to work harder and improve performance. Others believe excessive competition increases stress and discourages collaboration. What is your opinion: Does competition in education help students more than it harms them? Why?',
    students: [
      { name: 'Robin', text: 'I think competition helps students because it creates motivation and encourages effort. Many students perform better when they have clear goals and want to achieve strong results. Competition can also prepare people for real-world environments where performance matters. I believe moderate competition can be healthy.' },
      { name: 'Jordan', text: 'In my opinion, competition can harm students more than it helps. Too much pressure may increase anxiety and make students focus only on outperforming others. This can reduce collaboration and enjoyment of learning. I believe that education should emphasize growth rather than constant comparison.' },
    ],
  },
}
