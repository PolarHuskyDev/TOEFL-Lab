/**
 * Reading Practice 1 — transcribed from a YouTube reading test.
 * See ./index.js for the data format.
 */
import glossary from './practice-1.glossary.js'

export default {
  id: 'practice-1',
  glossary,
  title: 'Reading Practice 1',
  modules: [
    {
      items: [
        {
          type: 'complete-words',
          text:
            'The Amazon rainforest is one of the most biodiverse regions on Earth. It produ{{ces}} a signi{{ficant}} amount o{{f}} the planet’s ox{{ygen}} and regu{{lates}} global tempe{{ratures}}. However, defore{{station}} caused by logg{{ing}}, agriculture, and ur{{ban}} expansion threa{{tens}} this delicate ecosystem. As trees are cut down, many species lose their habitats, and carbon dioxide levels rise. Conservation efforts focus on promoting sustainable practices, reforestation, and international cooperation to protect this vital natural resource for future generations.',
        },
        {
          type: 'passage',
          kind: 'notice',
          heading: 'Read a notice',
          title: 'Subject: Important update',
          body: [
            'Dear Customers,',
            'Starting October 20, all returns must be initiated within 14 days of delivery. Items must be unused, in their original packaging, and accompanied by the receipt. For your convenience, online purchases can now be returned directly to any of our physical stores. Refunds will be processed within 5–7 business days.',
            'We appreciate your understanding as we continue to improve your shopping experience.',
          ],
          questions: [
            {
              prompt: 'What is the main purpose of the notice?',
              options: [
                'To clarify how to track shipped orders',
                'To thank customers for their recent purchases',
                'To inform customers about updated return procedures',
                'To remind customers about online shopping benefits',
              ],
              answer: 'C',
            },
            {
              prompt: 'What new option is available to customers?',
              options: [
                'They can return items after the 14-day period',
                'They can exchange items without a receipt',
                'They can request a refund by phone only',
                'They can return online orders at store locations',
              ],
              answer: 'D',
              evidence: [1],
            },
          ],
        },
        {
          type: 'passage',
          kind: 'announcement',
          heading: 'Read an announcement',
          title: 'Attention!',
          body: [
            'In an effort to reduce waste, our company is eliminating disposable cups and utensils in the break room. Employees are encouraged to bring reusable mugs and containers. Recycling bins for paper and plastic have also been added on each floor. These small steps will help us lower our environmental impact and create a more sustainable workplace.',
          ],
          questions: [
            {
              prompt: 'What is the main goal of the new initiative?',
              options: [
                'To make the office look more modern',
                'To reduce the company’s negative effect on the environment',
                'To introduce new rules for employee behavior',
                'To promote teamwork through shared spaces',
              ],
              answer: 'B',
            },
            {
              prompt: 'What are employees expected to do under the new policy?',
              options: [
                'Use their own mugs and containers instead of disposable ones',
                'Avoid eating in the office during work hours',
                'Purchase all their meals from outside vendors',
                'Bring extra utensils for their coworkers',
              ],
              answer: 'A',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'The Enigma of Animal Magnetoreception',
          body: [
            'Many species, from migratory birds to sea turtles, navigate vast distances with astonishing precision, a feat believed to be enabled by magnetoreception—the ability to detect Earth’s magnetic field. The exact biological mechanism, however, remains one of science’s most enduring mysteries.',
            'One leading hypothesis posits the use of cryptochromes, light-sensitive proteins in the retina that may form a radical pair upon photon absorption, creating a quantum-entangled state whose chemistry is influenced by the geomagnetic field, effectively allowing the animal to "see" magnetic lines as visual patterns.',
            'A competing theory suggests the presence of magnetite, a magnetic iron oxide, in certain cells, which could act like a microscopic compass needle, translating magnetic information into neural signals.',
            'Intriguingly, these mechanisms are not necessarily mutually exclusive; an organism might employ both for different purposes, such as using a magnetite-based compass for a directional sense and a cryptochrome-based map for positional awareness. Unraveling this sensory modality not only illuminates animal behavior but also pushes the boundaries of biophysics and quantum biology.',
          ],
          questions: [
            {
              prompt: 'What is the primary purpose of the passage?',
              options: [
                'To argue for the superiority of the cryptochrome hypothesis over the magnetite theory.',
                'To describe competing scientific explanations for a biological navigation ability.',
                'To detail the migratory patterns of specific bird and turtle species.',
                'To explain the quantum mechanical principles of radical pairs.',
              ],
              answer: 'B',
            },
            {
              prompt: 'The word "posits" in the passage is closest in meaning to',
              options: ['disproves.', 'questions.', 'proposes.', 'complicates.'],
              answer: 'C',
              evidence: [1],
            },
            {
              prompt: 'According to the passage, how might cryptochromes allow an animal to perceive magnetic fields?',
              options: [
                'By creating a physical compass needle within the eye.',
                'By converting magnetic signals directly into sound.',
                'By influencing visual patterns through quantum chemistry.',
                'By storing iron oxide particles in retinal cells.',
              ],
              answer: 'C',
              evidence: [1],
            },
            {
              prompt:
                'What can be inferred from the statement that the two mechanisms are "not necessarily mutually exclusive"?',
              options: [
                'Most scientists now agree that magnetite is the primary mechanism.',
                'An animal could potentially use both a magnetic map and a compass.',
                'The cryptochrome theory has been definitively proven.',
                'Magnetoreception is a simple, well-understood process.',
              ],
              answer: 'B',
              evidence: [3],
            },
            {
              prompt: 'The author mentions "biophysics and quantum biology" primarily to',
              options: [
                'suggest that magnetoreception is an implausible phenomenon.',
                'highlight the interdisciplinary significance of the research.',
                'criticize the complexity of modern scientific theories.',
                'list the only two fields capable of solving the mystery.',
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
            'Language plays a crucial role in shaping how humans think and interact. Some lingu{{ists}} argue th{{at}} the stru{{cture}} of a lan{{guage}} influences the w{{ay}} its spea{{kers}} perceive the wo{{rld}}. For ex{{ample}}, languages that have m{{any}} words f{{or}} colors may help speakers distinguish subtle shades more easily. Others claim that thought exists independently of language. Despite this debate, most researchers agree that language enables abstract thinking, social organization, and the transmission of culture across generations.',
        },
        {
          type: 'passage',
          kind: 'post',
          heading: 'Read a post',
          author: 'Stella',
          body: [
            'Just finished my first day volunteering at the animal shelter — what an amazing experience! The staff were welcoming, and the animals are so full of energy. It’s heartbreaking to see how many are waiting for adoption, but the team works hard to find each one a loving home. Can’t wait to go back next weekend!',
          ],
          questions: [
            {
              prompt: 'What is the writer’s attitude toward volunteering at the shelter?',
              options: [
                'She thinks the work is meaningful but too emotionally difficult.',
                'She feels grateful for the experience and plans to continue.',
                'She is still getting used to the new environment.',
                'She believes the shelter could be better organized.',
              ],
              answer: 'B',
            },
            {
              prompt: 'What can be inferred about the animal shelter?',
              options: [
                'It limits volunteer participation to special events.',
                'It mainly focuses on providing medical treatment to animals.',
                'It recently moved to a new location.',
                'It depends on volunteers as part of its daily operations.',
              ],
              answer: 'D',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'messages',
          heading: 'Read a chain of messages',
          messages: [
            { from: 'Liam', text: 'Hey, are we still meeting at the café at 5?' },
            { from: 'Nora', text: 'Let’s make it 5:30. Traffic is awful today.' },
            { from: 'Liam', text: 'No problem. Should I get us a table?' },
            { from: 'Nora', text: 'Yes, please! I’ll be there as soon as I can.' },
          ],
          questions: [
            {
              prompt: 'What does Liam agree to do?',
              options: [
                'Arrive first to secure a place for them',
                'Wait for Nora outside the café',
                'Choose the best table',
                'Change the meeting place',
              ],
              answer: 'A',
              evidence: [2],
            },
            {
              prompt: 'Why is Nora going to arrive later than planned?',
              options: [
                'She is worried about the traffic',
                'She has another appointment before meeting Liam',
                'She’s running behind because of traffic',
                'She had to take a different route to the café',
              ],
              answer: 'C',
              evidence: [1],
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'The Fallacy of Sunk Costs',
          body: [
            'The sunk cost fallacy is a cognitive bias where individuals continue a behavior or endeavor based on previously invested resources (time, money, effort) rather than a rational assessment of future outcomes. This fallacy arises from an emotional aversion to loss, leading people to "throw good money after bad" to avoid feeling that their initial investment was wasted. For instance, someone might sit through a terrible movie because they paid for the ticket, even though leaving would free up time for a more enjoyable activity.',
            'Economists argue that rational decision-making requires ignoring sunk costs, as they are irrecoverable and should not factor into marginal decisions.',
            'The fallacy has significant implications in business, where projects with diminishing returns are often prolonged due to substantial prior investment, and in public policy, where governments may continue funding failing initiatives to avoid political embarrassment. Overcoming this bias requires a conscious shift in focus from past expenditures to prospective costs and benefits.',
          ],
          questions: [
            {
              prompt: 'Which of the following best summarizes the main idea of the passage?',
              options: [
                'Financial investments should always be pursued to completion.',
                'Emotional attachment to past investments can lead to irrational decisions.',
                'Economists have successfully eliminated the sunk cost fallacy in business.',
                'Public policy is immune to cognitive biases like the sunk cost fallacy.',
              ],
              answer: 'B',
            },
            {
              prompt: 'The phrase "throw good money after bad" in the passage refers to',
              options: [
                'making a wise investment based on past success.',
                'investing more in a failing venture due to prior losses.',
                'donating money to a charitable cause.',
                'carefully calculating future returns.',
              ],
              answer: 'B',
              evidence: [0],
            },
            {
              prompt: 'According to the passage, a rational economic decision is one that',
              options: [
                'prioritizes the recovery of all initial costs.',
                'is based solely on the amount of money already spent.',
                'considers the emotional weight of past investments.',
                'focuses on future outcomes, ignoring irrecoverable costs.',
              ],
              answer: 'D',
              evidence: [1],
            },
            {
              prompt: 'Why does the author mention public policy?',
              options: [
                'To provide an example of a domain where the sunk cost fallacy is irrelevant.',
                'To illustrate the broad applicability and negative consequences of the bias.',
                'To argue that political embarrassment is a rational reason to continue projects.',
                'To suggest that governments are better at avoiding the fallacy than businesses.',
              ],
              answer: 'B',
              evidence: [2],
            },
            {
              prompt: 'It can be inferred from the passage that overcoming the sunk cost fallacy involves',
              options: [
                'increasing one’s emotional attachment to past decisions.',
                'conducting a more thorough analysis of already-spent resources.',
                're-evaluating decisions based on their future potential.',
                'avoiding any project that requires significant initial investment.',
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
