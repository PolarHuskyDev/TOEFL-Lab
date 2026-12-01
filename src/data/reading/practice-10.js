/**
 * Reading Practice 10 — transcribed from a YouTube reading test.
 * See ./index.js for the data format.
 */
import glossary from './practice-10.glossary.js'

export default {
  id: 'practice-10',
  glossary,
  title: 'Reading Practice 10',
  modules: [
    {
      items: [
        {
          type: 'complete-words',
          text:
            'Healthy eating habits contribute significantly to long-term physical and mental well-being. Balanced die{{ts}} provide essen{{tial}} nutrients th{{at}} support ene{{rgy}} levels, immu{{ne}} function, a{{nd}} overall he{{alth}}. Excessive consu{{mption}} of proce{{ssed}} foods, su{{gar}}, and unhealthy fats can lead to chronic diseases such as diabetes and heart conditions. Awareness of nutrition helps individuals make informed food choices. Developing consistent healthy eating routines reduces health risks and improves quality of life. Proper nutrition also supports concentration, mood stability, and productivity in daily activities.',
        },
        {
          type: 'passage',
          kind: 'notice',
          heading: 'Read a campus cafeteria notice',
          body: [
            'Due to a temporary shortage of staff, the cafeteria will provide a limited menu this week. Popular items like pasta bowls and custom sandwiches will still be available, but several specialty dishes will not be offered. We apologize for any inconvenience, and we expect to return to the full menu next Monday once additional staff members complete their training.',
          ],
          questions: [
            {
              prompt: 'Why has the cafeteria reduced the number of food options?',
              options: [
                'The cafeteria is undergoing renovations',
                'New employees are still in training',
                'The cafeteria has recently changed ownership',
                'Some kitchen equipment needs to be repaired',
              ],
              answer: 'B',
            },
            {
              prompt: 'What is the cafeteria administration expecting to happen next week?',
              options: [
                'More specialty meals will be added gradually.',
                'Food prices will increase.',
                'The cafeteria will return to its usual menu.',
                'The cafeteria will close for maintenance.',
              ],
              answer: 'C',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'notice',
          heading: 'Read an online shipping update',
          body: [
            'Your package has left the distribution center and is currently making its way to the destination. According to the latest estimate, it should arrive sometime between Tuesday and Thursday. You can monitor its progress using the tracking link below. While most deliveries arrive on schedule, severe weather conditions or transportation disruptions may occasionally cause delays. If you expect to be unavailable during the delivery period, you may choose to have the package delivered to a nearby pickup location instead.',
          ],
          questions: [
            {
              prompt: 'What does the notice suggest about the package?',
              options: [
                'It has not yet been processed.',
                'It is currently being transported.',
                'It has already been delivered.',
                'It is being returned to the sender.',
              ],
              answer: 'B',
            },
            {
              prompt: 'According to the notice, what could interfere with the expected arrival date?',
              options: [
                'Technical problems with the tracking system.',
                'A shortage of delivery workers.',
                'Weather-related or transportation issues.',
                'Problems with the customer’s payment.',
              ],
              answer: 'C',
            },
            {
              prompt: 'What can customers do if they are not available to receive the package?',
              options: [
                'Cancel the shipment.',
                'Change the delivery address permanently.',
                'Request delivery to another nearby collection point.',
                'Extend the delivery period by one week.',
              ],
              answer: 'C',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'Cultural Diffusion',
          body: [
            'Cultural diffusion refers to the spread of ideas, beliefs, technologies, customs, and social practices from one society to another. This process has played a significant role throughout human history and has occurred through trade, migration, exploration, conquest, and communication. When people from different cultural backgrounds interact, they often exchange traditions, values, and knowledge that influence many aspects of daily life, including language, food, art, fashion, and social behavior.',
            'Although cultural diffusion frequently encourages innovation and broadens perspectives, it can also have negative consequences. In some situations, cultures with greater economic, political, or technological influence spread their practices more widely than others. As a result, smaller cultural groups may gradually lose traditional customs, languages, or beliefs. This trend can contribute to cultural homogenization, a process in which distinct cultural identities become less noticeable as societies adopt similar patterns and lifestyles.',
            'In the modern era, globalization has dramatically accelerated cultural diffusion. Improvements in transportation and digital technology allow information to travel across the world within seconds. Social media platforms, streaming services, and online communities enable individuals to share cultural content with international audiences almost instantly. While this increased connectivity creates opportunities for learning and cooperation, it also raises concerns about preserving cultural diversity in an increasingly interconnected world.',
          ],
          questions: [
            {
              prompt: 'Which of the following best states the main idea of the passage?',
              options: [
                'Cultural diffusion primarily creates negative consequences for societies',
                'Cultural diffusion spreads cultural elements and has both benefits and challenges',
                'Recently, globalization has been preventing cultural exchange',
                'Traditions usually don’t change in most countries',
              ],
              answer: 'B',
            },
            {
              prompt: 'The word “homogenization” in the passage is closest in meaning to',
              options: ['diversification', 'standardization', 'isolation', 'preservation'],
              answer: 'B',
              evidence: [1],
            },
            {
              prompt: 'What can be inferred from the passage about societies with less cultural influence?',
              options: [
                'Their traditions may be more vulnerable to being replaced over time.',
                'They are unlikely to participate in cultural exchange.',
                'They benefit more from globalization than larger societies.',
                'They tend to adopt fewer technological innovations.',
              ],
              answer: 'A',
              evidence: [1],
            },
            {
              prompt: 'According to the passage, all of the following are true EXCEPT',
              options: [
                'Cultural diffusion can occur through migration and trade.',
                'Social media has increased the speed at which cultural content can spread.',
                'Smaller cultural groups may lose some traditional practices over time.',
                'Cultural diffusion only became possible after the development of digital technology.',
              ],
              answer: 'D',
            },
            {
              prompt:
                'Why does the author mention trade, migration, exploration, conquest, and communication in the first paragraph?',
              options: [
                'To provide examples of the ways cultural diffusion occurs.',
                'To compare modern and historical societies.',
                'To identify the most effective method of spreading culture.',
                'To explain why cultural traditions disappear.',
              ],
              answer: 'A',
              evidence: [0],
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
            'Public transportation plays a key role in reducing traffic congestion, pollution, and travel costs in urban areas. Efficient sys{{tems}} allow la{{rge}} numbers o{{f}} people to mo{{ve}} quickly and afford{{ably}} across cit{{ies}}. Investments in bu{{ses}}, trains, and subw{{ays}} contribute to environ{{mental}} sustainability by lowe{{ring}} the number of private vehicles on the road. Reliable transportation networks also improve access to employment, education, and healthcare. As cities grow, expanding and modernizing public transport becomes increasingly important. Well-planned systems enhance both economic activity and residents’ quality of life.',
        },
        {
          type: 'passage',
          kind: 'post',
          heading: 'Read a travel blog entry',
          body: [
            'Last weekend, I took a short trip to a coastal town located a couple of hours outside the city. What impressed me most was how relaxed and unspoiled the area felt compared to more popular tourist destinations. I spent much of my time browsing outdoor markets, where local craftspeople displayed handmade jewelry, ceramics, and artwork inspired by the region’s history. Although the town itself was charming, getting around without a car proved somewhat inconvenient. Public transportation was infrequent, and I ended up waiting nearly an hour for the return bus. Even so, the town’s quiet atmosphere and scenic surroundings more than compensated for the minor inconvenience.',
          ],
          questions: [
            {
              prompt: 'What aspect of the trip did the writer find particularly appealing?',
              options: [
                'The variety of entertainment options available after dark.',
                'The opportunity to explore locally produced crafts and artwork.',
                'The efficiency of the town’s transportation network.',
                'The large number of modern shopping centers.',
              ],
              answer: 'B',
            },
            {
              prompt: 'Which challenge did the writer encounter during the visit?',
              options: [
                'Reaching the town took significantly longer than expected.',
                'Accommodation costs were higher than anticipated.',
                'Popular tourist sites were overcrowded throughout the weekend.',
                'Limited transportation made traveling around the area less convenient.',
              ],
              answer: 'D',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'email',
          heading: 'Read a message from a tutor',
          body: [
            'Hello, Mark. This is your Science tutor with an update regarding our scheduled meeting. Due to a professional development workshop that I have been asked to attend tomorrow afternoon, I need to reschedule your appointment. Instead of meeting at 2:00 p.m., we’ll meet at 4:00 p.m. in Room 314 as originally planned. If this revised time creates any conflicts with your schedule, please contact me at your earliest convenience so that we can discuss alternative arrangements.',
          ],
          questions: [
            {
              prompt: 'What is the main purpose of the message?',
              options: [
                'To explain changes to a classroom location.',
                'To notify a student about a scheduling change.',
                'To provide details about an upcoming workshop.',
                'To introduce a new tutoring program.',
              ],
              answer: 'B',
            },
            {
              prompt: 'What does the tutor ask the student to do if the new arrangement is unsuitable?',
              options: [
                'Contact the department office to request a different room.',
                'Attend the session remotely instead.',
                'Contact the tutor to discuss other possible options.',
                'Arrive earlier and wait until the tutor is available.',
              ],
              answer: 'C',
            },
            {
              prompt: 'What can be inferred from the message?',
              options: [
                'The tutor expects the workshop to end before 4:00 p.m.',
                'The meeting will take place online instead of in person.',
                'The student previously requested a different appointment time.',
                'The tutor will be unavailable for the rest of the week.',
              ],
              answer: 'A',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'Collective Memory',
          body: [
            'Collective memory refers to the shared understanding of the past held by a group, community, or society. Unlike individual memory, which is based on personal experiences, collective memory is shaped through stories, traditions, education, and public commemorations. Historical events that become part of a society’s collective memory often influence how people understand their identity and their relationship to others.',
            'The formation of collective memory is not always a straightforward process. Different groups may remember the same event in different ways depending on their experiences and perspectives. Governments, educational institutions, and media organizations can also play a role in determining which events receive greater attention and how they are interpreted. As a result, collective memory is often selective rather than completely objective.',
            'Despite these limitations, collective memory serves important social functions. Shared memories can strengthen social bonds and provide communities with a sense of continuity across generations. At the same time, disagreements about historical events may lead to debates about how the past should be represented. Consequently, collective memory is best understood not as a perfect record of history but as an evolving interpretation of it.',
          ],
          questions: [
            {
              prompt: 'Which of the following best states the main idea of the passage?',
              options: [
                'Collective memory is an inaccurate form of historical record.',
                'Governments control all public understanding of history.',
                'Collective memory influences societies and is shaped by multiple factors.',
                'Historical events are generally remembered in the same way by all groups.',
              ],
              answer: 'C',
            },
            {
              prompt: 'The word "continuity" in the passage is closest in meaning to',
              options: ['conflict', 'stability', 'uncertainty', 'separation'],
              answer: 'B',
              evidence: [2],
            },
            {
              prompt: 'According to the passage, all of the following influence collective memory EXCEPT',
              options: ['education', 'public commemorations', 'media organizations', 'genetic inheritance'],
              answer: 'D',
              evidence: [0, 1],
            },
            {
              prompt: 'What is the relationship between paragraphs 2 and 3?',
              options: [
                'Paragraph 3 discusses ways of eliminating the limitations described in paragraph 2 and shows the result it can lead to.',
                'Paragraph 3 contradicts the claim made in paragraph 2.',
                'Paragraph 3 explains the historical origins of the issues discussed in paragraph 2.',
                'Paragraph 3 acknowledges the limitations described in paragraph 2 and discusses the functions of the same concept.',
              ],
              answer: 'D',
              evidence: [1, 2],
            },
            {
              prompt: 'Which of the following best expresses the essential information in the following sentence?',
              excerpt: [
                '**Consequently, collective memory is best understood not as a perfect record of history but as an evolving interpretation of it.**',
              ],
              options: [
                'Collective memory provides a completely accurate account of historical events.',
                'Collective memory changes over time and reflects how people interpret the past.',
                'Collective memory becomes less important as societies develop.',
                'Collective memory is based entirely on personal experiences rather than shared events.',
              ],
              answer: 'B',
              evidence: [2],
            },
          ],
        },
      ],
    },
  ],
}
