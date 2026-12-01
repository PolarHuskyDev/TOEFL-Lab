/**
 * Reading Practice 6 — transcribed from a YouTube reading test.
 * See ./index.js for the data format.
 */
import glossary from './practice-6.glossary.js'

export default {
  id: 'practice-6',
  glossary,
  title: 'Reading Practice 6',
  modules: [
    {
      items: [
        {
          type: 'complete-words',
          text:
            'Bioluminescence is the natural production of light by living organisms, found in species ranging from deep-sea fish to certain fungi. This li{{ght}} is cre{{ated}} through chemi{{cal}} reactions th{{at}} involve ox{{ygen}} and a molec{{ule}} called luciferin. Organ{{isms}} use biolumine{{scence}} for vari{{ous}} purposes, s{{uch}} as communication, camouflage, and attracting prey. In recent years, scientists have studied these organisms to develop new technologies, including medical imaging techniques. However, many bioluminescent species live in fragile ecosystems threatened by pollution and climate change, making conservation efforts essential.',
        },
        {
          type: 'passage',
          kind: 'email',
          heading: 'Read an email',
          fields: [
            { label: 'From', value: 'techsupport@smartprint.com' },
            { label: 'Subject', value: 'Scheduled Maintenance Requirement' },
          ],
          body: [
            'Dear Customer,',
            'According to our records, your SmartPrint 2500 printer is approaching its annual maintenance deadline. Routine servicing is essential to maintain optimal performance, reduce the likelihood of technical issues, and ensure consistent print quality.',
            'To remain compliant with warranty conditions, please arrange maintenance through the SmartPrint app or by contacting our support line at 555-2345. Failure to complete the recommended service within the specified period may affect your warranty coverage.',
            'Sincerely,',
            'SmartPrint Support Team',
          ],
          questions: [
            {
              prompt: 'What is the primary purpose of this email?',
              options: [
                'To warn customers that their printer is no longer functional',
                'To encourage customers to upgrade to a newer printer model',
                'To inform customers of a required maintenance procedure',
                'To announce changes to customer support services',
              ],
              answer: 'C',
            },
            {
              prompt: 'What is implied if the customer does not follow the instructions in the email?',
              options: [
                'The printer will immediately stop working',
                'Technical support will no longer be available',
                'The customer may lose warranty protection',
                'The company will charge an additional maintenance fee',
              ],
              answer: 'C',
              evidence: [2],
            },
          ],
        },
        {
          type: 'passage',
          kind: 'article',
          heading: 'Read a short article',
          body: [
            'Online education platforms have significantly reshaped modern learning by offering flexible schedules and a wide variety of courses accessible from almost anywhere. This model allows learners to progress at their own pace and balance education with other responsibilities. However, the absence of fixed class times and direct supervision means that students must take greater responsibility for managing their learning. Research and experience suggest that individuals who establish clear goals and consistent study routines are more likely to succeed than those who rely solely on motivation.',
          ],
          questions: [
            {
              prompt: 'What benefit of online education does the passage emphasize most strongly?',
              options: [
                'Constant guidance from instructors',
                'Greater flexibility and accessibility',
                'Reduced academic workload',
                'Having a balanced life',
              ],
              answer: 'B',
            },
            {
              prompt: 'According to the passage, why do some students perform better in online courses than others?',
              options: [
                'They are more motivated',
                'They have stronger technical skills',
                'They apply effective self-management strategies',
                'They spend more time watching lectures',
              ],
              answer: 'C',
            },
            {
              prompt: 'What can be inferred about students who struggle with online learning environments?',
              options: [
                'They lack interest in education altogether',
                'They may depend too heavily on external structure',
                'They prefer learning in isolation',
                'They are unwilling to set academic goals',
              ],
              answer: 'B',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'The Psychological Phenomenon of Flow',
          body: [
            'The concept of "flow," a term coined by psychologist Mihaly Csikszentmihalyi, describes a state of intense, focused concentration on a present activity to the point of becoming fully absorbed and losing a sense of time and self. This optimal experience is characterized by a perfect balance between the perceived challenges of a task and one’s perceived skills; the activity must be sufficiently difficult to avoid boredom but not so difficult as to cause anxiety.',
            'In this state, action and awareness merge, self-consciousness disappears, and the individual exercises a sense of personal control over the situation. Common examples include artists lost in their work, athletes in "the zone," or programmers deeply engaged in solving a complex problem.',
            'Flow is not merely a pleasurable state; it is linked to enhanced performance, creativity, and long-term personal growth. Achieving flow consistently is considered a cornerstone of a fulfilling life. However, it requires clear goals, immediate feedback, and an environment with few distractions. In an age of constant digital interruption, the ability to cultivate deep work and enter a flow state is becoming both more challenging and more valuable, representing a key differentiator in high-level cognitive and creative achievements.',
          ],
          questions: [
            {
              prompt: 'Which of the following best states the main idea of the passage?',
              options: [
                'Flow is a rare state that only a few people can ever experience',
                'Mihaly Csikszentmihalyi discovered that flow is identical to relaxation',
                'The primary requirement for flow is a task that is extremely easy',
                'Flow is a state of deep absorption that enhances performance and fulfillment',
              ],
              answer: 'D',
            },
            {
              prompt: 'The word "optimal" in the passage is closest in meaning to',
              options: ['optional', 'first', 'best', 'easiest'],
              answer: 'C',
              evidence: [0],
            },
            {
              prompt: 'According to the passage, what is necessary for a flow state to occur?',
              options: [
                'A perfect match between the challenge of a task and one’s skill level',
                'A task that is far beyond one’s current abilities',
                'A high degree of self-consciousness and awareness of time',
                'A distracting environment to provide stimulation',
              ],
              answer: 'A',
              evidence: [0],
            },
            {
              prompt: 'The author mentions "an age of constant digital interruption" primarily to',
              options: [
                'suggest that flow states are now impossible to achieve',
                'highlight a modern obstacle to achieving deep concentration',
                'argue that digital tools are the best way to achieve flow',
                'suggest that people in the past had easier lives',
              ],
              answer: 'B',
              evidence: [2],
            },
            {
              prompt: 'What is the relationship between the second and third paragraphs?',
              options: [
                'The third paragraph shifts the discussion from descriptive illustration to broader implications and constraints',
                'The third paragraph challenges the validity of the situations described in the second paragraph',
                'The third paragraph narrows the focus of the passage to a single professional domain mentioned earlier',
                'The third paragraph provides a chronological account explaining how the examples in the second paragraph developed',
              ],
              answer: 'A',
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
            'Papermaking originated in ancient China around the second century CE and revolutionized the spread of knowledge. Tradition{{ally}}, fibers f{{rom}} plants s{{uch}} as mulberry bark we{{re}} soaked, mash{{ed}}, and pressed in{{to}} thin shee{{ts}}. As the techn{{ique}} spread ac{{ross}} continents, it contrib{{uted}} to the growth of literacy, education, and record-keeping. The Industrial Revolution introduced mechanized production, greatly increasing output and reducing costs. Today, digital media has reduced paper consumption in some areas, yet papermaking remains important for packaging, publishing, and cultural preservation.',
        },
        {
          type: 'passage',
          kind: 'article',
          heading: 'Read a short article',
          body: [
            'NASA’s Perseverance rover has recently cached geological samples that scientists believe may preserve chemical signatures of ancient microbial activity. These materials are intended to be transported to Earth as part of a future sample-return mission, allowing researchers to apply analytical techniques that are currently impossible to conduct on Mars. Beyond the question of past life, the mission is expected to deepen scientific understanding of Mars’s early climate and its potential parallels with primordial Earth.',
          ],
          questions: [
            {
              prompt: 'What is the primary aim of the article?',
              options: [
                'To confirm that microbial life once existed on Mars',
                'To explain the technological limitations of conducting research on Mars',
                'To report on a mission milestone and its broader scientific significance',
                'To argue that Mars and Earth followed identical evolutionary paths',
              ],
              answer: 'C',
            },
            {
              prompt: 'Why are the samples planned to be returned to Earth?',
              options: [
                'Because the rover lacks the capability to preserve them on Mars',
                'Because Earth-based laboratories allow for more advanced analysis',
                'Because NASA intends to display them for public education',
                'Because Mars’s environment may contaminate the samples over time',
              ],
              answer: 'B',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'post',
          heading: 'Read a social media post',
          body: [
            'A huge thank you to everyone who took part in yesterday’s Community Clean-Up Day! With collective effort and remarkable energy, volunteers removed more than 500 kilograms of waste from our parks and shoreline. Initiatives like this show what sustained community involvement can achieve. We’re already preparing for our next event on June 10 — more information to follow soon.',
          ],
          questions: [
            {
              prompt: 'What is the main communicative purpose of this post?',
              options: [
                'To evaluate the long-term impact of environmental activism',
                'To express appreciation while encouraging continued participation',
                'To criticize the authorities responsible for waste management',
                'To announce a similar future event',
              ],
              answer: 'B',
            },
            {
              prompt: 'What can reasonably be inferred about the group behind the post?',
              options: [
                'It operates primarily as a governmental environmental agency',
                'It focuses exclusively on short-term volunteer actions',
                'It engages in recurring community-based environmental initiatives',
                'It was established specifically for this single clean-up effort',
              ],
              answer: 'C',
            },
            {
              prompt: 'What does the post suggest about the upcoming event on June 10?',
              options: [
                'Its objectives differ significantly from the previous clean-up',
                'Its organization is already complete and finalized',
                'Some logistical details are still being arranged',
                'Participation will be limited to returning volunteers',
              ],
              answer: 'C',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'The Superego and the Psychic Apparatus',
          body: [
            'Sigmund Freud’s structural model of the psyche posits a tripartite division into the id, ego, and superego. While the id represents primal drives and the ego mediates with reality, the superego functions as the internalized moral arbiter, embodying the values and ideals of society as transmitted primarily by parental figures. Its development is a critical process in childhood, emerging from the resolution of the Oedipal complex.',
            'The superego has two distinct subsystems: the conscience, which punishes transgressions with feelings of guilt and shame, and the ego-ideal, which rewards adherence to moral standards with feelings of pride. A poorly integrated superego can lead to various psychopathologies. An excessively harsh superego may result in crippling anxiety, obsessive self-reproach, and an inability to experience pleasure, as the individual is perpetually plagued by a sense of their own unworthiness.',
            'Conversely, a weak or underdeveloped superego is associated with antisocial behavior, a lack of remorse, and an inability to conform to social norms. Freud thus conceptualized the superego not as a benign guide but as a potentially tyrannical force, whose demands are often as irrational and uncompromising as the id’s drives. Its formation represents the price of civilization — the installation of a permanent internal authority that both enables social cohesion and generates profound intrapsychic conflict.',
          ],
          questions: [
            {
              prompt: 'The word "arbiter" in the passage is closest in meaning to',
              options: ['follower', 'student', 'judge', 'opponent'],
              answer: 'C',
              evidence: [0],
            },
            {
              prompt:
                'There are four locations in the passage where the following sentence could be added. Where would the sentence best fit?',
              excerpt: [
                '**Both extremes reflect imbalances in the regulation of moral standards and self-evaluation.**',
                'The superego has two distinct subsystems: the conscience, which punishes transgressions with feelings of guilt and shame, and the ego-ideal, which rewards adherence to moral standards with feelings of pride. [A] A poorly integrated superego can lead to various psychopathologies. [B] An excessively harsh superego may result in crippling anxiety, obsessive self-reproach, and an inability to experience pleasure, as the individual is perpetually plagued by a sense of their own unworthiness. [C] Conversely, a weak or underdeveloped superego is associated with antisocial behavior, a lack of remorse, and an inability to conform to social norms. [D]',
              ],
              options: ['Location A', 'Location B', 'Location C', 'Location D'],
              answer: 'D',
              evidence: [1],
            },
            {
              prompt:
                'Which of the following sentences best expresses the essential information in the highlighted sentence? Incorrect choices change the meaning in important ways or leave out essential information.',
              excerpt: [
                'Conversely, a weak or underdeveloped superego is associated with antisocial behavior, a lack of remorse, and an inability to conform to social norms. **Freud thus conceptualized the superego not as a benign guide but as a potentially tyrannical force, whose demands are often as irrational and uncompromising as the id’s drives.** Its formation represents the price of civilization — the installation of a permanent internal authority that both enables social cohesion and generates profound intrapsychic conflict.',
              ],
              options: [
                'Freud viewed the superego as a helpful moral guide that regulates the irrational impulses of the id',
                'Freud argued that the superego can function as an oppressive internal authority with rigid and irrational demands, similar to those of the id',
                'Freud believed that the superego is less rational than the id and therefore incapable of guiding moral behavior',
                'Freud suggested that the superego becomes tyrannical only when it fails to control the id’s instinctual drives',
              ],
              answer: 'B',
              evidence: [2],
            },
            {
              prompt: 'The author describes the superego as a "tyrannical force" in order to emphasize its',
              options: [
                'benevolent and guiding nature',
                'weakness compared to the ego',
                'role in promoting antisocial behavior',
                'potential for being irrational and oppressive',
              ],
              answer: 'D',
              evidence: [2],
            },
            {
              prompt: 'What can be inferred about the formation of the superego from the passage?',
              options: [
                'It is a process that is entirely conscious and voluntary',
                'It is necessary for social living but can also be a source of internal conflict',
                'It completely eliminates the influence of the id',
                'It is fully formed at birth and does not develop over time',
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
