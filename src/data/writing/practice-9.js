/** Writing Practice 9 — transcribed from a YouTube writing test. See ./index.js for the data format. */
export default {
  id: 'writing-9',
  title: 'Writing Practice 9',
  sentences: [
    { prompt: 'I’m learning how to cook Thai food.', response: '[Which] [dishes] [are] [you] [interested in] [making first]?', chunks: ['making first', 'interested in', 'dishes', 'which', 'you', 'are'] },
    { prompt: 'The washing machine stopped working again.', response: '[Do] [you] [know] [if] [it] [can be] [repaired]?', chunks: ['do', 'repaired', 'know', 'can be', 'it', 'if', 'you'] },
    { prompt: 'I’m thinking of switching banks.', response: '[What features] [are] [you] [looking for] [in] [a new account]?', chunks: ['a new account', 'what features', 'looking for', 'are', 'in', 'you'] },
    { prompt: 'My friend invited me to a wedding next month.', response: '[Have] [you] [decided] [what] [you’ll] [be wearing]?', chunks: ['be wearing', 'you’ll', 'have', 'what', 'decided', 'he', 'you'] },
    { prompt: 'I’ve started listening to podcasts during walks.', response: '[What] [topics] [do you] [enjoy hearing] [people talk] [about]?', chunks: ['people talk', 'topics', 'enjoy hearing', 'do you', 'what', 'about'] },
    { prompt: 'My friend moved to another country last month.', response: '[Living abroad] [often] [teaches people] [to] [become] [more independent].', chunks: ['become', 'often', 'teaches people', 'more independent', 'to', 'living abroad'] },
    { prompt: 'I can see you are still worried about missing the train tomorrow.', response: '[Can] [you] [check] [whether] [the schedule] [has been] [changed]?', chunks: ['changed', 'can', 'whether', 'check', 'the schedule', 'has been', 'you'] },
    { prompt: 'The café near my office closed suddenly.', response: '[Do] [you] [know] [why] [it] [was] [shut down]?', chunks: ['was', 'know', 'it', 'shut down', 'do', 'why', 'you', 'office'] },
    { prompt: 'I’m planning to sell some old furniture.', response: '[Where] [do] [you think] [it] [would be] [easiest] [to find buyers]?', chunks: ['where', 'easiest', 'you think', 'it', 'do', 'to find buyers', 'would be'] },
    { prompt: "I haven't received a reply to my email yet.", response: '[The message] [may] [not] [have] [been] [seen] [yet].', chunks: ['been', 'the message', 'not', 'may', 'yet', 'have', 'seen'] },
  ],
  email: {
    scenario: 'You borrowed equipment from your university’s media center for a class project and returned the equipment on time. However, this morning, you received a notification that a late-return fee has been added to your account.',
    instruction: 'Write an email to the media center staff. In your email, do the following:',
    bullets: ['Describe the fee notification you received.', 'Explain when and how you returned the equipment.', 'Request a review of the charge and clarification of the records.'],
    to: 'mediacenter@greenhilluniversity.edu',
    subject: 'Late Fee Question',
  },
  discussion: {
    course: 'economics',
    professor:
      'Many famous tourist destinations are experiencing problems caused by large numbers of visitors. Overcrowding can damage historical sites, increase pollution, and make life more difficult for local residents. Some people believe governments should limit tourism in certain areas to protect communities and the environment. Others argue that tourism provides significant economic benefits. Should governments place restrictions on tourism in popular destinations?',
    students: [
      { name: 'Deseree', text: 'I support limiting tourism because excessive numbers of visitors can seriously damage local environments and historical sites. Residents may also face higher living costs and overcrowded public spaces. Protecting these places is important so future generations can continue enjoying them.' },
      { name: 'Mark', text: 'I disagree because tourism is an important source of income for many communities. Hotels, restaurants, and local businesses depend heavily on visitors. Restricting tourism could reduce employment opportunities and negatively affect the local economy.' },
    ],
  },
}
