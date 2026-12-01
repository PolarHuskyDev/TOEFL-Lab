/**
 * Reading Practice 3 — transcribed from a YouTube reading test.
 * See ./index.js for the data format.
 */
import glossary from './practice-3.glossary.js'

export default {
  id: 'practice-3',
  glossary,
  title: 'Reading Practice 3',
  modules: [
    {
      items: [
        {
          type: 'complete-words',
          text:
            'The invention of the printing press by Johannes Gutenberg in the fifteenth century transformed human communication. Bef{{ore}} this inve{{ntion}}, books we{{re}} copied b{{y}} hand, mak{{ing}} them expe{{nsive}} and ra{{re}}. The prin{{ting}} press allo{{wed}} ideas to spr{{ead}} rapidly, fueling the Renaissance and the Reformation. It also encouraged literacy and education among ordinary people. Today, Gutenberg’s innovation is regarded as one of the most important developments in human history, laying the foundation for the modern knowledge-based society.',
        },
        {
          type: 'passage',
          kind: 'menu',
          heading: 'Read a restaurant menu',
          title: 'MENU — Lunch Specials (11 a.m.–3 p.m.)',
          body: [
            'Grilled Chicken Wrap — $10 (served with chips)',
            'Vegetarian Lasagna — $12 (includes garlic bread)',
            'Shrimp Tacos (3 pcs) — $14',
            'Includes a drink of your choice: iced tea, coffee, or soda.',
            'Add a side salad for $3 or upgrade your drink to fresh juice for $2.',
            'Lunch specials are available Monday through Friday.',
          ],
          questions: [
            {
              prompt: 'What is true about the lunch specials?',
              options: [
                'They come with a side salad.',
                'They are available every day of the week.',
                'They are available only in the afternoon.',
                'They are served with a drink included.',
              ],
              answer: 'D',
              evidence: [3],
            },
            {
              prompt: 'How much would a Shrimp Taco meal with a side salad and a coffee cost?',
              options: ['$14', '$16', '$17', '$19'],
              answer: 'C',
              evidence: [2, 3, 4],
            },
          ],
        },
        {
          type: 'passage',
          kind: 'notice',
          heading: 'Read a webpage notice',
          title: 'Update from Campus IT Services',
          body: [
            'Starting this weekend, all university email passwords will automatically expire every 90 days.',
            'Users will receive a reminder 10 days before expiration, containing a secure link to reset their passwords.',
            'Those who fail to reset their passwords in time may temporarily lose access to their email and online course platforms.',
            'This new policy is part of the university’s effort to enhance data protection and prevent unauthorized access to student information.',
          ],
          questions: [
            {
              prompt: 'What is the reason for this policy update?',
              options: [
                'To make logging in faster',
                'To protect sensitive data',
                'To simplify password recovery',
                'To comply with university attendance rules',
              ],
              answer: 'B',
              evidence: [3],
            },
            {
              prompt: 'What will users receive before their passwords expire?',
              options: ['A security code', 'A call from IT support', 'A warning message', 'A list of old passwords'],
              answer: 'C',
              evidence: [1],
            },
            {
              prompt: 'What may happen if users don’t reset their passwords on time?',
              options: [
                'Their accounts will be permanently deleted',
                'They may be locked out of their accounts temporarily',
                'Their passwords will reset automatically',
                'They will need to create a new university email account',
              ],
              answer: 'B',
              evidence: [2],
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'The Concept of Linguistic Relativity',
          body: [
            'The principle of linguistic relativity, often associated with the Sapir-Whorf hypothesis, posits that the structure of a language influences its speakers’ worldview and cognition.',
            'The strong version, linguistic determinism, argues that language determines thought and that linguistic categories limit cognitive categories. This view is largely discredited.',
            'However, a weaker, more tenable version suggests that language influences thought processes, such as memory, perception, and attention.',
            'For example, speakers of languages that have multiple distinct words for blue (e.g., light blue vs. dark blue) may be faster at discriminating between these shades. Similarly, languages that use cardinal directions (north, south) instead of egocentric coordinates (left, right) require their speakers to maintain a constant, subconscious awareness of their orientation in space.',
            'While evidence for the strong version is scant, a growing body of research supports the weak version, indicating that the language we speak can shape, though not imprison, our cognitive habits.',
          ],
          questions: [
            {
              prompt: 'What is the main idea of the passage?',
              options: [
                'The strong version of the Sapir-Whorf hypothesis has been conclusively proven.',
                'Language may influence how we think, but it does not strictly determine it.',
                'All cognitive processes are entirely dependent on the language one speaks.',
                'The concept of linguistic relativity has been rejected by modern science.',
              ],
              answer: 'B',
            },
            {
              prompt: 'The word "tenable" in the passage is closest in meaning to',
              options: ['defensible.', 'weak.', 'outdated.', 'radical.'],
              answer: 'A',
              evidence: [2],
            },
            {
              prompt:
                'According to the passage, how might a language that uses cardinal directions affect its speakers?',
              options: [
                'It would make them worse at giving directions.',
                'It would force them to think longer.',
                'It would require them to be constantly aware of their spatial orientation.',
                'It would limit their vocabulary for describing colors.',
              ],
              answer: 'C',
              evidence: [3],
            },
            {
              prompt: 'The author discusses the example of words for blue primarily to',
              options: [
                'prove the strong version of linguistic determinism.',
                'illustrate a potential influence of language on perception.',
                'argue that some languages are more descriptive than others.',
                'show that color perception is universal across cultures.',
              ],
              answer: 'B',
              evidence: [3],
            },
            {
              prompt:
                'What is the relationship between the strong and weak versions of linguistic relativity as described in the passage?',
              options: [
                'The weak version is a more extreme form of the strong version.',
                'The strong version is a widely accepted refinement of the weak version.',
                'The weak version is a less absolute and more supported alternative to the strong version.',
                'Both versions are considered equally valid by contemporary researchers.',
              ],
              answer: 'C',
              evidence: [1, 2, 4],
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
            'Photosynthesis is the process by which green plants convert sunlight into chemical energy. Using chlorophyll, they abs{{orb}} light and trans{{form}} carbon diox{{ide}} and wat{{er}} into gluco{{se}} and oxy{{gen}}. This proc{{ess}} not on{{ly}} sustains pl{{ant}} life b{{ut}} also provides the oxygen that animals and humans breathe. Without photosynthesis, life on Earth would not exist in its current form. Scientists study this process to develop artificial methods of capturing solar energy efficiently for renewable power.',
        },
        {
          type: 'passage',
          kind: 'sign',
          heading: 'Read a sign',
          title: 'City Library Announcement',
          body: [
            'Due to maintenance, the City Library will close early at 5 p.m. from Monday to Thursday next week. Weekend hours remain unchanged.',
            'During this period, you can still return borrowed books using the drop box at the main entrance or access digital materials through the library’s online portal. We apologize for any inconvenience.',
          ],
          questions: [
            {
              prompt: 'What is the main purpose of this notice?',
              options: [
                'To advertise the library’s new online services',
                'To inform users about temporary changes in operating hours',
                'To announce the renovation of the entire building',
                'To explain how to borrow books',
              ],
              answer: 'B',
            },
            {
              prompt: 'What will remain the same during the maintenance period?',
              options: [
                'The library’s weekday closing time',
                'The main entrance location',
                'Access to physical books',
                'The schedule for the weekend',
              ],
              answer: 'D',
              evidence: [0],
            },
          ],
        },
        {
          type: 'passage',
          kind: 'post',
          heading: 'Read a social media post',
          body: [
            'Feeling overwhelmed at work? Take a mindful break and join our Lunchtime Meditation Group at Central Park, every Tuesday from 12:30 to 12:55 p.m.',
            'Each 25-minute session, led by a certified mindfulness coach, focuses on simple breathing and relaxation techniques that can help reduce stress and improve focus.',
            'Participation is free, but please bring your own mat or towel. No prior experience is required — just come with an open mind and a calm spirit.',
          ],
          questions: [
            {
              prompt: 'What is the main purpose of the post?',
              options: [
                'To advertise yoga classes',
                'To invite people to join short meditation sessions',
                'To provide detailed instructions for meditation',
                'To announce the opening of a new wellness center',
              ],
              answer: 'B',
            },
            {
              prompt: 'Who is most likely to attend these sessions?',
              options: [
                'Employees looking for a quick way to unwind during lunch',
                'People exercising in the park',
                'People who have a towel',
                'Students taking online meditation courses',
              ],
              answer: 'A',
              evidence: [0],
            },
            {
              prompt: 'What can be inferred about the sessions?',
              options: [
                'They take place indoors during bad weather',
                'They require participants to register in advance',
                'They are mostly intended for experienced meditators',
                'They are designed to fit into people’s workday schedules',
              ],
              answer: 'D',
              evidence: [0, 1],
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'Epigenetics: Beyond the Genetic Code',
          body: [
            'The central dogma of biology long held that DNA sequence was the sole biological inheritance, a fixed blueprint for an organism.',
            'Epigenetics, however, has revolutionized this view. It refers to the study of heritable changes in gene expression that do not involve alterations to the underlying DNA sequence. These changes, such as DNA methylation or histone modification, act as "switches" that turn genes on or off in response to environmental factors like diet, stress, and toxin exposure.',
            'This means that experiences can leave a molecular scar or a benefit that can be passed to subsequent generations. For instance, studies have shown that the nutritional status of grandparents can affect the health outcomes of their grandchildren, even in the absence of continued exposure.',
            'This Lamarckian-like inheritance challenges the strict Darwinian model and has profound implications for our understanding of evolution, disease susceptibility, and the complex interplay between nature and nurture.',
          ],
          questions: [
            {
              prompt: 'The primary purpose of the passage is to',
              options: [
                'defend the central dogma of biology against new evidence.',
                'describe a field that studies non-sequence-based genetic inheritance.',
                'argue that DNA sequence is irrelevant to gene expression.',
                'detail the specific biochemical processes of DNA methylation.',
              ],
              answer: 'B',
            },
            {
              prompt: 'The word "heritable" in the passage is closest in meaning to',
              options: ['temporary.', 'observable.', 'transmissible.', 'harmful.'],
              answer: 'C',
              evidence: [1],
            },
            {
              prompt: 'According to the passage, what is the role of environmental factors in epigenetics?',
              options: [
                'They directly change the DNA sequence.',
                'They have no impact on gene expression.',
                'They can influence the chemical markers that control gene activity.',
                'They only affect the individual exposed, not their offspring.',
              ],
              answer: 'C',
              evidence: [1],
            },
            {
              prompt: 'The author mentions the "nutritional status of grandparents" to provide an example of',
              options: [
                'the irrelevance of past generations to current health.',
                'a purely genetic disease.',
                'the transgenerational impact of epigenetic changes.',
                'a flaw in epigenetic research methodology.',
              ],
              answer: 'C',
              evidence: [2],
            },
            {
              prompt: 'It can be inferred from the passage that epigenetics challenges traditional views by suggesting that',
              options: [
                'acquired characteristics can never be inherited.',
                'the environment can play a role in what is passed to offspring.',
                'DNA is the only source of biological information.',
                'Darwin’s theory of evolution is entirely incorrect.',
              ],
              answer: 'B',
              evidence: [2, 3],
            },
          ],
        },
      ],
    },
  ],
}
