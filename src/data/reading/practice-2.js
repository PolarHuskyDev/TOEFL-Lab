/**
 * Reading Practice 2 — transcribed from a YouTube reading test.
 * See ./index.js for the data format.
 */
import glossary from './practice-2.glossary.js'

export default {
  id: 'practice-2',
  glossary,
  title: 'Reading Practice 2',
  modules: [
    {
      items: [
        {
          type: 'complete-words',
          text:
            'Solar energy is a renewable resource that harnesses power from the sun using photovoltaic cells. These ce{{lls}} convert sunli{{ght}} directly in{{to}} electricity with{{out}} producing har{{mful}} emissions. Alt{{hough}} solar pan{{els}} can b{{e}} expensive to ins{{tall}}, they signifi{{cantly}} reduce energy costs over time. In addition to powering homes and businesses, solar technology can provide electricity in remote areas where traditional grids are unavailable. Continued technological improvements are making solar energy more efficient, accessible, and essential for a sustainable future.',
        },
        {
          type: 'passage',
          kind: 'poster',
          heading: 'Read a poster',
          title: 'Community Lecture Series',
          fields: [
            { label: 'Topic', value: 'The Future of Urban Transportation' },
            { label: 'Date', value: 'Wednesday, October 12' },
            { label: 'Time', value: '6:30 pm' },
            { label: 'Location', value: 'City Hall Auditorium' },
            { label: 'Admission', value: 'Free' },
          ],
          body: [
            'Join urban planner Dr. Mei Chen for a discussion on how electric vehicles, bike lanes, and improved public transit systems are shaping the future of city living. Open to the public — no registration required.',
          ],
          questions: [
            {
              prompt: 'What is the main purpose of this event?',
              options: [
                'To promote new public transportation systems',
                'To gather feedback on new government policies',
                'To present a proposal for new city infrastructure',
                'To discuss recent trends in city transportation',
              ],
              answer: 'D',
            },
            {
              prompt: 'Who can attend the event?',
              options: [
                'Only transportation professionals',
                'Public speakers only',
                'Anyone interested in the topic',
                'Registered participants only',
              ],
              answer: 'C',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'email',
          heading: 'Read an email',
          fields: [
            { label: 'From', value: 'careercenter@univmail.edu' },
            { label: 'Subject', value: 'Internship Information Session' },
          ],
          body: [
            'Dear Students,',
            'Are you interested in gaining hands-on experience this summer? Join our internship information session this Friday at 2 p.m. in Room 204, where representatives from local companies will explain available positions and the application process. Attendance is free, but please register in advance using the link below.',
          ],
          questions: [
            {
              prompt: 'What is the main purpose of this email?',
              options: [
                'To inform students about an opportunity to learn more about internships',
                'To encourage students to apply directly for summer internship positions',
                'To collect student registration data for local company programs',
                'To provide updates on changes to the summer internship schedule',
              ],
              answer: 'A',
            },
            {
              prompt: 'What are students asked to do before attending the session?',
              options: [
                'Submit an internship application in advance',
                'Confirm attendance by paying a small deposit',
                'Bring a printed copy of their résumé',
                'Complete the online registration form',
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
          title: 'Biomimicry in Material Science',
          body: [
            'Biomimicry, the practice of emulating nature’s models to solve human problems, has led to groundbreaking advances in material science.',
            'The lotus leaf, for example, with its self-cleaning properties, has inspired superhydrophobic coatings. Its microscopic, wax-covered structures cause water to bead up and roll off, carrying dirt particles away.',
            'Similarly, the incredibly strong yet lightweight structure of spider silk, a protein fiber, has spurred research into synthetic polymers for use in bulletproof vests and medical sutures.',
            'Perhaps one of the most celebrated examples is the gecko’s foot. Geckos can scale vertical surfaces due to millions of microscopic hairs (setae) on their toes that exploit van der Waals forces — weak intermolecular attractions — providing strong adhesive power without liquid glue or suction. This principle has been adapted to create powerful yet reusable adhesive tapes.',
            'These innovations demonstrate that nature, refined by billions of years of evolution, offers a vast repository of sustainable and efficient design solutions.',
          ],
          questions: [
            {
              prompt: 'What is the main point the author makes about biomimicry?',
              options: [
                'It is a recent fad that has yielded few practical results.',
                'It provides a source of efficient and sustainable designs from nature.',
                'Its primary application is in the development of new adhesives.',
                'It is most useful for understanding biological processes rather than creating materials.',
              ],
              answer: 'B',
            },
            {
              prompt: 'The word "exploit" in the passage is closest in meaning to',
              options: ['waste.', 'generate.', 'utilize.', 'misunderstand.'],
              answer: 'C',
              evidence: [3],
            },
            {
              prompt: 'According to the passage, what do the lotus leaf and gecko’s foot have in common?',
              options: [
                'Both rely on chemical secretions for their properties.',
                'Both have inspired practical human applications through their physical structures.',
                'Both are being used directly in commercial products.',
                'Their properties are primarily due to their chemical composition.',
              ],
              answer: 'B',
              evidence: [1, 3],
            },
            {
              prompt: 'The author mentions "billions of years of evolution" primarily to',
              options: [
                'suggest that biomimicry is a slow process.',
                'highlight the proven efficacy of natural designs.',
                'argue that human science is inferior to natural selection.',
                'explain the complexity of van der Waals forces.',
              ],
              answer: 'B',
              evidence: [4],
            },
            {
              prompt: 'Which of the following is NOT mentioned as an application of biomimicry?',
              options: ['Self-cleaning surfaces', 'Medical sutures', 'Energy generation', 'Reusable adhesives'],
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
            'Volcanoes are geological structures that form when molten rock, or magma, rises from beneath the Earth’s crust. Eruptions c{{an}} be b{{oth}} destructive and bene{{ficial}}. While th{{ey}} may dest{{roy}} nearby settle{{ments}} and alt{{er}} landscapes, they al{{so}} enrich the so{{il}} with mine{{rals}} and create new landforms. Scientists monitor volcanic activity to predict eruptions and reduce the risk to human life. Understanding volcanic behavior contributes to both safety and knowledge about the dynamic processes of our planet.',
        },
        {
          type: 'passage',
          kind: 'ad',
          heading: 'Read an ad',
          title: 'Weekend Getaway Deal — Mountain Lodge Resort',
          body: [
            'Escape city life and enjoy a peaceful weekend surrounded by nature!',
            'Book a two-night stay between Friday and Sunday and get 30% off spa treatments. Activities include guided hikes, yoga by the lake, and evening bonfires. Offer valid through November 30.',
          ],
          questions: [
            {
              prompt: 'What is being advertised?',
              options: [
                'A seasonal wellness retreat featuring yoga and hiking',
                'A limited-time offer for weekend stays at a mountain resort',
                'A promotional campaign for outdoor fitness programs',
                'A special discount on luxury spa memberships',
              ],
              answer: 'B',
            },
            {
              prompt: 'Which benefit is offered to guests?',
              options: [
                'Complimentary guided activities',
                'Free room upgrades upon arrival',
                'Reduced prices on spa services during eligible stays',
                'Bonus nights for bookings over the weekend',
              ],
              answer: 'C',
              evidence: [1],
            },
          ],
        },
        {
          type: 'passage',
          kind: 'announcement',
          heading: 'Read an announcement',
          title: 'School District Update',
          body: [
            'Due to ongoing construction at Lincoln Elementary, classes will temporarily move to Jefferson Middle School starting next Monday. The schedule and bus routes will remain the same. Families will receive more details via email later this week.',
          ],
          questions: [
            {
              prompt: 'What is the main purpose of the announcement?',
              options: [
                'To inform parents about the completion of construction work',
                'To explain new transportation procedures for Lincoln students',
                'To announce improvements being made at Jefferson Middle School',
                'To notify families about a short-term relocation of classes',
              ],
              answer: 'D',
            },
            {
              prompt: 'What can be inferred from the notice?',
              options: [
                'Students will attend classes at a different site but follow their usual routine.',
                'The construction work at Lincoln Elementary is nearly finished.',
                'Parents must arrange private transportation for their children.',
                'Classes at Jefferson Middle School are being suspended for Lincoln students to use the building.',
              ],
              answer: 'A',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'The Dunning-Kruger Effect',
          body: [
            'The Dunning-Kruger effect is a cognitive bias wherein individuals with low ability at a task overestimate their ability. The postulated mechanism is a dual burden: these individuals not only perform poorly but also lack the metacognitive skill to accurately evaluate their performance, creating a cycle of ignorance and confidence.',
            'Conversely, highly competent individuals may underestimate their relative competence, assuming that tasks which are easy for them are equally easy for others.',
            'This creates a perverse cognitive landscape where the unskilled are buoyed by illusory superiority, while the expert is plagued by doubt. The effect has been demonstrated across domains from logical reasoning to emotional intelligence.',
            'Mitigating it is challenging, as the very skills needed for accurate self-assessment are the ones lacking. Education and training that focus on metacognition—"thinking about thinking"—can help calibrate self-perception, but the bias remains a robust feature of human psychology.',
          ],
          questions: [
            {
              prompt: 'The passage primarily discusses a cognitive bias that',
              options: [
                'affects only experts in their respective fields.',
                'causes everyone to overestimate their abilities.',
                'creates a mismatch between ability and self-assessment.',
                'is easily corrected through simple self-reflection.',
              ],
              answer: 'C',
            },
            {
              prompt: 'According to the passage, what is the "dual burden" experienced by low-ability individuals?',
              options: [
                'High intelligence and low confidence',
                'Poor performance and an inability to recognize it',
                'A desire to learn and a lack of opportunity',
                'Strong metacognitive skills and weak practical skills',
              ],
              answer: 'B',
              evidence: [0],
            },
            {
              prompt: 'The word "perverse" in the passage is closest in meaning to',
              options: ['straightforward.', 'irrational.', 'encouraging.', 'temporary.'],
              answer: 'B',
              evidence: [2],
            },
            {
              prompt:
                'Why does the author mention that "tasks which are easy for them are equally easy for others" when discussing experts?',
              options: [
                'To illustrate the experts’ logical reasoning skills.',
                'To explain why experts often fail simple tasks.',
                'To describe the experts’ tendency toward underestimation.',
                'To show that experts are generally overconfident.',
              ],
              answer: 'C',
              evidence: [1],
            },
            {
              prompt: 'What does the passage suggest about mitigating the Dunning-Kruger effect?',
              options: [
                'It is a simple process that requires minimal effort.',
                'It is impossible because the bias is a fundamental part of human nature.',
                'It can be addressed by focusing on metacognitive skills, though it is difficult.',
                'It is best achieved by avoiding education and training altogether.',
              ],
              answer: 'C',
              evidence: [3],
            },
          ],
        },
      ],
    },
  ],
}
