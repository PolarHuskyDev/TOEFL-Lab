/**
 * Reading Practice 14 — transcribed from a YouTube reading test.
 * See ./index.js for the data format.
 */
import glossary from './practice-14.glossary.js'

export default {
  id: 'practice-14',
  glossary,
  title: 'Reading Practice 14',
  modules: [
    {
      items: [
        {
          type: 'complete-words',
          text:
            'Personal responsibility involves taking ownership of one’s decisions, actions, and their consequences. Respons{{ible}} individuals under{{stand}} that the{{ir}} behavior aff{{ects}} others a{{nd}} strive t{{o}} act w{{ith}} integrity and accounta{{bility}}. This qual{{ity}} fosters tru{{st}}, strengthens relationships, and promotes reliability in both personal and professional contexts. Developing personal responsibility requires self-awareness, discipline, and a willingness to learn from mistakes. Over time, this trait supports independence, maturity, and consistent progress toward personal and professional goals.',
        },
        {
          type: 'passage',
          kind: 'announcement',
          heading: 'Read a company announcement',
          body: [
            'All employees who work in the warehouse are required to complete a first aid course before July 30. The course is available online from July 1 to July 25 and takes approximately two hours to complete. Employees can complete the course at any time during this period, but they are responsible for making sure they finish it before the deadline. The course covers basic first aid procedures and how to respond to common workplace emergencies. After successfully completing the course, employees will receive a digital certificate by email.',
          ],
          questions: [
            {
              prompt: 'Who is required to complete the first aid course?',
              options: [
                'All employees who work for the company',
                'Employees who work in the warehouse',
                'New employees who are hired before July 30',
                'Employees who have experienced a workplace emergency',
              ],
              answer: 'B',
            },
            {
              prompt: 'What should employees do if they want to complete the course?',
              options: [
                'Complete it online between July 1 and July 25',
                'Register for the course after July 25',
                'Complete it before July 1 to receive a certificate',
                'Ask their manager to complete the course for them',
              ],
              answer: 'A',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'email',
          heading: 'Read an email',
          body: [
            'Dear First-Year Students,',
            'Students must finalize their course selections for the spring semester by December 8. After this deadline, changes to course schedules will only be permitted in exceptional circumstances and will require approval from an academic advisor.',
            'Students who would like guidance when selecting their courses can attend advising sessions offered between November 20 and December 5. Sessions are available both online and in person. However, students are required to register at least two days in advance, and spaces may be limited.',
            'Students intending to enroll in a course that requires previous knowledge should check the course requirements carefully and confirm that they have completed the necessary prerequisite before registering. If a student has not completed the prerequisite, they may need to choose a different course.',
          ],
          questions: [
            {
              prompt: 'What is likely to happen if a student wants to change their course schedule after December 8?',
              options: [
                'They will automatically be allowed to make the change.',
                'They will need to attend an in-person advising session.',
                'They will have to wait until the following semester.',
                'They will need permission from an academic advisor.',
              ],
              answer: 'D',
              evidence: [1],
            },
            {
              prompt: 'Which of the following is true about the advising sessions?',
              options: [
                'Students can attend without registering if they arrive early.',
                'They are available only to students who haven’t selected their courses.',
                'Students must register in advance, regardless of how they attend.',
                'They are held throughout the entire spring semester.',
              ],
              answer: 'C',
              evidence: [2],
            },
            {
              prompt: 'What should students do before registering for a course with a prerequisite?',
              options: [
                'Confirm that they have met the course’s previous requirements.',
                'Ask an academic advisor to select the course for them.',
                'Complete all of their spring semester courses first.',
                'Attend an advising session in person.',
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
          title: 'The Psychology of Nostalgia',
          body: [
            'Nostalgia is a complex emotional experience in which people remember and feel emotionally connected to meaningful aspects of their past. Although nostalgia was once viewed mainly as a negative or unhealthy reaction to homesickness, researchers now generally regard it as a common psychological experience that can serve several useful functions. People may experience nostalgia when they encounter an old photograph, hear a familiar song, or return to a place associated with important memories.',
            'One reason nostalgia can be powerful is that it often connects individual memories with other people. A person remembering a childhood birthday, for example, may focus less on the event itself than on the family members who were present. In this way, nostalgic memories can strengthen a person’s sense of social connection and belonging.',
            'Nostalgia may also help people cope with periods of change or uncertainty. Remembering meaningful experiences can provide a sense of continuity between the past and the present. However, nostalgia does not necessarily mean that people believe the past was objectively better. Instead, nostalgic memories are often selective, emphasizing emotionally meaningful experiences while leaving less pleasant details in the background.',
          ],
          questions: [
            {
              prompt: 'What is the main idea of the passage?',
              options: [
                'Nostalgia is mainly caused by unpleasant experiences in childhood.',
                'Nostalgia is an emotional connection to the past that can serve several psychological functions.',
                'People generally remember negative experiences more accurately than positive ones.',
                'Nostalgia prevents people from adapting to changes in their lives.',
              ],
              answer: 'B',
            },
            {
              prompt: 'The word “continuity” in the passage is closest in meaning to',
              options: ['competition', 'connection', 'uncertainty', 'separation'],
              answer: 'B',
              evidence: [2],
            },
            {
              prompt: 'Why does the author mention a childhood birthday?',
              options: [
                'To show how nostalgic memories can emphasize relationships with others',
                'To explain why childhood memories are usually more accurate',
                'To demonstrate that nostalgia is most common among children',
                'To compare family celebrations with other social events',
              ],
              answer: 'A',
              evidence: [1],
            },
            {
              prompt:
                'According to the passage, what may happen when people experience nostalgia during uncertain periods?',
              options: [
                'They may forget unpleasant experiences completely.',
                'They may become less interested in their relationships.',
                'They may feel that their present life is connected to their past.',
                'They may begin to believe that every past experience was better.',
              ],
              answer: 'C',
              evidence: [2],
            },
            {
              prompt:
                'There are four locations in the passage where the following sentence could be added. Where would the sentence best fit?',
              excerpt: [
                '**“Thus, nostalgia can influence how people understand their personal history without simply reproducing the past exactly as it occurred.”**',
                'Nostalgia may also help people cope with periods of change or uncertainty. [A] Remembering meaningful experiences can provide a sense of continuity between the past and the present. [B] However, nostalgia does not necessarily mean that people believe the past was objectively better. [C] Instead, nostalgic memories are often selective, emphasizing emotionally meaningful experiences while leaving less pleasant details in the background. [D]',
              ],
              options: ['Location A', 'Location B', 'Location C', 'Location D'],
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
            'Innovation in education refers to the introduction of new teaching methods, technologies, and learning strategies designed to improve outcomes. Interactive platf{{orms}}, digital reso{{urces}}, and collaborative too{{ls}} can ma{{ke}} learning mo{{re}} engaging and acces{{sible}} for dive{{rse}} groups o{{f}} students. How{{ever}}, innovation mu{{st}} be implemented thoughtfully to ensure it genuinely enhances understanding rather than creating distraction. Effective educational innovation encourages critical thinking, adaptability, and lifelong learning. By embracing well-planned change, educational systems prepare students to navigate complex and evolving global environments.',
        },
        {
          type: 'passage',
          kind: 'poster',
          heading: 'Read a poster',
          body: [
            'Join us this Saturday for the annual Neighborhood Cleanup! Volunteers will work together to improve the local park by picking up litter, planting flowers, and repainting benches. The cleanup will begin at 9:00 a.m. and is expected to last about three hours. All necessary materials, including gloves, trash bags, paint, and basic gardening tools, will be provided. Families, students, and residents of all ages are welcome to participate. After the cleanup, volunteers can enjoy a picnic with snacks and drinks provided by several local businesses.',
          ],
          questions: [
            {
              prompt: 'What is the main purpose of the event?',
              options: [
                'To raise money for local businesses',
                'To clean and improve the neighborhood park',
                'To promote new sports activities',
                'To provide gardening lessons to residents',
              ],
              answer: 'B',
            },
            {
              prompt: 'What can be inferred about the event?',
              options: [
                'Participants need to bring their own gardening tools.',
                'Only experienced volunteers are allowed to participate.',
                'People can contribute to the community while spending time together.',
                'The cleanup will continue throughout the entire weekend.',
              ],
              answer: 'C',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'messages',
          heading: 'Read a text from a roommate',
          messages: [
            {
              from: 'Roommate',
              text: 'Hey, just a heads-up that the plumber is scheduled to come tomorrow sometime between 9 and 11 a.m. to repair the bathroom sink. The landlord mentioned that the work could take up to two hours, and we probably won’t be able to use the sink while the plumber is working. So if you’re planning to get ready before leaving for work or class, you might want to do that earlier than usual. I’ll be home in the morning to give the plumber access to the apartment, so you don’t need to wait around for him.',
            },
          ],
          questions: [
            {
              prompt: 'What can be inferred about the roommate’s schedule tomorrow morning?',
              options: [
                'They will probably leave before the plumber arrives.',
                'They will probably use the bathroom sink before 9 a.m.',
                'They need to ask the landlord for permission to stay home.',
                'They intend to stay home while the work is being done.',
              ],
              answer: 'D',
            },
            {
              prompt: 'Why does the roommate suggest getting ready earlier than usual?',
              options: [
                'The plumber may arrive before the scheduled time.',
                'The roommate needs to prepare the apartment for repairs.',
                'The landlord has asked them to leave the apartment.',
                'The bathroom sink may be unavailable for several hours.',
              ],
              answer: 'D',
            },
            {
              prompt: 'What does the roommate imply by saying, “you don’t need to wait around for him”?',
              options: [
                'The plumber may not come at all.',
                'The landlord will let the plumber into the apartment.',
                'The roommate will handle the plumber’s arrival.',
                'The plumber will contact the roommates before arriving.',
              ],
              answer: 'C',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'The Endowment Effect',
          body: [
            'The endowment effect describes the tendency for people to place greater value on something once they consider it their own. In other words, ownership can change how valuable an object seems. A person who owns a particular mug, for example, may demand more money to give it up than they would have been willing to pay for the same mug before owning it.',
            'One explanation for this effect is that people may connect objects with their identity or personal experiences. An ordinary object can become meaningful after it has been part of someone’s life for a long time. However, the effect can also occur with objects that have little emotional significance. Simply feeling that something belongs to us may be enough to influence our judgment of its value.',
            'The endowment effect can have practical consequences. People may keep possessions they rarely use because giving them up feels like a greater loss than acquiring them would have felt like a benefit. It may also influence negotiations, as buyers and sellers can assign different values to the same object based partly on whether they currently own it. The phenomenon illustrates that people’s evaluations are not always determined solely by an object’s practical usefulness or market price. Psychological feelings about ownership can also affect economic decisions.',
          ],
          questions: [
            {
              prompt: 'The word “consequences” in the passage is closest in meaning to',
              options: ['results', 'explanations', 'limitations', 'alternatives'],
              answer: 'A',
              evidence: [2],
            },
            {
              prompt: 'Which sentence best expresses the essential information in the following sentence?',
              excerpt: ['**“Simply feeling that something belongs to us may be enough to influence our judgment of its value.”**'],
              options: [
                'People value objects only when they have emotional attachments to them.',
                'Ownership has little influence on people’s economic decisions.',
                'The feeling of ownership can affect how valuable people think something is.',
                'People generally understand the market value of objects they own.',
              ],
              answer: 'C',
              evidence: [1],
            },
            {
              prompt: 'According to the passage, what may happen to an object after a person owns it?',
              options: [
                'Its market price may automatically increase.',
                'The person may consider it more valuable than before.',
                'The person may become less emotionally attached to it.',
                'Its practical usefulness may increase.',
              ],
              answer: 'B',
              evidence: [0],
            },
            {
              prompt: 'What can be inferred about negotiations between buyers and sellers?',
              options: [
                'Buyers usually refuse to purchase objects that have been previously owned.',
                'They are usually unsuccessful when the object has emotional significance.',
                'Sellers generally value objects less than buyers do.',
                'They may disagree about an object’s value partly because one person owns it and the other does not.',
              ],
              answer: 'D',
              evidence: [2],
            },
            {
              prompt: 'What is the relationship between paragraphs 1 and 2?',
              options: [
                'Paragraph 2 provides possible explanations for the phenomenon introduced in paragraph 1.',
                'Paragraph 2 presents evidence that contradicts the phenomenon described in paragraph 1.',
                'Paragraph 2 introduces a different phenomenon that affects economic decisions.',
                'Paragraph 2 describes the historical development of the phenomenon in paragraph 1.',
              ],
              answer: 'A',
              evidence: [0, 1],
            },
          ],
        },
      ],
    },
  ],
}
