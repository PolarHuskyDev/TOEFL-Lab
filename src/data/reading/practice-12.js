/**
 * Reading Practice 12 — transcribed from a YouTube reading test.
 * See ./index.js for the data format.
 */
import glossary from './practice-12.glossary.js'

export default {
  id: 'practice-12',
  glossary,
  title: 'Reading Practice 12',
  modules: [
    {
      items: [
        {
          type: 'complete-words',
          text:
            'Digital literacy is the ability to use technology effectively, safely, and responsibly in various contexts. It inclu{{des}} evaluating t{{he}} credibility of onl{{ine}} information, prote{{cting}} personal da{{ta}}, and communi{{cating}} appropriately in dig{{ital}} environments. A{{s}} technology beco{{mes}} deeply integr{{ated}} into education, work, and social interaction, digital literacy is increasingly essential. Schools and universities emphasize these skills to prepare students for modern challenges. Individuals with strong digital literacy can use technological tools productively while minimizing risks such as misinformation, cybercrime, and privacy violations.',
        },
        {
          type: 'passage',
          kind: 'notice',
          heading: 'Read a notice',
          body: [
            'The Language Center’s conversation club meets every Wednesday from 4:30 to 5:45 p.m. The club is open to all students who are currently enrolled at the university. To attend a particular week’s session, students must register online by noon on Monday. Each meeting focuses on a different topic, which is announced on the center’s website every Friday. This gives students time to check the topic and decide whether they want to attend.',
          ],
          questions: [
            {
              prompt: 'Who can participate in the conversation club?',
              options: [
                'Only advanced-level students',
                'All currently enrolled students',
                'Students who register after Wednesday',
                'Only students taking a specific language course',
              ],
              answer: 'B',
            },
            {
              prompt: 'Why might students check the center’s website before registering?',
              options: [
                'To find out what will be discussed at the next session',
                'To see whether they qualify for advanced language courses',
                'To change the time of the weekly conversation club',
                'To find out which instructor will lead the entire program',
              ],
              answer: 'A',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'announcement',
          heading: 'Read a policy update',
          body: [
            'Starting September 1, employees who want to work from home more than two days per week must submit a request through the WorkFlex portal at least ten business days in advance. Requests must include their preferred workdays and confirmation of a suitable workspace. Managers will review requests within five business days. Employees with already approved remote schedules only need to submit a new request if they want to change their current arrangement. Emergency requests may be sent directly to a supervisor.',
          ],
          questions: [
            {
              prompt: 'What is the main purpose of the announcement?',
              options: [
                'To ask employees to work from home more often',
                'To explain why the company is ending remote work',
                'To introduce a new procedure for requesting regular remote work',
                'To announce changes to employees’ working hours',
              ],
              answer: 'C',
            },
            {
              prompt: 'Which employees must submit a request through the WorkFlex portal?',
              options: [
                'Employees who want to work remotely at least three days per week',
                'Employees with already approved remote schedules',
                'Employees requesting emergency remote work',
                'Employees who work in the office every day',
              ],
              answer: 'A',
            },
            {
              prompt: 'What should an employee do if they already have an approved remote schedule?',
              options: [
                'Submit a new request before September 1',
                'Change their schedule through the WorkFlex portal',
                'Submit a new request only if they want to make changes',
                'Send their schedule directly to Human Resources',
              ],
              answer: 'C',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'The Placebo Effect',
          body: [
            'The placebo effect occurs when a person experiences a change in their condition after receiving a treatment that does not contain an active ingredient intended to produce that change. Expectations about a treatment can influence how people perceive symptoms and evaluate their health. For example, someone who believes a pill will reduce discomfort may feel better even when the pill contains no medication that directly treats the problem.',
            'The placebo effect is important in medical research because scientists need to determine whether a treatment produces benefits beyond those caused by expectations. In clinical trials, researchers may give one group an active treatment and another group a placebo. If both groups improve by similar amounts, researchers may question whether the treatment itself caused the improvement. Placebo-controlled studies therefore help researchers evaluate the actual effects of medical treatments.',
            'The effect does not mean that people’s symptoms are imaginary. Expectations can influence experiences such as the perception of pain. However, the strength of the placebo effect can vary depending on the individual, the condition, and how the treatment is presented. Understanding this phenomenon helps researchers design more reliable studies and explains how expectations can influence people’s experiences of treatment.',
          ],
          questions: [
            {
              prompt: 'What is the main idea of the passage?',
              options: [
                'Medical treatments are generally less effective than expected.',
                'The placebo effect shows how expectations can affect treatment experiences.',
                'People should use placebos instead of medical treatments.',
                'Clinical trials are unnecessary when patients report feeling better.',
              ],
              answer: 'B',
            },
            {
              prompt: 'The word “active” in the passage is closest in meaning to',
              options: [
                'containing an active ingredient',
                'requiring physical movement',
                'involving many participants',
                'producing immediate results',
              ],
              answer: 'A',
              evidence: [1],
            },
            {
              prompt: 'Why does the author mention clinical trials?',
              options: [
                'To explain how researchers separate treatment effects from expectations.',
                'To show that some patients prefer inactive treatments.',
                'To explain why some medical studies are conducted without participants.',
                'To argue that patients should not trust medical researchers.',
              ],
              answer: 'A',
              evidence: [1],
            },
            {
              prompt: 'What can be inferred about placebo-controlled studies?',
              options: [
                'Improvement in both groups does not prove the treatment caused it.',
                'They prevent expectations from affecting participants.',
                'They are used only when treatments have no active ingredients.',
                'They always produce identical results for both groups.',
              ],
              answer: 'A',
              evidence: [1],
            },
            {
              prompt: 'According to the passage, all of the following are true EXCEPT',
              options: [
                'Expectations can affect how people experience symptoms.',
                'Placebo-controlled studies can help evaluate medical treatments.',
                'The placebo effect means that reported symptoms are not real.',
                'The strength of the placebo effect can vary among individuals.',
              ],
              answer: 'C',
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
            'Work-life balance refers to managing professional responsibilities and personal life in a healthy, sustainable manner. When indivi{{duals}} focus excess{{ively}} on wo{{rk}}, they m{{ay}} experience stre{{ss}}, fatigue, and burn{{out}}, which redu{{ce}} overall well-be{{ing}}. Establishing cle{{ar}} boundaries and sched{{uling}} regular personal time allows people to rest and maintain long-term motivation. Many employers now recognize that balanced employees demonstrate greater productivity, creativity, and job satisfaction. Achieving work-life balance not only protects mental and physical health but also contributes to sustained professional growth and personal fulfillment.',
        },
        {
          type: 'passage',
          kind: 'sign',
          heading: 'Read a sign',
          body: [
            'Visitor parking is available Monday through Friday from 7:00 a.m. to 6:00 p.m. Employees may park in the main lot using their assigned parking permits, which must be displayed on their vehicles at all times. Visitors who need to park on company property must register their vehicles at the front desk before entering the parking area. They will receive a temporary parking pass that must be placed on the dashboard. Visitor parking is limited to a maximum of three hours, and spaces are available on a first-come, first-served basis. Visitor parking is not available on weekends or public holidays.',
          ],
          questions: [
            {
              prompt: 'What must visitors do before parking?',
              options: [
                'Request an employee parking permit',
                'Reserve a space one week in advance',
                'Park only after 6:00 p.m.',
                'Register their vehicles at the front desk',
              ],
              answer: 'D',
            },
            {
              prompt: 'Why must visitors place the temporary parking pass on the dashboard?',
              options: [
                'So parking staff can identify authorized visitor vehicles',
                'So employees can book the parking space in advance',
                'So visitors can extend their parking time',
                'So the front desk can clean the visitor’s vehicle',
              ],
              answer: 'A',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'notice',
          heading: 'Read an update',
          body: [
            'Your assignment due date has been extended from Wednesday to Friday to give students more time to complete the final section. Several students reported technical difficulties when uploading their files, and the university’s technical team is currently working to resolve the problem. If the platform continues to show an error, students may submit their completed assignment by email instead. However, students should make sure their file is attached correctly and use their university email account when sending it.',
          ],
          questions: [
            {
              prompt: 'Why was the due date extended?',
              options: [
                'The earlier deadline wasn’t realistic',
                'The instructor will be traveling',
                'Students experienced technical problems',
                'Fewer students than expected completed the assignment',
              ],
              answer: 'C',
            },
            {
              prompt: 'What should students do when submitting the assignment by email?',
              options: [
                'Send it from a personal email account',
                'Attach the file and use their university email account',
                'Contact the technical team before sending the file',
                'Submit a printed copy to the instructor',
              ],
              answer: 'B',
            },
            {
              prompt: 'What can be inferred about students whose assignments were successfully uploaded?',
              options: [
                'They must submit their assignments again by email',
                'They do not need to use the alternative email method',
                'They will receive additional time to complete another assignment',
                'They must contact the technical team to confirm their submission',
              ],
              answer: 'B',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'Ecological Succession',
          body: [
            'Ecological succession is the gradual process through which the organisms living in an ecosystem change over time. It can occur when an environment is newly formed or when an existing ecosystem is disturbed. As different species establish themselves, they alter conditions such as the availability of nutrients, sunlight, and shelter. These changes can make the environment more suitable for some species and less suitable for others.',
            'One form of succession occurs where little or no soil exists, such as on newly exposed rock. Organisms such as lichens and certain microorganisms may establish themselves first and contribute to soil formation. A different form occurs after a disturbance such as a forest fire when soil remains. Because nutrients and some organisms may survive, recovery can occur more quickly.',
            'Succession does not always lead to exactly the same final community. Climate, soil conditions, the type of disturbance, and the species available in the surrounding area can influence the process. Understanding ecological succession helps scientists study how ecosystems recover from disturbances and how communities change as environmental conditions develop. It also provides useful information for managing damaged habitats and supporting their recovery.',
          ],
          questions: [
            {
              prompt: 'The word “disturbance” in the passage is closest in meaning to',
              options: ['disruption', 'improvement', 'prediction', 'measurement'],
              answer: 'A',
              evidence: [1],
            },
            {
              prompt: 'What is one factor that can influence the final community in an ecosystem?',
              options: [
                'The age of the scientists studying it',
                'The climate of the area',
                'The number of plants initially observed',
                'The length of the recovery period',
              ],
              answer: 'B',
              evidence: [2],
            },
            {
              prompt: 'Why does the author mention lichens and microorganisms?',
              options: [
                'To explain why forest fires are common in certain ecosystems.',
                'To provide examples of organisms that can help begin soil formation.',
                'To show that they are found mainly in newly formed ecosystems.',
                'To compare them with organisms found only in mature forests.',
              ],
              answer: 'B',
              evidence: [1],
            },
            {
              prompt: 'Which sentence best expresses the essential information in the following sentence?',
              excerpt: [
                '**“As different species establish themselves, they alter conditions such as the availability of nutrients, sunlight, and shelter.”**',
              ],
              options: [
                'Environmental conditions prevent new species from becoming established.',
                'All species require the same amounts of nutrients and sunlight.',
                'New species can change environmental conditions as they become established.',
                'Nutrients and sunlight are the only factors that affect ecosystems.',
              ],
              answer: 'C',
              evidence: [0],
            },
            {
              prompt:
                'There are four locations in the passage where the following sentence could be added. Where would the sentence best fit?',
              excerpt: [
                '**“Plants can then grow, followed by other organisms that depend on them.”**',
                'One form of succession occurs where little or no soil exists, such as on newly exposed rock. [A] Organisms such as lichens and certain microorganisms may establish themselves first and contribute to soil formation. [B] A different form occurs after a disturbance such as a forest fire when soil remains. [C] Because nutrients and some organisms may survive, recovery can occur more quickly. [D]',
              ],
              options: ['Location A', 'Location B', 'Location C', 'Location D'],
              answer: 'B',
              evidence: [1],
            },
          ],
        },
      ],
    },
  ],
}
