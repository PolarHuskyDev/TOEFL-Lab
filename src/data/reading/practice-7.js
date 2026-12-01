/**
 * Reading Practice 7 — transcribed from a YouTube reading test.
 * See ./index.js for the data format.
 */
import glossary from './practice-7.glossary.js'

export default {
  id: 'practice-7',
  glossary,
  title: 'Reading Practice 7',
  modules: [
    {
      items: [
        {
          type: 'complete-words',
          text:
            'Cultural traditions help maintain social cohesion and collective identity. They a{{re}} transmitted thr{{ough}} shared practi{{ces}}, language, and symb{{olic}} rituals ac{{ross}} generations. Wh{{ile}} traditions prov{{ide}} continuity, th{{ey}} are n{{ot}} static and of{{ten}} evolve in response to social change. Globalization and modernization can weaken certain traditions, particularly among younger generations. However, cultural adaptation allows societies to preserve core values while remaining flexible. Studying cultural traditions helps explain how communities balance change and stability in a rapidly transforming world.',
        },
        {
          type: 'passage',
          kind: 'post',
          heading: 'Read a social media post',
          body: [
            'I visited the new café near campus this afternoon and was pleasantly surprised by the overall experience. The coffee had a rich flavor and clearly tasted freshly prepared. In addition, the staff went out of their way to make customers feel welcome, which created a relaxed atmosphere. However, because the café is relatively small, it tends to become overcrowded during peak hours. Despite this inconvenience, I would still recommend it to others.',
          ],
          questions: [
            {
              prompt: 'What problem does the writer mention?',
              options: [
                'The drinks are overpriced',
                'The service is slow',
                'The café becomes too crowded',
                'The location is inconvenient',
              ],
              answer: 'C',
            },
            {
              prompt: 'What can be inferred about the writer’s opinion?',
              options: [
                'The disadvantages outweigh the advantages',
                'The writer will probably return',
                'The café needs new management',
                'The coffee quality is inconsistent',
              ],
              answer: 'B',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'email',
          heading: 'Read an email from a professor',
          body: [
            'Dear students,',
            'I am writing to inform you that tomorrow’s class will start 15 minutes later than usual due to an important meeting that was scheduled unexpectedly. Although I do not anticipate a significant delay, the meeting may run slightly over time. Please adjust your plans accordingly and arrive at the new starting time. We will still cover all the planned material this week, so there is no need to worry about missing essential content.',
            'Best regards,',
            'Professor Lewis',
          ],
          questions: [
            {
              prompt: 'Why has the schedule changed?',
              options: [
                'The classroom is unavailable',
                'The professor has another commitment',
                'Students requested a later time',
                'Technical equipment needs repair',
              ],
              answer: 'B',
              evidence: [1],
            },
            {
              prompt: 'What does the professor suggest about the meeting?',
              options: [
                'It will definitely end on time',
                'It might take longer than expected',
                'It has been canceled',
                'It will shorten the class',
              ],
              answer: 'B',
              evidence: [1],
            },
            {
              prompt: 'What are students expected to do?',
              options: [
                'Arrive according to the revised schedule',
                'Come earlier than usual',
                'Skip the class if they are busy',
                'Prepare additional assignments',
              ],
              answer: 'A',
              evidence: [1],
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'Urban Heat Islands',
          body: [
            'Cities tend to be significantly warmer than surrounding rural areas, a phenomenon known as the “urban heat island” effect. This temperature difference arises primarily from human-built surfaces such as asphalt and concrete, which absorb and retain heat more efficiently than vegetation-covered land. During the day, these materials store solar radiation and gradually release it at night, preventing cities from cooling down. In addition, reduced tree cover limits natural cooling through shade and evapotranspiration, further intensifying heat accumulation.',
            'Beyond altering temperature patterns, urban heat islands substantially increase energy consumption, as residents rely more heavily on air conditioning systems to maintain comfortable indoor environments. Higher temperatures can also worsen air pollution because heat accelerates chemical reactions that produce ground-level ozone. Consequently, public health risks rise, particularly for elderly individuals and those with respiratory conditions during prolonged heat waves.',
            'To mitigate these effects, urban planners have introduced strategies such as green roofs, reflective building materials, expanded tree canopies, and redesigned public spaces. These interventions not only lower surface and air temperatures but also improve air quality, reduce energy demand, and enhance overall urban livability.',
          ],
          questions: [
            {
              prompt: 'All of the following are mentioned as consequences of urban heat islands EXCEPT',
              options: [
                'Higher electricity use',
                'Increased air pollution',
                'Greater risk during heat waves',
                'Expanded public transportation',
              ],
              answer: 'D',
              evidence: [1],
            },
            {
              prompt: 'It can be inferred that green roofs are effective because they',
              options: [
                'increase commercial profits',
                'replace heat-retaining surfaces with vegetation',
                'eliminate the need for electricity',
                'reduce urban population density',
              ],
              answer: 'B',
              evidence: [2],
            },
            {
              prompt: 'What is the relationship between paragraphs 1 and 2?',
              options: [
                'Paragraph 2 challenges the explanation in paragraph 1',
                'Paragraph 2 describes the historical origins of the phenomenon',
                'Paragraph 2 outlines the consequences of the process explained in paragraph 1',
                'Paragraph 2 presents an unrelated environmental issue',
              ],
              answer: 'C',
              evidence: [0, 1],
            },
            {
              prompt: 'In the passage, the word “mitigate” is closest in meaning to',
              options: ['measure', 'worsen', 'reduce', 'predict'],
              answer: 'C',
              evidence: [2],
            },
            {
              prompt: 'Which sentence best expresses the essential information in the following sentence?',
              excerpt: [
                '**“Beyond altering temperature patterns, urban heat islands substantially increase energy consumption, as residents rely more heavily on air conditioning systems to maintain comfortable indoor environments.”**',
              ],
              options: [
                'Urban heat islands change temperature patterns, which is uncomfortable.',
                'Because cities are warmer, people use more air conditioning, increasing energy use.',
                'Excessive air conditioning use results in creation of urban heat islands.',
                'Energy consumption reduces temperature differences, which has a positive influence on cities.',
              ],
              answer: 'B',
              evidence: [1],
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
            'Sleep quality is essential for physical health, emotional regulation, and cognitive functioning. During sl{{eep}}, the bo{{dy}} restores ene{{rgy}} and the br{{ain}} processes infor{{mation}} learned du{{ring}} the d{{ay}}. Insufficient sleep is assoc{{iated}} with redu{{ced}} concentration, weak{{ened}} immune response, and increased risk of chronic illness. Modern lifestyles, including screen use and irregular schedules, often disrupt healthy sleep patterns. As awareness of sleep science grows, individuals and institutions are emphasizing better sleep habits. Improving sleep quality supports long-term health and productivity.',
        },
        {
          type: 'passage',
          kind: 'review',
          heading: 'Read an online review',
          body: [
            'I stayed at this hotel for one night while traveling on business. The room was spotless, and the staff was courteous and efficient, which certainly got the trip off to a good start. That said, the Wi-Fi was painfully slow, and when you are up against the clock preparing for an important meeting, that can be a deal-breaker. Although the stay was manageable in the short term, I would think twice before booking again if reliable internet access were essential.',
          ],
          questions: [
            {
              prompt: 'What does the phrase “up against the clock” suggest?',
              options: [
                'The reviewer had plenty of spare time',
                'The reviewer was working under time pressure',
                'The meeting was canceled',
                'The reviewer arrived too early',
              ],
              answer: 'B',
            },
            {
              prompt: 'What overall evaluation does the reviewer imply?',
              options: [
                'The hotel exceeded expectations',
                'The reviewer would strongly recommend it for long stays',
                'The stay was entirely unsatisfactory',
                'The experience was acceptable but limited',
              ],
              answer: 'D',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'announcement',
          heading: 'Read an announcement',
          body: [
            'Beginning this month, the fitness center will close at 8 p.m. on Saturdays rather than 10 p.m.',
            'After reviewing attendance data, the administration concluded that keeping the facility open later was simply not worth the candle, as usage dropped off significantly in the late evening. By adjusting the schedule, the center aims to cut costs without compromising overall access. Weekday hours remain unchanged, and Sunday operations will continue as usual. Please plan your workouts accordingly to avoid being caught off guard.',
          ],
          questions: [
            {
              prompt: 'What modification has been introduced?',
              options: [
                'Saturday opening hours have been extended',
                'Saturday closing time has been brought forward',
                'Weekday hours have been reduced',
                'The center will temporarily suspend operations',
              ],
              answer: 'B',
              evidence: [0],
            },
            {
              prompt: 'What rationale is provided for the decision?',
              options: [
                'Members demanded shorter hours',
                'Staffing shortages made operation impossible',
                'Major renovations are about to begin',
                'Late-evening attendance was too low to justify costs',
              ],
              answer: 'D',
              evidence: [1],
            },
            {
              prompt: 'What tone does the announcement adopt?',
              options: [
                'Apologetic and defensive',
                'Informal and humorous',
                'Practical and matter-of-fact',
                'Urgent and alarming',
              ],
              answer: 'C',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'The Origins of Agriculture',
          body: [
            'For the vast majority of human history, communities sustained themselves through hunting wild animals and gathering edible plants. However, approximately 10,000 years ago, certain populations began deliberately cultivating crops and domesticating animals, initiating a profound transformation commonly referred to as the Neolithic Revolution. This shift did not occur uniformly across regions, yet wherever it emerged, it fundamentally altered patterns of social organization and human interaction with the environment.',
            'The development of agriculture generated more predictable food supplies, which in turn facilitated sustained population growth and the establishment of permanent settlements. As agricultural techniques improved, communities were able to produce surpluses that exceeded immediate subsistence needs. These surpluses enabled occupational specialization, allowing some individuals to devote themselves to crafts, trade, religious leadership, or governance. Over time, such differentiation contributed to increasingly hierarchical and administratively complex societies.',
            'Nevertheless, agriculture also introduced significant challenges. Dependence on a limited number of crops heightened vulnerability to drought, pests, and disease, while densely populated settlements accelerated the transmission of infectious illnesses, reshaping demographic patterns in lasting ways.',
          ],
          questions: [
            {
              prompt: 'Which of the following best captures the central argument of the passage?',
              options: [
                'The adoption of agriculture marked a turning point that restructured human societies',
                'Early agricultural societies were more egalitarian than hunter-gatherer groups',
                'Infectious diseases were the primary driver of social hierarchy',
                'Nomadic lifestyles prevented technological innovation',
              ],
              answer: 'A',
            },
            {
              prompt: 'The word “subsistence” in the second paragraph is closest in meaning to',
              options: ['migration', 'basic survival', 'trade expansion', 'political influence'],
              answer: 'B',
              evidence: [1],
            },
            {
              prompt: 'What is the author’s primary purpose in the third paragraph?',
              options: [
                'To emphasize that agricultural societies were technologically advanced',
                'To qualify the earlier discussion by introducing the drawbacks of agriculture',
                'To argue that hunting and gathering was more sustainable',
                'To describe regional differences in farming practices',
              ],
              answer: 'B',
              evidence: [2],
            },
            {
              prompt: 'What is the relationship between paragraphs 1 and 2?',
              options: [
                'Paragraph 2 challenges the historical interpretation introduced in paragraph 1',
                'Paragraph 2 shifts the focus to a different historical period',
                'Paragraph 2 provides specific consequences of the transformation outlined in paragraph 1',
                'Paragraph 2 presents a contrasting example from a separate civilization',
              ],
              answer: 'C',
              evidence: [0, 1],
            },
            {
              prompt:
                'There are four locations in the passage where the following sentence could be added. Where would the sentence best fit?',
              excerpt: [
                '**“This nomadic lifestyle required mobility and limited the accumulation of material possessions.”**',
                '[A] For the vast majority of human history, communities sustained themselves through hunting wild animals and gathering edible plants. [B] However, approximately 10,000 years ago, certain populations began deliberately cultivating crops and domesticating animals, initiating a profound transformation commonly referred to as the Neolithic Revolution. [C] This shift did not occur uniformly across regions, yet wherever it emerged, it fundamentally altered patterns of social organization and human interaction with the environment. [D]',
              ],
              options: ['Location A', 'Location B', 'Location C', 'Location D'],
              answer: 'B',
              evidence: [0],
            },
          ],
        },
      ],
    },
  ],
}
