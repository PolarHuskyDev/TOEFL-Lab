/** Writing Practice 3 — transcribed from a YouTube writing test. See ./index.js for the data format. */
export default {
  id: 'writing-3',
  title: 'Writing Practice 3',
  sentences: [
    { prompt: 'The library closes early on Fridays.', response: '[What] [about] [its] [opening] [hours] [on] [Saturdays]?', chunks: ['its', 'on', 'what', 'hours', 'Saturdays', 'opening', 'about'] },
    { prompt: 'I can’t wait for the weekend.', response: '[Have] [you] [been] [planning] [something]?', chunks: ['planning', 'been', 'want', 'have', 'you', 'something'] },
    { prompt: 'I need to call the dentist today.', response: '[Do] [you] [need] [to] [make] [an] [appointment]?', chunks: ['to', 'need', 'appointment', 'you', 'where', 'do', 'an', 'make'] },
    { prompt: 'The enrollment for the AI course just opened.', response: '[Do] [you] [think] [it would] [be] [a good] [idea] [to] [join]?', chunks: ['it would', 'you', 'a good', 'join', 'to', 'do', 'think', 'be', 'idea'] },
    { prompt: 'I’m reading an interesting article on cognitive bias right now.', response: '[Could] [you] [share] the [link] [with] [me]?', chunks: ['share', 'me', 'you', 'with', 'could', 'link'] },
    { prompt: 'I’m so tired this morning.', response: '[Did] [you] [stay] [up] [late] [yesterday]?', chunks: ['late', 'stay', 'when', 'did', 'yesterday', 'up', 'you'] },
    { prompt: 'I saw Emily at the warehouse yesterday.', response: '[What] [was] [she] [doing] [there]?', chunks: ['was', 'her', 'there', 'she', 'doing', 'what'] },
    { prompt: 'We have to do the shopping this afternoon.', response: '[Would] [it work] [for] [you] [if] [we] [went] [after 6:00 p.m.]?', chunks: ['would', 'you', 'went', 'after 6:00 p.m.', 'it work', 'for', 'we', 'if'] },
    { prompt: 'I need to clean my room today.', response: '[I] [think] [you] [will need] [at least] [an hour] [to clean] [everything].', chunks: ['an hour', 'to clean', 'at least', 'think', 'everything', 'will need', 'I', 'you'] },
    { prompt: 'I’m really hungry right now.', response: '[Do] [you] [know] [a] [good] [place] [around] [here]?', chunks: ['place', 'a', 'around', 'you', 'good', 'do', 'here', 'know'] },
  ],
  email: {
    scenario: 'Your professor has offered extra credit opportunities.',
    instruction: 'Write an email to your professor. In your email, do the following:',
    bullets: ['Ask for details about the extra credit.', 'Explain why you are interested.', 'Confirm how to submit the work.'],
    to: 'professor.green@university.edu',
    // The video reused "Study Room Reservation" by mistake.
    subject: 'Extra Credit Opportunities',
  },
  discussion: {
    course: 'public policy',
    professor:
      'Some governments offer financial incentives for families to have more children because of aging populations. Supporters argue this helps balance society and ensures enough workers in the future. Critics say it puts pressure on families and doesn’t address deeper social issues. Should governments encourage larger families?',
    students: [
      { name: 'Maya', text: 'I think governments should encourage larger families because declining birth rates threaten economies. Incentives like childcare support and housing benefits can make family life easier and ensure long-term stability.' },
      { name: 'Stan', text: 'I don’t think encouraging larger families is the best solution. High costs, lack of support, and career pressures stop people from having children. Governments should improve working conditions and gender equality instead.' },
    ],
  },
}
