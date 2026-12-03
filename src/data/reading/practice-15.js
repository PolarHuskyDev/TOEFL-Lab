/**
 * Reading Practice 15 — transcribed from a YouTube reading test.
 * See ./index.js for the data format.
 */
import glossary from './practice-15.glossary.js'

export default {
  id: 'practice-15',
  glossary,
  title: 'Reading Practice 15',
  modules: [
    {
      items: [
        {
          type: 'complete-words',
          text:
            'Earthquakes are sudden movements of the ground that happen when rock layers shift. Most eart{{hquakes}} happen whe{{re}} giant tecto{{nic}} plates slow{{ly}} press toge{{ther}}. Stress bui{{lds}} slowly unt{{il}} rocks fina{{lly}} snap a{{nd}} release ene{{rgy}}. This sudden release sends waves through the ground in every direction. Small tremors may barely be felt, while strong ones can destroy buildings and bridges. Scientists use seismometers to measure these waves and estimate the strength of each quake. Although earthquakes cannot yet be predicted with accuracy, engineers design safer buildings to reduce the damage. Researchers continue to study fault lines around the world to better understand these events.',
        },
        {
          type: 'passage',
          kind: 'notice',
          heading: 'Read a notice',
          title: 'Riverside Library: Second Floor Closed',
          body: [
            'The second-floor reading room will be closed on Monday, March 3, while the carpet is replaced. Please use the first-floor study rooms during this time. The reading room will reopen on Thursday, March 6. Thank you for your patience.',
          ],
          questions: [
            {
              prompt: 'What should visitors do while the second floor is closed?',
              options: [
                'Read in the first-floor café',
                'Borrow books from the second floor',
                'Return all books to the front desk',
                'Use the first-floor study rooms',
              ],
              answer: 'D',
            },
            {
              prompt: 'What is the main purpose of the notice?',
              options: [
                'To inform visitors of a temporary closure',
                'To announce a new library schedule',
                'To ask for donations for new carpet',
                'To invite readers to a special event',
              ],
              answer: 'A',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'messages',
          heading: 'Read a message chain',
          messages: [
            { from: 'Priya', text: 'Hey Dan, are you still driving Leo to soccer on Saturday?' },
            { from: 'Dan', text: 'Yes, but my car is at the mechanic until Friday. Can you take him?' },
            { from: 'Priya', text: 'I have a dentist appointment that morning. Maybe Sarah can go?' },
            { from: 'Dan', text: 'Good idea. I’ll ask her. Practice starts at 9:30.' },
            { from: 'Priya', text: 'Thanks! I’ll pick him up after the game.' },
          ],
          questions: [
            {
              prompt: 'What time does soccer practice start?',
              options: ['9:00 a.m.', '4:15 p.m.', '9:30 a.m.', '10:00 a.m.'],
              answer: 'C',
              evidence: [3],
            },
            {
              prompt: 'Why can’t Priya take Leo to practice?',
              options: [
                'Her car is at the mechanic.',
                'She has a dentist appointment that morning.',
                'She has to work on Saturday.',
                'Leo does not want to go.',
              ],
              answer: 'B',
              evidence: [2],
            },
            {
              prompt: 'What can be inferred about Sarah?',
              options: [
                'She is the coach of Leo’s soccer team.',
                'She has already agreed to drive Leo.',
                'She will not be at the soccer game.',
                'She might be able to take Leo to practice.',
              ],
              answer: 'D',
              evidence: [2, 3],
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'The History of Time Zones',
          body: [
            'Before standardized time zones were established, local time was often determined by the position of the Sun. Noon occurred when the Sun reached its highest point in a particular location. Because this happened at slightly different moments in different places, neighboring towns could have different local times.',
            'This system became increasingly inconvenient during the nineteenth century as railways expanded. Train schedules required passengers and railway companies to coordinate departures and arrivals across long distances. If every town used its own local time, creating reliable schedules became difficult. Railways therefore began adopting standardized time systems covering larger geographic areas.',
            'The development of telegraph networks created another reason for standardizing time. Messages could travel rapidly across great distances, making differences between local times more noticeable and sometimes more problematic. Scientific and commercial activities also benefited from greater consistency in measuring time.',
            'Eventually, many countries adopted systems based on time zones, dividing the world into regions that shared a standard time. The boundaries of these zones were not determined entirely by geography; political and economic considerations also influenced their shape.',
            'Modern time zones may therefore appear to be a purely technical system, but their development was closely connected to changes in transportation, communication, commerce, and political organization.',
          ],
          questions: [
            {
              prompt: 'What is the passage mainly about?',
              options: [
                'Why the Sun is no longer used to measure time.',
                'How transportation and communication encouraged standardized time zones.',
                'How railways invented the concept of local time.',
                'Why politics has always determined how time is measured.',
              ],
              answer: 'B',
            },
            {
              prompt: 'The word “inconvenient” in the passage is closest in meaning to',
              options: ['difficult to manage', 'scientifically inaccurate', 'historically important', 'geographically unusual'],
              answer: 'A',
              evidence: [1],
            },
            {
              prompt: 'According to the passage, why did railways need standardized time?',
              options: [
                'To determine the position of the Sun',
                'To coordinate train schedules across different locations',
                'To reduce the distance between towns',
                'To communicate with passengers by telegraph',
              ],
              answer: 'B',
              evidence: [1],
            },
            {
              prompt: 'Which of the following is NOT mentioned as a factor that contributed to the adoption of standardized time?',
              options: ['Railways', 'Telegraph networks', 'Commercial activities', 'Agricultural technology'],
              answer: 'D',
            },
            {
              prompt: 'What does the passage suggest about the creation of time zones?',
              options: [
                'Their boundaries follow longitude precisely in every country.',
                'Scientific considerations were more important than practical needs.',
                'Practical and political needs influenced how time zones were organized.',
                'Countries adopted identical systems regardless of their circumstances.',
              ],
              answer: 'C',
              evidence: [3, 4],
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
            'Honeybees play a vital role in pollinating flowers across the world. Bees ca{{rry}} pollen f{{rom}} flower t{{o}} flower wh{{ile}} collecting nect{{ar}}. Each b{{ee}} visits ma{{ny}} different fl{{owers}} during on{{e}} foraging tri{{p}}. Bees communicate with each other by sharing information about where good flowers are located. Without bees and other pollinators, many fruits and vegetables would become much scarcer. Farmers protect bee habitats by planting wildflowers and avoiding harmful pesticides. Some people even keep hives in their backyards to support these important insects. Protecting pollinators is therefore important for food security and healthy ecosystems.',
        },
        {
          type: 'passage',
          kind: 'review',
          heading: 'Read a review',
          title: '★★★★☆ Marcus L., Spoke & Gear Bike Shop',
          body: [
            'I brought my old commuter bike in on a Tuesday morning, expecting a long wait. The mechanic, Ruth, had it ready by lunch. She fixed the brakes and noticed the chain was about to snap. She replaced it without charging me extra for the part. The bill was higher than I expected, mostly because of labor. Still, the shop kept me updated by text the whole time, and I appreciated that. The only downside is parking, which is limited to two spots out front.',
          ],
          questions: [
            {
              prompt: 'What can be inferred about Marcus?',
              options: [
                'He will probably never return to the shop.',
                'He was disappointed with the brake repair.',
                'He would likely recommend the shop to other riders.',
                'He had to wait all day for his bike.',
              ],
              answer: 'C',
            },
            {
              prompt: 'What did the mechanic replace without charging extra for the part?',
              options: ['The chain', 'The brakes', 'The bike seat', 'The tires'],
              answer: 'A',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'announcement',
          heading: 'Read an announcement',
          title: 'Oak Hollow Neighborhood Association: Recycling Schedule Change',
          body: [
            'Beginning April 1, curbside recycling will move from Wednesdays to Fridays. Glass and paper will still be collected every other week, but plastics and cans will now be picked up weekly. Residents should place bins at the curb by 7:00 a.m. on pickup days. Because of a holiday, the first pickup under the new schedule will take place on April 4 instead of April 3. Bins left at the curb after pickup should be returned to the house the same day. Questions can be sent to the association office.',
          ],
          questions: [
            {
              prompt: 'Why will the first pickup under the new schedule take place on April 4?',
              options: [
                'The collection trucks need repairs.',
                'Residents asked for a later pickup date.',
                'Glass and paper are collected only in that week.',
                'A holiday falls on the earlier date.',
              ],
              answer: 'D',
            },
            {
              prompt: 'When should residents put their bins out?',
              options: ['On Wednesday evening', 'By 7:00 a.m. on pickup days', 'After the first pickup', 'By noon on Friday'],
              answer: 'B',
            },
            {
              prompt: 'What is the main purpose of the announcement?',
              options: [
                'To ask residents to pay a recycling fee',
                'To explain how to sign up for glass pickup',
                'To inform residents of a change to recycling collection',
                'To invite residents to a neighborhood meeting',
              ],
              answer: 'C',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'The Origins of Maps',
          body: [
            'Maps are among the oldest means by which humans have represented their surroundings. Long before sophisticated cartographic techniques emerged, people developed visual depictions of landscapes, routes, and significant locations. Although these early maps often lacked modern standards of precision, they frequently reflected the practical priorities and constraints of their creators.',
            'Some early maps highlighted rivers, mountain ranges, coastlines, or routes connecting settlements. Others served more specialized purposes, including delineating property boundaries or facilitating military planning. The features represented therefore depended largely on the intended function of each map and the information its creators deemed relevant.',
            'Advances in surveying gradually enabled mapmakers to determine distances and positions with greater precision and consistency. Consequently, maps became increasingly instrumental in trade, exploration, administration, and scientific inquiry.',
            'Digital mapping has transformed cartographic practices once again. Nevertheless, its fundamental purpose remains comparable to that of early maps: to organize spatial information in ways that facilitate people’s understanding and navigation of their surroundings.',
          ],
          questions: [
            {
              prompt: 'What is the main purpose of the passage?',
              options: [
                'To explain why modern maps are more reliable than earlier representations',
                'To trace the development of mapmaking while highlighting its enduring purpose',
                'To compare the practical applications of military and commercial maps',
                'To show how mathematical advances transformed scientific research',
              ],
              answer: 'B',
            },
            {
              prompt: 'The word “deemed” in the passage is closest in meaning to',
              options: ['considered', 'discovered', 'demonstrated', 'established'],
              answer: 'A',
              evidence: [1],
            },
            {
              prompt: 'According to the passage, what determined which features appeared on early maps?',
              options: [
                'The geographical accuracy achievable with available techniques',
                'The scientific requirements of map users',
                'The intended function of the map and the relevance of the information',
                'The need to reproduce maps consistently',
              ],
              answer: 'C',
              evidence: [1],
            },
            {
              prompt: 'Which of the following is NOT mentioned as a development that influenced mapmaking?',
              options: [
                'Advances in surveying',
                'Developments in mathematics',
                'Improvements in navigation',
                'The invention of photography',
              ],
              answer: 'D',
            },
            {
              prompt:
                'There are four locations in the passage where the following sentence could be added. Where would the sentence best fit?',
              excerpt: [
                '**“Subsequent developments in mathematics, navigation, and printing facilitated the production of maps covering wider areas and enabled their more reliable reproduction.”**',
                'Some early maps highlighted rivers, mountain ranges, coastlines, or routes connecting settlements. [A] Others served more specialized purposes, including delineating property boundaries or facilitating military planning. [B] The features represented therefore depended largely on the intended function of each map and the information its creators deemed relevant. [C]',
                'Advances in surveying gradually enabled mapmakers to determine distances and positions with greater precision and consistency. [D]',
              ],
              options: ['Location A', 'Location B', 'Location C', 'Location D'],
              answer: 'D',
              evidence: [2],
            },
          ],
        },
      ],
    },
  ],
}
