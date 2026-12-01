/**
 * Reading Practice 5 — transcribed from a YouTube reading test.
 * See ./index.js for the data format.
 */
import glossary from './practice-5.glossary.js'

export default {
  id: 'practice-5',
  glossary,
  title: 'Reading Practice 5',
  modules: [
    {
      items: [
        {
          type: 'complete-words',
          text:
            'Migration is a natural phenomenon observed throughout history in both humans and animals. People mo{{ve}} in sea{{rch}} of be{{tter}} opportunities, saf{{ety}}, or climate cond{{itions}}. Similarly, ani{{mals}} migrate seaso{{nally}} to fi{{nd}} food or bree{{ding}} grounds. Wh{{ile}} migration promotes cultural exchange and genetic diversity, it can also cause social and political challenges. Understanding migration patterns helps societies develop fair policies and encourages cooperation between nations to manage movement responsibly.',
        },
        {
          type: 'passage',
          kind: 'notice',
          heading: 'Read a notice',
          title: 'Important: Parking Policy Update',
          body: [
            'Starting next Monday, all employees must display a new parking permit on their vehicle dashboards. Old permits will no longer be valid. You can pick up your new permit from the Facilities Office before Friday. Vehicles without valid permits may be ticketed or towed.',
          ],
          questions: [
            {
              prompt: 'What is the purpose of this notice?',
              options: [
                'To announce the closure of the parking lot',
                'To inform employees of a new parking rule',
                'To advertise available parking spaces',
                'To remind employees to pay parking fees',
              ],
              answer: 'B',
            },
            {
              prompt: 'What will happen to vehicles without new permits?',
              options: [
                'They will lose access to the building',
                'They will be allowed to park temporarily',
                'They will be relocated automatically',
                'They will be fined or removed',
              ],
              answer: 'D',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'article',
          heading: 'Read a short article',
          body: [
            'Many people associate coral reefs with tropical beauty, but few realize their vital ecological role. Reefs provide food and shelter for about 25% of all marine species, despite covering less than 1% of the ocean floor. Unfortunately, climate change and pollution are causing widespread coral bleaching. Scientists are now experimenting with coral “gardening,” where healthy fragments are grown and transplanted to restore damaged reefs.',
          ],
          questions: [
            {
              prompt: 'What is the main purpose of this article?',
              options: [
                'To promote tourism in tropical regions',
                'To compare coral reefs and forests',
                'To explain how coral forms naturally',
                'To describe the importance and threats to coral reefs',
              ],
              answer: 'D',
            },
            {
              prompt: 'What does “coral gardening” involve?',
              options: [
                'Cleaning coral with special equipment',
                'Building artificial reefs from plastic',
                'Growing coral in controlled environments and replanting it',
                'Monitoring coral growth from satellites',
              ],
              answer: 'C',
            },
            {
              prompt: 'What can be inferred about the future of coral reefs?',
              options: [
                'They will recover naturally without human intervention.',
                'Restoration efforts may help reefs, but the main threats still need to be addressed.',
                'Coral reefs will disappear completely within a decade.',
                'Tourism is the main cause of coral reef destruction.',
              ],
              answer: 'B',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'The Complex Legacy of the Green Revolution',
          body: [
            'The Green Revolution, a period of technological transfer initiatives from the 1940s to the late 1970s, dramatically increased agricultural production worldwide, particularly in the developing world. It centered on the development of high-yielding varieties of cereal grains, expansion of irrigation infrastructure, and the widespread distribution of synthetic fertilizers and pesticides.',
            'Pioneers like Norman Borlaug are credited with saving over a billion people from starvation by introducing dwarf wheat varieties that allocated more energy to grain production. However, the revolution’s legacy is deeply nuanced. The intensification of agriculture came with significant environmental costs, including soil degradation, water table depletion, and pollution from agrochemicals.',
            'Furthermore, the technological package was often most accessible to wealthier landowners, exacerbating socioeconomic disparities and consolidating land ownership. The focus on monocultures also reduced agricultural biodiversity, increasing vulnerability to pests and diseases.',
            'Consequently, while the Green Revolution stands as a monumental achievement in confronting Malthusian predictions of famine, it also serves as a cautionary tale about the unintended consequences of technological fixes, highlighting the need for sustainable approaches that balance productivity with ecological health and social equity.',
          ],
          questions: [
            {
              prompt: 'What is the main point of the passage?',
              options: [
                'The Green Revolution was an unqualified success that permanently solved world hunger.',
                'The Green Revolution had significant benefits but also serious negative consequences.',
                'Norman Borlaug’s work was ultimately harmful to the environment.',
                'The technological innovations of the Green Revolution were only accessible to wealthy individuals.',
              ],
              answer: 'B',
            },
            {
              prompt: 'The word "nuanced" in the passage is closest in meaning to',
              options: ['straightforward.', 'positive.', 'subtle and complex.', 'negligible and forgotten.'],
              answer: 'C',
              evidence: [1],
            },
            {
              prompt: 'According to the passage, one of the environmental costs of the Green Revolution was',
              options: [
                'an increase in agricultural biodiversity.',
                'the consolidation of land ownership among the poor.',
                'the exhaustion of water resources.',
                'a decrease in the use of synthetic chemicals.',
              ],
              answer: 'C',
              evidence: [1],
            },
            {
              prompt: 'The author mentions "socioeconomic disparities" in order to',
              options: [
                'highlight a social problem that was worsened by the Green Revolution’s implementation.',
                'argue that the Green Revolution successfully reduced poverty.',
                'suggest that environmental costs were more important than social ones.',
                'show that the revolution benefited only the poorest farmers.',
              ],
              answer: 'A',
              evidence: [2],
            },
            {
              prompt: 'Why does the author refer to the Green Revolution as a "cautionary tale"?',
              options: [
                'It demonstrates that increasing food production is impossible.',
                'It shows that technological solutions can create new problems even as they solve old ones.',
                'It proves that Malthusian predictions were correct.',
                'It suggests that sustainable agriculture is not a worthwhile goal.',
              ],
              answer: 'B',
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
            'Electric vehicles are becoming more popular as technology advances and environmental awareness grows. Unlike trad{{itional}} cars, th{{ey}} run o{{n}} electricity ra{{ther}} than gasol{{ine}}, reducing green{{house}} gas emi{{ssions}}. Although t{{he}} initial co{{st}} can be hig{{her}}, maintenance expenses are lower because electric engines have fewer moving parts. Governments around the world offer incentives to encourage their use. As charging infrastructure expands, electric vehicles are expected to play a major role in reducing pollution.',
        },
        {
          type: 'passage',
          kind: 'post',
          heading: 'Read an online post',
          title: 'GreenWays Travel Blog',
          body: [
            'Planning your next eco-friendly adventure? Choose destinations that prioritize sustainability, even if they require more research to find. Many accommodations now reduce their carbon footprint through renewable energy and by offering meals prepared with ingredients from nearby farms. When exploring natural areas, remain on established routes to avoid disturbing sensitive habitats. Ultimately, mindful travel not only lessens environmental impact but also deepens your connection to the places you visit.',
          ],
          questions: [
            {
              prompt: 'What is the main purpose of the post?',
              options: [
                'To encourage readers to adopt sustainable travel practices',
                'To persuade travelers to avoid popular destinations',
                'To promote energy-efficient hotels exclusively',
                'To highlight the dangers of exploring unfamiliar landscapes',
              ],
              answer: 'A',
            },
            {
              prompt: 'According to the post, what is one recommended practice for responsible travel?',
              options: [
                'Choosing routes freely to discover untouched nature',
                'Avoiding locally sourced food to reduce spending',
                'Staying on official paths when exploring natural areas',
                'Relying on private vehicles for greater convenience',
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
            { label: 'From', value: 'admissions@lakeviewcollege.edu' },
            { label: 'Subject', value: 'Your Interview Schedule' },
          ],
          body: [
            'Dear Applicant,',
            'Thank you for your interest in Lakeview College. Your admissions interview has been scheduled for Thursday, June 14, at 10:00 a.m. in Room 212 of the Main Building. Please arrive 15 minutes early and bring a copy of your ID and your application confirmation email.',
            'If you need to make any changes to the appointment, please respond to this message no later than Tuesday.',
            'Best regards,',
            'Admissions Office',
          ],
          questions: [
            {
              prompt: 'What is the main purpose of this email?',
              options: [
                'To remind the applicant about documents needed after enrollment',
                'To confirm details of an upcoming interview',
                'To provide instructions for submitting a new application',
                'To inform the applicant that their interview has been cancelled',
              ],
              answer: 'B',
            },
            {
              prompt: 'What should the applicant do if they cannot attend the interview?',
              options: [
                'Fill out a rescheduling form on the college website',
                'Call the main office on Thursday',
                'Reply to the email before Tuesday',
                'Arrive earlier than the scheduled time',
              ],
              answer: 'C',
              evidence: [2],
            },
            {
              prompt: 'Which of the following is explicitly required on the day of the interview?',
              options: [
                'A printed copy of the applicant’s academic transcripts',
                'A valid ID and the application confirmation email',
                'A letter of recommendation',
                'Proof of payment for the application fee',
              ],
              answer: 'B',
              evidence: [1],
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'Neuroplasticity: Rewiring the Adult Brain',
          body: [
            'For much of the 20th century, a central dogma of neuroscience held that the adult brain was largely static and immutable, incapable of generating new neurons or fundamentally changing its structure after childhood. This doctrine has been completely overturned by the discovery of neuroplasticity — the brain’s lifelong capacity to reorganize itself by forming new neural connections.',
            'This plasticity manifests in several ways. Synaptic plasticity allows the strength of connections between neurons to change with experience, a process underlying learning and memory. Cortical remapping can occur on a larger scale; for instance, if a limb is amputated, the brain region that processed sensory input from that limb may be recruited for other functions. Even neurogenesis, the birth of new neurons, occurs in certain adult brain regions.',
            'This dynamic nature is driven by experience and learning; complex activities like playing a musical instrument or learning a language can physically alter brain structure. The implications are profound, offering hope for recovery from stroke and brain injury through rehabilitative training that encourages the brain to rewire itself. It also suggests that cognitive decline in aging is not an inevitable, linear process but can be mitigated through continued mental engagement.',
          ],
          questions: [
            {
              prompt: 'The passage primarily aims to',
              options: [
                'describe the outdated belief that the brain is unchangeable.',
                'explain the concept of neuroplasticity and its significant implications.',
                'argue that brain injury recovery is impossible.',
                'detail the specific biochemical process of neurogenesis.',
              ],
              answer: 'B',
            },
            {
              prompt: 'The word "immutable" in the passage is closest in meaning to',
              options: ['changeable.', 'intelligent.', 'unchangeable.', 'complex.'],
              answer: 'C',
              evidence: [0],
            },
            {
              prompt: 'According to the passage, what is "cortical remapping"?',
              options: [
                'The process of learning a new fact.',
                'The death of neurons due to aging.',
                'The large-scale reassignment of a brain area to a new function.',
                'The creation of new neurons in the hippocampus.',
              ],
              answer: 'C',
              evidence: [1],
            },
            {
              prompt: 'The author mentions "playing a musical instrument" to provide an example of an activity that',
              options: [
                'can lead to physical changes in the brain’s structure.',
                'is only effective for brain development in children.',
                'has no impact on synaptic plasticity.',
                'is the best way to recover from a stroke.',
              ],
              answer: 'A',
              evidence: [2],
            },
            {
              prompt: 'What is a key implication of neuroplasticity mentioned in the passage?',
              options: [
                'The brain’s structure is fixed by the age of 18.',
                'Cognitive decline in old age is an inevitable, linear process.',
                'Rehabilitation can help the brain recover lost functions after injury.',
                'Learning is solely a chemical process with no physical correlates.',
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
