/**
 * Reading Practice 9 — transcribed from a YouTube reading test.
 * See ./index.js for the data format.
 */
import glossary from './practice-9.glossary.js'

export default {
  id: 'practice-9',
  glossary,
  title: 'Reading Practice 9',
  modules: [
    {
      items: [
        {
          type: 'complete-words',
          text:
            'Time management is essential for productivity, organization, and stress reduction in daily life. Planning tas{{ks}} in adv{{ance}} and sett{{ing}} clear prior{{ities}} allow indivi{{duals}} to us{{e}} their ti{{me}} more effici{{ently}}. Without effec{{tive}} time manag{{ement}}, people may miss deadlines and feel overwhelmed by unfinished responsibilities. Establishing routines, setting realistic goals, and minimizing distractions can significantly improve focus. Good time management habits are valuable in both academic and professional settings. They enable individuals to complete tasks on time while maintaining a healthier balance between work and personal activities.',
        },
        {
          type: 'passage',
          kind: 'email',
          heading: 'Read an email from a classmate',
          body: [
            'Hey! I just wanted to remind you that our group presentation is due this Friday. I’ve already finished the slides for the first two sections, but we still need to complete the conclusion and practice the timing. Could we meet tomorrow afternoon, either in the library or online? Just let me know what works for you. I want to make sure we’re fully prepared.',
          ],
          questions: [
            {
              prompt: 'Why is the writer contacting the reader?',
              options: [
                'To cancel a meeting',
                'To plan work on a presentation',
                'To ask for lecture notes',
                'To complain about grades',
              ],
              answer: 'B',
            },
            {
              prompt: 'What is still unfinished?',
              options: ['The introduction', 'The conclusion', 'The examples', 'The slides’ design'],
              answer: 'B',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'announcement',
          heading: 'Read a student council announcement',
          body: [
            'The student council will host an open meeting next Thursday evening to hear suggestions about improving campus life. Everyone is welcome to share ideas, whether they relate to academics, dorm life, or extracurricular activities. The council especially wants feedback about study spaces on campus, since many students have recently expressed concerns. Snacks will be provided, and students may attend for any portion of the meeting.',
          ],
          questions: [
            {
              prompt: 'What is the main purpose of the meeting?',
              options: [
                'To choose new council members',
                'To collect suggestions from students',
                'To raise money for events',
                'To announce rule changes',
              ],
              answer: 'B',
            },
            {
              prompt: 'What topic is the council particularly interested in?',
              options: ['Study spaces', 'Cafeteria food', 'Sports programs', 'Library noise'],
              answer: 'A',
            },
            {
              prompt: 'Why does the announcement mention that students may attend for any portion of the meeting?',
              options: [
                'To limit the number of participants',
                'To encourage students to stay for the entire meeting',
                'To show that attendance is flexible',
                'To require students to register in advance',
              ],
              answer: 'C',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'Cognitive Biases in Decision-Making',
          body: [
            'Human decision-making is often influenced by cognitive biases, which are systematic patterns of deviation from rational thinking. These biases can affect judgments in everyday situations, from financial decisions to social interactions. While they can sometimes function as useful mental shortcuts, allowing individuals to make quick decisions, they frequently lead to errors in reasoning and judgment.',
            'One well-known example is confirmation bias, in which individuals tend to seek out and interpret information in ways that support their existing beliefs. As a result, they may ignore or dismiss evidence that contradicts their views. This tendency can reinforce misconceptions and make it difficult for people to change their opinions, even when presented with strong evidence. Over time, such patterns can contribute to polarization in social and political contexts.',
            'Another important bias is the availability heuristic, which occurs when people estimate the likelihood of events based on how easily examples come to mind. For instance, individuals may overestimate the risk of rare but dramatic events, such as plane crashes, because they receive extensive media coverage. In contrast, more common but less visible risks may be underestimated. This demonstrates how cognitive biases can distort perception and influence decision-making.',
            'Understanding these biases is essential for improving critical thinking. By becoming aware of these tendencies, individuals can take steps to evaluate information more objectively and reduce the impact of bias on their decisions. This awareness is particularly important in fields such as science, business, and public policy, where accurate judgment is crucial.',
          ],
          questions: [
            {
              prompt: 'What is the main idea of the passage?',
              options: [
                'Cognitive biases have no effect on decisions',
                'Cognitive biases influence thinking and can lead to errors',
                'People always make rational choices',
                'Media coverage is unreliable',
              ],
              answer: 'B',
            },
            {
              prompt: 'The word “dismiss” in the passage is closest in meaning to',
              options: ['accept', 'consider', 'reject', 'analyze'],
              answer: 'C',
              evidence: [1],
            },
            {
              prompt: 'What can be inferred about the availability heuristic?',
              options: [
                'It leads to accurate risk assessment',
                'It depends on how easily examples are recalled',
                'It prevents cognitive errors',
                'It is only relevant in science',
              ],
              answer: 'B',
              evidence: [2],
            },
            {
              prompt: 'What is the relationship between the second and third paragraphs?',
              options: [
                'They describe different examples of cognitive biases',
                'The third paragraph contradicts the second',
                'The third paragraph summarizes the second',
                'They discuss unrelated topics',
              ],
              answer: 'A',
              evidence: [1, 2],
            },
            {
              prompt: 'Why does the author mention plane crashes in the third paragraph?',
              options: [
                'To argue that air travel is more dangerous than people think',
                'To describe a common cause of cognitive bias in politics',
                'To show that rare events do not receive much attention',
                'To provide an example of how media coverage influences risk perception',
              ],
              answer: 'D',
              evidence: [2],
            },
          ],
        },
      ],
    },
    {
      items: [
        {
          type: 'complete-words',
          text:
            'Lifelong learning refers to the continuous pursuit of knowledge and skills throughout a person’s life. As techno{{logy}} and indust{{ries}} change rapi{{dly}}, individuals mu{{st}} regularly upd{{ate}} their abili{{ties}} to rema{{in}} competitive. Lear{{ning}} new ski{{lls}} not on{{ly}} improves career opportunities but also contributes to personal growth and confidence. Online courses, digital libraries, and educational platforms make learning more accessible than ever before. A commitment to lifelong learning encourages curiosity and adaptability. People who continue learning are better prepared to face new challenges in a constantly evolving world.',
        },
        {
          type: 'passage',
          kind: 'notice',
          heading: 'Read an SMS reminder from a doctor’s office',
          body: [
            'This is a reminder that you have a dental appointment scheduled for Monday at 10:30 a.m. Please plan to arrive at least 10 minutes early to complete the check-in process. If you need to reschedule, call our office by tomorrow afternoon. Failure to cancel in advance may result in a small fee. We look forward to seeing you.',
          ],
          questions: [
            {
              prompt: 'What is the purpose of the message?',
              options: [
                'To send test results',
                'To confirm an appointment',
                'To suggest a treatment',
                'To announce a new clinic',
              ],
              answer: 'B',
            },
            {
              prompt: 'What happens if the person doesn’t cancel in advance?',
              options: [
                'They will lose dental insurance',
                'They may have to pay a charge',
                'They must book online',
                'They must arrive later',
              ],
              answer: 'B',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'notice',
          heading: 'Read a store receipt message',
          body: [
            'Thank you for shopping with us. This receipt confirms your purchase of three items: a hardcover notebook, a pack of gel pens, and a reusable stainless-steel water bottle. If you wish to return any product, please note that returns are accepted only within 14 days of purchase, provided the items remain unused and in their original packaging. Refunds will be processed using the same payment method selected at checkout. Please retain this receipt as proof of purchase. If you have any questions, you may contact customer service for assistance.',
          ],
          questions: [
            {
              prompt: 'What does the message mainly explain?',
              options: [
                'How to contact customer service',
                'The store’s return policy',
                'How to use the items',
                'How to get store discounts',
              ],
              answer: 'B',
            },
            {
              prompt: 'What did the customer buy?',
              options: ['Clothing items', 'Electronics', 'Stationery and a bottle', 'Only one item'],
              answer: 'C',
            },
            {
              prompt: 'Why is the customer advised to keep the receipt?',
              options: [
                'To exchange the items for different colors',
                'To show proof of purchase for returns',
                'To receive a future discount',
                'To register the products online',
              ],
              answer: 'B',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'The Role of Sleep in Memory',
          body: [
            'Sleep plays a fundamental role in memory consolidation, the process through which newly acquired information is stabilized and stored in the brain. During sleep, particularly in specific stages such as deep sleep and rapid eye movement (REM) sleep, the brain reactivates patterns of neural activity that occurred during waking hours. This process strengthens connections between neurons and helps transform short-term memories into long-term ones.',
            'Research indicates that both the quantity and quality of sleep are critical for effective learning. Individuals who do not get enough sleep often experience difficulties in recalling information and maintaining attention. In experimental settings, participants who were sleep-deprived performed significantly worse on cognitive tasks compared to those who had adequate rest. These findings suggest that sleep is not merely a passive state, but an active and essential component of cognitive functioning.',
            'Moreover, different types of memory appear to be influenced by different stages of sleep. For example, declarative memory, which involves facts and knowledge, is closely associated with deep sleep, while procedural memory, related to skills and actions, is linked to REM sleep. This distinction highlights the complexity of memory processes and the specialized roles that various sleep stages play.',
            'Overall, the study of sleep and memory continues to reveal important insights into how the brain processes information. Understanding these mechanisms can have practical applications in education, healthcare, and performance optimization.',
          ],
          questions: [
            {
              prompt: 'What is the main idea of the passage?',
              options: [
                'Sleep is unimportant for learning',
                'Memory is only formed during waking hours',
                'Sleep is essential for memory consolidation and cognitive function',
                'REM sleep is the only important stage',
              ],
              answer: 'C',
            },
            {
              prompt: 'The word “adequate” in the passage is closest in meaning to',
              options: ['insufficient', 'excessive', 'enough', 'unusual'],
              answer: 'C',
              evidence: [1],
            },
            {
              prompt: 'What can be inferred about sleep deprivation?',
              options: [
                'It enhances memory performance',
                'It undermines cognitive abilities',
                'It has no measurable impact',
                'It makes it difficult to sleep later',
              ],
              answer: 'B',
              evidence: [1],
            },
            {
              prompt: 'What is the relationship between the third and fourth paragraphs?',
              options: [
                'The fourth paragraph summarizes and broadens the implications of the third',
                'The fourth paragraph contradicts the third',
                'The third paragraph introduces a problem that the fourth solves',
                'The paragraphs are unrelated',
              ],
              answer: 'A',
              evidence: [2, 3],
            },
            {
              prompt: 'Which of the following is NOT mentioned in the passage as a role or effect of sleep?',
              options: [
                'Strengthening neural connections involved in memory',
                'Helping transform short-term memories into long-term ones',
                'Improving physical strength and muscle recovery',
                'Supporting attention and information recall',
              ],
              answer: 'C',
            },
          ],
        },
      ],
    },
  ],
}
