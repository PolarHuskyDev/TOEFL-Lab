/**
 * Reading Practice 4 — transcribed from a YouTube reading test.
 * See ./index.js for the data format.
 * Note: the video's answer key says "cces" for Module 2 blank 5 ("proce____"); the correct letters are "sses".
 */
import glossary from './practice-4.glossary.js'

export default {
  id: 'practice-4',
  glossary,
  title: 'Reading Practice 4',
  modules: [
    {
      items: [
        {
          type: 'complete-words',
          text:
            'The Great Wall of China is one of the most iconic structures in the world. Built ov{{er}} centuries, it orig{{inally}} served a{{s}} a def{{ence}} system ag{{ainst}} invasions fr{{om}} northern tri{{bes}}. Stretching thou{{sands}} of kil{{ometers}}, it demon{{strates}} remarkable engineering and human perseverance. Although no longer used for military purposes, it remains a symbol of Chinese history and culture. Today, it attracts millions of visitors each year, highlighting the importance of preserving historical monuments.',
        },
        {
          type: 'passage',
          kind: 'email',
          heading: 'Read an email',
          fields: [
            { label: 'From', value: 'StudentServices@modernuni.edu' },
            { label: 'Subject', value: 'Orientation Reminder' },
          ],
          body: [
            'Dear Students,',
            'We look forward to welcoming you to campus! Please note that orientation will begin at 9:30 a.m. in the Main Hall this Friday. You’ll receive your student ID, meet your academic advisor, and attend a brief tour of the campus. Light refreshments will be provided. Be sure to bring a valid photo ID.',
            'Sincerely,',
            'Student Services',
          ],
          questions: [
            {
              prompt: 'What is the purpose of this email?',
              options: [
                'To confirm the start of classes',
                'To announce changes in the orientation schedule',
                'To request missing student information',
                'To invite students to attend an introductory event',
              ],
              answer: 'D',
            },
            {
              prompt: 'What should students bring to the orientation?',
              options: ['Student ID cards', 'Academic transcripts', 'A photo identification', 'Admission letters'],
              answer: 'C',
              evidence: [1],
            },
          ],
        },
        {
          type: 'passage',
          kind: 'ad',
          heading: 'Read an advertisement',
          title: 'SkyReach Language App',
          body: [
            'Want to learn a new language without feeling overwhelmed? SkyReach helps you practice in short, fun lessons designed by professional teachers. Track your progress, earn badges, and review tricky vocabulary anytime.',
            'Start your free 7-day trial today and experience how quickly you can improve!',
          ],
          questions: [
            {
              prompt: 'What is being promoted in this advertisement?',
              options: [
                'A study-abroad program',
                'A digital learning platform',
                'A live online course with teachers',
                'A vocabulary book',
              ],
              answer: 'B',
            },
            {
              prompt: 'Why might users find SkyReach appealing?',
              options: [
                'It offers a 7-day free trial',
                'It provides access to professional teachers',
                'It allows flexible, short practice sessions',
                'It guarantees fluency within a week',
              ],
              answer: 'C',
              evidence: [0],
            },
            {
              prompt: 'What feature of SkyReach is emphasized as a way to support ongoing learning?',
              options: [
                'Tracking progress and earning rewards',
                'Personalized one-on-one lessons',
                'Intensive daily homework assignments',
                'Group discussion forums',
              ],
              answer: 'A',
              evidence: [0],
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'Trophic Cascades and the Role of Keystone Species',
          body: [
            'The concept of a keystone species, one that exerts a disproportionate influence on its ecosystem relative to its abundance, is central to understanding ecological stability. The removal of such a species can trigger a trophic cascade — a series of indirect effects that ripple through the food web, drastically altering ecosystem structure and function.',
            'The classic example is the gray wolf in Yellowstone National Park. Following their extirpation in the 1920s, elk populations surged, leading to overgrazing of willow and aspen saplings. This denudation negatively impacted beaver populations, which rely on these trees for food and dam-building. The loss of beaver dams reduced aquatic habitats, affecting fish, amphibians, and riverbank structure.',
            'Upon the wolves’ reintroduction in 1995, a remarkable reversal began. The presence of wolves not only directly reduced elk numbers but also changed elk behavior, a phenomenon known as the "ecology of fear." Elk avoided vulnerable valleys and gorges, allowing riparian vegetation to recover. This, in turn, supported the return of beavers and the biodiversity associated with their wetlands.',
            'This case illustrates that apex predators are not merely passengers in an ecosystem but are often fundamental architects, maintaining balance through both predation and the intimidation they inspire.',
          ],
          questions: [
            {
              prompt: 'Which of the following best expresses the main idea of the passage?',
              options: [
                'Elk are the most important species in the Yellowstone ecosystem.',
                'The reintroduction of wolves was a controversial policy.',
                'Beaver dams are the primary factor in maintaining riverbank health.',
                'Keystone species can shape entire ecosystems through direct and indirect effects.',
              ],
              answer: 'D',
            },
            {
              prompt: 'The word "denudation" in the passage is closest in meaning to',
              options: ['stripping.', 'planting.', 'fertilization.', 'cultivation.'],
              answer: 'A',
              evidence: [1],
            },
            {
              prompt: 'According to the passage, how did the reintroduction of wolves affect elk behavior?',
              options: [
                'It caused elk to congregate in larger herds in open valleys.',
                'It made elk less fearful of other predators.',
                'It led elk to avoid certain areas, allowing plants to regrow.',
                'It had no significant impact on elk behavior.',
              ],
              answer: 'C',
              evidence: [2],
            },
            {
              prompt: 'The author refers to the "ecology of fear" in order to',
              options: [
                'describe a negative consequence of wolf reintroduction.',
                'highlight a psychological problem in elk populations.',
                'argue that fear is the most important factor in ecosystem management.',
                'explain a mechanism by which wolves indirectly affect vegetation.',
              ],
              answer: 'D',
              evidence: [2],
            },
            {
              prompt: 'Based on the passage, what can be inferred about the role of beavers in this trophic cascade?',
              options: [
                'They were the primary cause of the overgrazing problem.',
                'Their population decline was a direct result of wolf predation.',
                'Their return was a secondary effect of the wolves’ influence on elk and vegetation.',
                'They are considered the keystone species in Yellowstone.',
              ],
              answer: 'C',
              evidence: [1, 2],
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
            'Water is a vital resource for all living organisms. It suppo{{rts}} plant gro{{wth}}, regulates clim{{ate}}, and ena{{bles}} biological proce{{sses}} in ani{{mals}} and hu{{mans}}. Despite i{{ts}} abundance, on{{ly}} a small perce{{ntage}} of Earth’s water is fresh and available for consumption. Increasing population and industrial pollution are putting this resource under pressure. Governments and scientists promote water conservation, improved infrastructure, and sustainable agriculture to ensure future generations have access to clean water.',
        },
        {
          type: 'passage',
          kind: 'review',
          heading: 'Read an online review',
          body: [
            'I stayed at the Mountain Peak Hotel last weekend. The location is perfect — just a short walk from the hiking trails. The staff were friendly, but the Wi-Fi connection was unreliable, and breakfast choices were limited. Overall, it’s a comfortable place if you value peace and scenery more than modern facilities.',
          ],
          questions: [
            {
              prompt: 'What aspect of the hotel does the reviewer praise most?',
              options: ['The food options', 'The staff', 'The setting', 'The modern facilities'],
              answer: 'C',
            },
            {
              prompt: 'What can be inferred about the hotel?',
              options: [
                'It’s more suitable for people who enjoy nature',
                'It’s mainly used for business trips',
                'It offers luxury-level comfort',
                'It’s under renovation',
              ],
              answer: 'A',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'announcement',
          heading: 'Read a web announcement',
          title: 'Volunteer with EcoSteps!',
          body: [
            'EcoSteps is looking for enthusiastic volunteers for its annual river cleanup event. Participants will meet at the Riverside Park entrance at 8 a.m. on April 22. Gloves and trash bags will be provided, but please bring your own reusable water bottle. Help us protect wildlife habitats and make a tangible difference in your community!',
          ],
          questions: [
            {
              prompt: 'What is the primary aim of the EcoSteps event?',
              options: [
                'To educate participants about waste management',
                'To fundraise for EcoSteps',
                'To clean the river area',
                'To provide reusable bottles to participants',
              ],
              answer: 'C',
            },
            {
              prompt: 'What item are volunteers advised to bring?',
              options: ['Gloves', 'A water bottle', 'Trash bags', 'Cleaning products'],
              answer: 'B',
            },
            {
              prompt: 'What additional benefit of volunteering is mentioned in the text?',
              options: [
                'Building a supportive community',
                'Gaining practical skills in environmental science',
                'Meeting professional environmentalists',
                'Making a visible difference in the community',
              ],
              answer: 'D',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'The Philosophical Underpinnings of Utilitarianism',
          body: [
            'Utilitarianism is an ethical theory that posits that the right action is the one that creates the most happiness and the least suffering for the greatest number of people. Philosophers like Jeremy Bentham and John Stuart Mill developed it to give a clear way to make moral decisions: compare the benefits and harms of different actions and choose the one that produces the best overall result.',
            'Bentham suggested measuring happiness with a “hedonic calculus,” looking at how much pleasure an action brings and how long it lasts. Mill added that some pleasures, like intellectual ones, are better than simple physical pleasures. He argued that it is better to be a dissatisfied human than a satisfied pig. This idea responded to criticism that utilitarianism could justify wrong actions if they created more overall happiness.',
            'Despite being appealing and logical, utilitarianism faces significant challenges. It can be demanding to calculate the effects of every action. It also struggles with justice and rights, as it seems to allow sacrificing an innocent individual if it benefits the majority. These criticisms highlight that focusing only on outcomes can conflict with following moral rules.',
          ],
          questions: [
            {
              prompt: 'What is the main purpose of the text?',
              options: [
                'To argue that happiness is the only moral value.',
                'To prove that Jeremy Bentham’s ideas were superior to John Stuart Mill’s.',
                'To explain that utilitarianism is always wrong.',
                'To trace the development and outline key criticisms of a philosophical theory.',
              ],
              answer: 'D',
            },
            {
              prompt: 'The word “criticisms” in paragraph 3 is closest in meaning to:',
              options: ['praise', 'complaints', 'instructions', 'rules'],
              answer: 'B',
              evidence: [2],
            },
            {
              prompt:
                'According to the passage, what was the key difference between Bentham’s and Mill’s versions of utilitarianism?',
              options: [
                'Bentham focused on the quantity of pleasure, while Mill emphasized the quality of pleasures.',
                'Mill rejected the idea of increasing happiness.',
                'Mill focused only on physical pleasures.',
                'Bentham believed only humans deserved moral consideration, while Mill included animals.',
              ],
              answer: 'A',
              evidence: [1],
            },
            {
              prompt: 'Why does the author mention the "sacrificing of an innocent individual"?',
              options: [
                'To provide an example of a utilitarian successful decision.',
                'To illustrate a potential problem with utilitarianism.',
                'To demonstrate how utilitarianism protects individual rights.',
                'To show that this scenario never happens in real life.',
              ],
              answer: 'B',
              evidence: [2],
            },
            {
              prompt: 'What can be inferred about utilitarianism from the text?',
              options: [
                'It is the easiest ethical theory to apply in daily life.',
                'It was developed without any consideration for human happiness.',
                'It may conflict with fairness or moral rules.',
                'It is too concerned with individual rights and freedoms.',
              ],
              answer: 'C',
              evidence: [2],
            },
          ],
        },
      ],
    },
  ],
}
