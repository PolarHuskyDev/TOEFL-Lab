/**
 * Reading Practice 13 — transcribed from a YouTube reading test.
 * See ./index.js for the data format.
 */
import glossary from './practice-13.glossary.js'

export default {
  id: 'practice-13',
  glossary,
  title: 'Reading Practice 13',
  modules: [
    {
      items: [
        {
          type: 'complete-words',
          text:
            'Effective communication involves expressing ideas clearly while also understanding and respecting others’ perspectives. Strong communi{{cators}} listen activ{{ely}}, ask clarif{{ying}} questions, a{{nd}} adapt th{{eir}} message to su{{it}} different audie{{nces}} and conte{{xts}}. Poor communic{{ation}} can l{{ead}} to misunderstandings, conflict, and inefficiency in both professional and personal environments. By developing communication skills, individuals strengthen relationships, improve teamwork, and enhance leadership potential. Clear and thoughtful communication is essential for academic success, workplace collaboration, and meaningful social interaction in diverse settings.',
        },
        {
          type: 'passage',
          kind: 'notice',
          heading: 'Read a notice',
          body: [
            'The laundry room in the main apartment building will be closed for maintenance from March 12 to March 14. During this period, residents may use the laundry facilities in Building C instead. To enter Building C, residents must use their apartment access card and follow the laundry schedule posted near the entrance. Residents are encouraged to check the schedule before going to Building C, as the number of available machines may be limited.',
          ],
          questions: [
            {
              prompt: 'Why will the main laundry room be closed?',
              options: [
                'For a holiday event',
                'Because residents requested fewer services',
                'Because Building C is unavailable',
                'For maintenance work',
              ],
              answer: 'D',
            },
            {
              prompt: 'What should residents use to enter Building C?',
              options: [
                'A temporary key from the manager',
                'Their apartment access card',
                'A visitor registration form',
                'A phone application',
              ],
              answer: 'B',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'email',
          heading: 'Read an email',
          fields: [{ label: 'Subject', value: 'Spring Fitness Program Registration' }],
          body: [
            'Dear Residents,',
            'The community center will offer a six-week fitness program starting March 3. It will include yoga on Tuesdays, strength training on Thursdays, and outdoor walking on Saturdays. Participants can join all three activities or choose individual classes.',
            'Registration is open from February 10 to February 25. Those who register before February 15 will receive a free fitness guide. After February 25, registrations will only be accepted if spaces remain.',
            'Participants should bring a water bottle and exercise mat for yoga. The center will provide equipment for strength training.',
          ],
          questions: [
            {
              prompt: 'How many weeks will participants be able to attend the program?',
              options: ['Three', 'Six', 'Eight', 'Until February 25'],
              answer: 'B',
              evidence: [1],
            },
            {
              prompt: 'Which participant will receive a free fitness guide?',
              options: [
                'Someone who registers on February 20',
                'Someone who registers on February 15',
                'Someone who registers on February 14',
                'Someone who registers after the program begins',
              ],
              answer: 'C',
              evidence: [2],
            },
            {
              prompt: 'Which is true about the program?',
              options: [
                'Participants must attend all three activities.',
                'The center provides equipment for yoga.',
                'Registration is guaranteed after February 25.',
                'Participants can choose which activities to attend.',
              ],
              answer: 'D',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'Social Facilitation',
          body: [
            'Social facilitation refers to the tendency for a person’s performance to change when other people are present. In some situations, the presence of an audience can improve performance, particularly when a person is performing a familiar or simple task. For example, an experienced athlete may perform a well-practiced movement more effectively when competing in front of spectators. However, the presence of others does not always produce better results.',
            'When a task is difficult or unfamiliar, being observed can sometimes reduce performance. People may become more self-conscious or pay too much attention to actions that would normally occur automatically. A student who has practiced a presentation many times may speak confidently in front of an audience, while another student who is still learning the material may become distracted by the presence of listeners. Thus, the same social situation can have different effects depending on the task and the individual’s level of experience.',
            'Researchers have found that other factors can also influence social facilitation, including the size of the audience and how important the task seems to the individual. The phenomenon suggests that the presence of other people does not simply make performance better or worse. Instead, its effects depend partly on the type of activity and how prepared the person is. Recognizing these differences can be useful when designing classrooms, workplaces, and competitive environments.',
          ],
          questions: [
            {
              prompt: 'According to the passage, which factor can influence the effects of social facilitation?',
              options: [
                'The person’s age',
                'The length of the task',
                'The location of the activity',
                'The size of the audience',
              ],
              answer: 'D',
              evidence: [2],
            },
            {
              prompt: 'Which sentence best expresses the essential information in the following sentence?',
              excerpt: [
                '**“People may become more self-conscious or pay too much attention to actions that would normally occur automatically.”**',
              ],
              options: [
                'People may focus too much on their behavior when they are being observed.',
                'People usually become more confident when they pay attention to their actions.',
                'People can perform automatic actions only when no one is watching them.',
                'People are less aware of their behavior when they are performing difficult tasks.',
              ],
              answer: 'A',
              evidence: [1],
            },
            {
              prompt:
                'There are four locations in the passage where the following sentence could be added. Where would the sentence best fit?',
              excerpt: [
                '**“This effect is particularly likely when people are still developing the skills needed to perform the task.”**',
                'When a task is difficult or unfamiliar, being observed can sometimes reduce performance. [A] People may become more self-conscious or pay too much attention to actions that would normally occur automatically. [B] A student who has practiced a presentation many times may speak confidently in front of an audience, while another student who is still learning the material may become distracted by the presence of listeners. [C] Thus, the same social situation can have different effects depending on the task and the individual’s level of experience. [D]',
              ],
              options: ['Location A', 'Location B', 'Location C', 'Location D'],
              answer: 'B',
              evidence: [1],
            },
            {
              prompt: 'The word “familiar” in the passage is closest in meaning to',
              options: ['competitive', 'unusual', 'complicated', 'well-known'],
              answer: 'D',
              evidence: [0],
            },
            {
              prompt: 'What is the relationship between paragraphs 1 and 2?',
              options: [
                'Paragraph 2 explains a situation in which the effect described in paragraph 1 can be different.',
                'Paragraph 2 provides evidence that contradicts the main theory presented in paragraph 1.',
                'Paragraph 2 describes a new phenomenon that is unrelated to the examples in paragraph 1.',
                'Paragraph 2 explains how researchers solved a problem introduced in paragraph 1.',
              ],
              answer: 'A',
              evidence: [0, 1],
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
            'Historical knowledge enables individuals to understand the foundations of current social, political, and cultural systems. By study{{ing}} past ev{{ents}}, people c{{an}} identify recu{{rring}} patterns, signifi{{cant}} achievements, and crit{{ical}} mistakes th{{at}} continue t{{o}} influence mod{{ern}} societies. This aware{{ness}} encourages more thoughtful and informed decision-making regarding contemporary issues. History also shapes cultural identity and strengthens collective memory within communities. Understanding historical context promotes responsible citizenship and helps individuals appreciate the complexity of social change across time.',
        },
        {
          type: 'passage',
          kind: 'announcement',
          heading: 'Read an announcement',
          body: [
            'Dear Staff Members,',
            'Starting January 12, all employees must update their computer passwords as part of a company-wide security improvement. New passwords must contain at least twelve characters, including a number and a special symbol.',
            'Employees should complete the update by January 20. Anyone who misses the deadline will temporarily lose access to company systems until the password is changed.',
            'Employees who have difficulty creating a new password may contact IT Support. Requests should include the employee’s department and a brief description of the problem.',
          ],
          questions: [
            {
              prompt: 'Why is the company requiring employees to update their passwords?',
              options: [
                'To improve the security of company systems',
                'To give employees access to additional software',
                'To identify employees’ departments more easily',
                'To reduce the number of support requests',
              ],
              answer: 'A',
              evidence: [1],
            },
            {
              prompt: 'What will happen if an employee has not updated their password by January 20?',
              options: [
                'Their access to company systems will be permanently removed.',
                'They will have to complete a security training course.',
                'They will temporarily lose access until the password is changed.',
                'They will need their manager’s permission to create a new password.',
              ],
              answer: 'C',
              evidence: [2],
            },
          ],
        },
        {
          type: 'passage',
          kind: 'email',
          heading: 'Read an email',
          fields: [{ label: 'Subject', value: 'Room Inspection Schedule' }],
          body: [
            'Dear Residents,',
            'Annual room inspections in Maple Hall will be conducted from November 6 to November 10, between 9 a.m. and 4 p.m. Students do not need to be present, but rooms must be accessible to housing staff.',
            'Before the inspections, residents should remove personal items from heating units, clear food from shared refrigerators, and report maintenance problems through the housing portal by November 3.',
            'Students who cannot provide access during the inspection period must contact the Housing Office by November 1 to arrange an alternative time. Requests made after this date may not be accommodated.',
          ],
          questions: [
            {
              prompt: 'What can be inferred about students who do not contact the Housing Office by November 1?',
              options: [
                'They will have to remain in their rooms during the inspection.',
                'They may not be able to arrange another inspection time.',
                'They will automatically receive a housing contract extension.',
                'They will be required to pay an additional inspection fee.',
              ],
              answer: 'B',
              evidence: [3],
            },
            {
              prompt: 'What should residents do before the inspections?',
              options: [
                'Remain in their rooms during the inspection',
                'Remove personal items from heating units',
                'Move their food to another residence hall',
                'Submit a new housing application',
              ],
              answer: 'B',
              evidence: [2],
            },
            {
              prompt: 'What should a student do if they cannot provide room access?',
              options: [
                'Contact the Housing Office by November 1',
                'Report the problem after the inspections',
                'Ask another resident to provide access',
                'Cancel their housing contract',
              ],
              answer: 'A',
              evidence: [3],
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'The Mere Exposure Effect',
          body: [
            'The mere exposure effect is a psychological phenomenon in which people tend to develop more positive feelings toward something after encountering it repeatedly. Familiarity can make an object, person, idea, or piece of music seem more comfortable or appealing, even when the individual has not consciously decided that it is better. For example, a song that initially seems uninteresting may become more enjoyable after a person hears it several times.',
            'The effect has been observed in a variety of everyday situations. Advertisers may repeatedly display a brand name so that consumers become familiar with it. Similarly, people may develop greater liking for a particular place after visiting it several times. Repeated exposure does not necessarily mean that people will consciously remember every previous encounter. Instead, familiarity itself can influence their reactions.',
            'However, the mere exposure effect does not mean that repeated contact will always produce positive feelings. If an experience is strongly unpleasant, additional exposure may not increase someone’s liking for it. The effect can also depend on how often something is encountered and whether the person notices the repetition. Understanding the phenomenon helps explain why familiarity can influence preferences and why repeated exposure is sometimes used in advertising and other forms of communication.',
          ],
          questions: [
            {
              prompt: 'What is the main idea of the passage?',
              options: [
                'People usually remember every advertisement they see.',
                'Repeated exposure can increase familiarity and positive feelings, although this effect has limits.',
                'Advertising is the main reason people develop personal preferences.',
                'People always prefer familiar things to unfamiliar ones.',
              ],
              answer: 'B',
            },
            {
              prompt: 'The word “appealing” in the passage is closest in meaning to',
              options: ['attractive', 'confusing', 'expensive', 'unusual'],
              answer: 'A',
              evidence: [0],
            },
            {
              prompt: 'Why does the author mention advertising and visiting a particular place?',
              options: [
                'To show that repeated exposure can influence preferences in different everyday situations.',
                'To explain why advertising is more effective than personal experience.',
                'To compare commercial products with tourist destinations.',
                'To show that people consciously remember every repeated encounter.',
              ],
              answer: 'A',
              evidence: [1],
            },
            {
              prompt: 'What can be inferred about how repeated advertising may influence consumers?',
              options: [
                'Repeated ads are effective only for brands people already like.',
                'Consumers need to remember every ad to like a brand.',
                'Consumers may like a brand more without remembering every ad.',
                'Consumers usually dislike brands after seeing the same ad repeatedly.',
              ],
              answer: 'C',
              evidence: [1],
            },
            {
              prompt: 'According to the passage, all of the following are true EXCEPT',
              options: [
                'Repeated exposure can make something seem more familiar.',
                'The mere exposure effect can influence people’s preferences.',
                'The effect can occur even when people do not consciously remember every encounter.',
                'Repeated exposure always causes people to develop positive feelings.',
              ],
              answer: 'D',
            },
          ],
        },
      ],
    },
  ],
}
