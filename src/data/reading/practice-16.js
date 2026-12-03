/**
 * Reading Practice 16 — transcribed from a YouTube reading test.
 * See ./index.js for the data format.
 */
import glossary from './practice-16.glossary.js'

export default {
  id: 'practice-16',
  glossary,
  title: 'Reading Practice 16',
  modules: [
    {
      items: [
        {
          type: 'complete-words',
          text:
            'Tides are the regular rise and fall of sea levels caused mainly by the Moon’s gravity. The M{{oon}} constantly exer{{ts}} a stro{{ng}} pull on oce{{an}} water. This p{{ull}} creates hu{{ge}} bulges o{{f}} water faci{{ng}} the Moon. A{{s}} Earth rota{{tes}}, a second bulge forms on the opposite side of the planet. These two bulges create high tides, while areas between them experience low tides. Most coastal areas have two high tides and two low tides each day. The strength of tides also depends on the position of the Sun.',
        },
        {
          type: 'passage',
          kind: 'announcement',
          heading: 'Read an announcement',
          title: 'Fernwood Middle School — Spring Concert: Tuesday, April 15',
          body: [
            'Our students have worked hard all year! The spring concert will be held in the gym at 6:30 p.m. Doors open at 6:00. Tickets are not required, but please bring a donation for the food drive if you can. Parents who want to help with refreshments should contact the music office.',
          ],
          questions: [
            {
              prompt: 'What time do the doors open?',
              options: ['6:00 p.m.', '6:30 p.m.', '4:15 p.m.', '7:00 p.m.'],
              answer: 'A',
            },
            {
              prompt: 'What is the main purpose of the announcement?',
              options: [
                'To sell concert tickets',
                'To ask for a donation to the music department',
                'To recruit students for the sports teams',
                'To invite the community to a school concert',
              ],
              answer: 'D',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'email',
          heading: 'Read an email',
          fields: [
            { label: 'To', value: 'carla.mendes@dmail.com' },
            { label: 'From', value: 'westsidedance@dmail.com' },
            { label: 'Subject', value: 'Spring Recital Date Change' },
          ],
          body: [
            'Dear Ms. Mendes,',
            'We are writing to let you know that the spring recital has moved from Saturday, May 16 to Saturday, May 23. The new date gives the dancers more time to finish their costumes. Doors will open at 5:00 p.m., and the show begins at 5:30. Please return the costume form by April 30. Thank you, and we look forward to seeing you there!',
            'Westside Dance Studio',
          ],
          questions: [
            {
              prompt: 'What time does the recital begin?',
              options: ['5:00 p.m.', '5:30 p.m.', '4:30 p.m.', '6:00 p.m.'],
              answer: 'B',
              evidence: [1],
            },
            {
              prompt: 'Why was the recital moved?',
              options: [
                'The theater was damaged.',
                'Many families asked for a later date.',
                'The dancers need more time to finish costumes.',
                'The studio is closing for repairs.',
              ],
              answer: 'C',
              evidence: [1],
            },
            {
              prompt: 'What can be inferred about Ms. Mendes?',
              options: [
                'She is the studio’s owner.',
                'She can no longer attend the recital.',
                'She must sell tickets for the show.',
                'She probably has a child performing in the recital.',
              ],
              answer: 'D',
              evidence: [1],
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'The Observer Effect in Science',
          body: [
            'In scientific experiments, researchers generally try to measure a phenomenon without changing it. Yet in some situations, the act of observing or measuring something can influence the behavior being studied. This general problem is sometimes called the observer effect. It can occur in many areas of research, although the exact mechanism differs depending on what is being observed.',
            'For example, people participating in a study may behave differently because they know they are being observed. A worker who normally takes frequent breaks might follow workplace rules more carefully when a researcher is present. Similarly, participants in a study about eating habits may temporarily change what they eat because they are aware that their choices are being recorded.',
            'The problem can make it difficult for researchers to determine whether their observations reflect normal behavior. To reduce this influence, researchers may use indirect measurements, allow participants time to become accustomed to the research setting, or compare behavior observed under different conditions.',
            'The observer effect does not necessarily make research unreliable. Instead, it highlights the importance of considering how the process of collecting information might influence the information itself. Researchers must therefore distinguish between changes caused by the phenomenon they are studying and changes caused by the act of observation.',
          ],
          questions: [
            {
              prompt: 'What is the main idea of the passage?',
              options: [
                'Scientific researchers should never observe human behavior directly.',
                'Observation can sometimes influence the behavior or phenomenon being studied, creating challenges for researchers.',
                'People generally behave dishonestly when participating in scientific studies.',
                'Indirect measurements are always more accurate than direct observations.',
              ],
              answer: 'B',
            },
            {
              prompt: 'The word “accustomed” in paragraph 3 is closest in meaning to',
              options: ['familiar', 'concerned', 'distracted', 'motivated'],
              answer: 'A',
              evidence: [2],
            },
            {
              prompt: 'Which sentence best expresses the essential information in the following sentence?',
              excerpt: [
                '**“The observer effect does not necessarily make research unreliable. Instead, it highlights the importance of considering how the process of collecting information might influence the information itself.”**',
              ],
              options: [
                'Research is unreliable whenever collecting information changes the behavior being studied.',
                'Researchers should consider whether the methods they use to collect information affect their findings.',
                'Collecting information is more important than ensuring the accuracy of research results.',
                'Researchers can eliminate the observer effect by changing how they collect information.',
              ],
              answer: 'B',
              evidence: [3],
            },
            {
              prompt: 'Which of the following is NOT mentioned as a possible example of the observer effect?',
              options: [
                'A worker taking fewer breaks when being observed',
                'A participant changing eating habits during a study',
                'A researcher changing the research question',
                'Participants behaving differently because their actions are recorded',
              ],
              answer: 'C',
            },
            {
              prompt:
                'What does the author mean by saying that researchers must distinguish between changes caused by the phenomenon and changes caused by observation?',
              options: [
                'Researchers need to determine whether their presence influenced the results.',
                'Researchers should avoid collecting information about human behavior.',
                'Researchers should assume that observed behavior is always unusual.',
                'Researchers need to make all participants behave identically.',
              ],
              answer: 'A',
              evidence: [3],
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
            'Glaciers are enormous masses of compacted snow and ice that slowly move across the land. Glaciers f{{orm}} when sn{{ow}} piles u{{p}} faster t{{han}} it mel{{ts}}. Over cent{{uries}}, the wei{{ght}} of n{{ew}} snow compre{{sses}} older laye{{rs}}. Eventually, the ice becomes thick enough to flow downhill under its own weight. Glaciers carve valleys, move boulders, and leave behind unusual landforms as they retreat. Today, many glaciers around the world are shrinking because of rising global temperatures. Scientists monitor them carefully because their melting raises sea levels for coastal communities. This is why glacier research matters so much.',
        },
        {
          type: 'passage',
          kind: 'notice',
          heading: 'Read a memo',
          title: 'Memorandum',
          fields: [
            { label: 'To', value: 'All Clinic Staff' },
            { label: 'From', value: 'Fiona Reyes, Operations Manager' },
            { label: 'Subject', value: 'Staff Parking Changes' },
          ],
          body: [
            'Beginning March 16, staff will no longer be able to park in the lot behind the east wing. That space is being converted into a loading area for deliveries. Staff who currently hold permits for that lot will be assigned spaces in the garage on Hadley Street. Permits for the garage can be picked up at the front desk, but you must show your current ID. The garage has a limited number of spaces, so staff who arrive after 8:30 a.m. may need to use street parking. Our goal is to keep deliveries moving quickly and to reduce traffic near the entrance. We appreciate your flexibility during this change.',
          ],
          questions: [
            {
              prompt: 'What can be inferred about staff who arrive after 8:30 a.m.?',
              options: [
                'They will be given a free parking pass.',
                'They will be asked to leave the clinic.',
                'They will be assigned a space in the east wing.',
                'They might have to park on the street.',
              ],
              answer: 'D',
            },
            {
              prompt: 'What must staff bring to pick up a garage permit?',
              options: ['Their current ID', 'A parking receipt', 'A signed letter from a manager', 'A copy of the memo'],
              answer: 'A',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'post',
          heading: 'Read a blog entry',
          title: 'Three Days on the Coast Train',
          body: [
            'Last month I decided to skip the highway and take the coast train instead. I bought a seat for the early departure, and I am glad I did. The windows face the ocean for most of the route, so I spent hours watching the waves. The seats are comfortable, but the dining car is small and sells mostly coffee and snacks, so I recommend packing lunch. My only complaint is that the train stops at many small towns, which makes the trip longer than the schedule suggests. If you have time and want a slow, relaxing trip, I highly recommend it. Just book early, because weekend trains sell out quickly.',
          ],
          questions: [
            {
              prompt: 'Why does the writer recommend packing lunch?',
              options: [
                'The train tickets include no seats.',
                'The dining car offers only coffee and snacks.',
                'The train stops for too long in each town.',
                'The food on the train is too expensive.',
              ],
              answer: 'B',
            },
            {
              prompt: 'When should readers book their tickets?',
              options: [
                'On the day of travel',
                'Only during the summer',
                'Right after the early departure',
                'Early, since weekend trains sell out quickly',
              ],
              answer: 'D',
            },
            {
              prompt: 'What is the main purpose of the blog entry?',
              options: [
                'To explain how to become a train conductor',
                'To share a personal experience and recommend a slow train trip',
                'To compare trains with highways for speed',
                'To list the best seats on the train',
              ],
              answer: 'B',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'The False Memory Puzzle',
          body: [
            'Human memory is not a perfect recording of past events. Instead, remembering involves reconstructing information, and this process can sometimes introduce details that were not part of the original experience.',
            'One way this can happen is through suggestions from other people. Imagine that several people witness the same event. Later, one person confidently describes an object that was supposedly present, even though it was not. When the others are asked to remember the event, some may eventually report seeing the same object. They may genuinely believe that they remember it, despite never actually seeing it.',
            'Researchers have found that memories can also be influenced by information encountered after an event. This means that remembering is not necessarily a process of retrieving an unchanged record. Instead, new information can become connected to the original memory.',
            'This does not mean that human memory is generally unreliable. People can remember many events accurately, especially when those events are important or repeatedly experienced. However, the reconstructive nature of memory means that confidence does not always guarantee accuracy. A person can feel extremely certain about a memory while still being mistaken about some of its details.',
          ],
          questions: [
            {
              prompt: 'The word “retrieving” in paragraph 3 is closest in meaning to',
              options: ['recording', 'organizing', 'changing', 'recovering'],
              answer: 'D',
              evidence: [2],
            },
            {
              prompt: 'Why does the author describe several people witnessing the same event?',
              options: [
                'To explain why some events are easier to remember',
                'To illustrate how information from another person can alter memory',
                'To demonstrate that group memories are more accurate',
                'To show why eyewitnesses should discuss events immediately',
              ],
              answer: 'B',
              evidence: [1],
            },
            {
              prompt: 'According to the passage, what may happen when people hear someone else’s description of an event?',
              options: [
                'They become less confident in their original memories.',
                'They usually recognize which details have been added to the story.',
                'They may come to believe they witnessed details that were not present.',
                'They tend to forget the event entirely.',
              ],
              answer: 'C',
              evidence: [1],
            },
            {
              prompt: 'Which sentence best expresses the essential information in the following sentence?',
              excerpt: [
                '**“However, the reconstructive nature of memory means that confidence does not always guarantee accuracy.”**',
              ],
              options: [
                'People can feel certain about memories that contain inaccuracies.',
                'Greater confidence makes accurate recall less likely.',
                'Low confidence often leads to inaccurate recollections.',
                'Memory accuracy depends mainly on confidence.',
              ],
              answer: 'A',
              evidence: [3],
            },
            {
              prompt: 'How does paragraph 4 relate to paragraph 3?',
              options: [
                'It challenges the idea that new information can influence existing memories.',
                'It clarifies that reconstructive memory can still produce accurate recollections.',
                'It illustrates how suggestions from others can create false memories.',
                'It introduces a different explanation for why people misremember events.',
              ],
              answer: 'B',
              evidence: [2, 3],
            },
          ],
        },
      ],
    },
  ],
}
