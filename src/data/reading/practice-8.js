/**
 * Reading Practice 8 — transcribed from a YouTube reading test.
 * See ./index.js for the data format.
 */
import glossary from './practice-8.glossary.js'

export default {
  id: 'practice-8',
  glossary,
  title: 'Reading Practice 8',
  modules: [
    {
      items: [
        {
          type: 'complete-words',
          text:
            'Critical reading is the ability to understand not only what a text says but also how it communicates meaning through structure, tone, and evidence. Skilled rea{{ders}} examine the auth{{or}}’s purpose, assump{{tions}}, and cho{{ice}} of examp{{les}}. They comp{{are}} arguments, iden{{tify}} bias, and evalu{{ate}} the streng{{th}} of suppor{{ting}} details. In academic contexts, this skill leads to deeper comprehension and more accurate interpretation of complex materials. Critical reading also encourages independence of thought. Instead of accepting information passively, readers learn to question ideas and form reasoned conclusions based on careful analysis.',
        },
        {
          type: 'passage',
          kind: 'post',
          heading: 'Read a short blog entry',
          body: [
            'Today I finally tried biking to campus instead of taking the bus, and it went much better than I expected. The whole ride took only 12 minutes, which is actually faster than my usual bus route. The only difficult part was the long hill near my dorm — I didn’t realize how steep it was, and my legs were burning by the time I reached the top. Still, I think I’ll bike more often now.',
          ],
          questions: [
            {
              prompt: 'What is one benefit mentioned?',
              options: [
                'It’s cheaper than the bus',
                'Biking is faster than the bus',
                'Going up the hill provides exercise',
                'The road is very quiet',
              ],
              answer: 'B',
            },
            {
              prompt: 'How does the writer feel about the hill?',
              options: ['It’s exhausting', 'It’s fun', 'It’s dangerous', 'It’s boring'],
              answer: 'A',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'notice',
          heading: 'Read a campus library update',
          body: [
            'To support students during exam week, the campus library will extend its weekday hours until midnight. This change is intended to give everyone more time to study, especially those who prefer a quiet environment late at night. Study rooms must be reserved in advance through the online system because they fill up quickly. The café inside the library will also stay open until 10 p.m. to offer snacks and drinks.',
          ],
          questions: [
            {
              prompt: 'Why are the hours being extended?',
              options: [
                'To test a new system',
                'Because of exam week',
                'Because volunteers requested it',
                'Because the study rooms fill up quickly',
              ],
              answer: 'B',
            },
            {
              prompt: 'What needs to be reserved?',
              options: ['Computer use', 'Café tables', 'Study rooms', 'Textbooks'],
              answer: 'C',
            },
            {
              prompt: 'What can be inferred about the café work hours?',
              options: [
                'It will stay open until the library closes',
                'It is usually open until 10 p.m.',
                'It usually closes earlier',
                'It will not offer snacks in the evening',
              ],
              answer: 'C',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'The Economics of Attention',
          body: [
            'In modern digital environments, human attention has become a scarce and valuable resource. As a result, companies compete not only for consumers’ money, but also for their time and focus. This shift has created what economists call the “attention economy,” in which platforms are designed to capture and retain user engagement for extended periods. Unlike traditional markets, where goods and services are exchanged, this system monetizes user behavior through advertising and data collection.',
            'Many digital services rely on sophisticated algorithms that personalize content based on user activity. These systems analyze patterns such as viewing history, clicks, and interaction time to predict what users are most likely to engage with next. They often prioritize emotionally engaging material because it increases sharing and interaction. Consequently, users may spend more time on platforms than they originally intended, often without fully realizing it.',
            'However, this model has significant implications for individuals and society. Critics argue that constant competition for attention can reduce concentration and encourage the spread of sensationalized or misleading information. Because engagement determines visibility, content creators may feel pressured to produce extreme or polarizing material. Despite these concerns, the attention economy continues to expand, influencing entertainment, news consumption, education, and even social relationships.',
          ],
          questions: [
            {
              prompt: 'What is the main idea of the passage?',
              options: [
                'Some digital platforms are losing popularity among users',
                'The attention economy is based on capturing and monetizing human attention',
                'Algorithms are unreliable tools for personalization',
                'Users are fully aware of how platforms influence them',
              ],
              answer: 'B',
            },
            {
              prompt: 'The word “sophisticated” in the passage is closest in meaning to',
              options: ['simple', 'advanced', 'unclear', 'ineffective'],
              answer: 'B',
              evidence: [1],
            },
            {
              prompt: 'What can be inferred about personalized algorithms?',
              options: [
                'They reduce user engagement over time',
                'They are controlled entirely by users',
                'They provide only factual information',
                'They aim to keep users on platforms longer',
              ],
              answer: 'D',
              evidence: [1],
            },
            {
              prompt: 'What is the relationship between the second and third paragraphs?',
              options: [
                'The third paragraph provides consequences of the processes described in the second',
                'The third paragraph contradicts the second',
                'The second paragraph summarizes the third',
                'The paragraphs describe unrelated topics',
              ],
              answer: 'A',
              evidence: [1, 2],
            },
            {
              prompt: 'What does “this model” in the third paragraph refer to?',
              options: [
                'Traditional economic systems',
                'The use of algorithms to capture and monetize attention',
                'The decline of advertising',
                'The growth of education platforms',
              ],
              answer: 'B',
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
            'Cultural diversity enriches societies by bringing together a wide range of perspectives, traditions, and values. Exposure to diffe{{rent}} cultures promo{{tes}} tolerance, empa{{thy}}, and mutu{{al}} understanding amo{{ng}} community memb{{ers}}. Diverse environ{{ments}} often stimu{{late}} creativity bec{{ause}} people exch{{ange}} ideas shaped by varied experiences. At the same time, managing diversity requires inclusive policies, open dialogue, and respect for differences. When diversity is recognized and appreciated, it strengthens social cohesion. Communities that embrace cultural variety are often more dynamic, innovative, and resilient in the face of social change.',
        },
        {
          type: 'passage',
          kind: 'notice',
          heading: 'Read a campus café menu update',
          body: [
            'Starting next week, the campus café will expand its drink menu by offering several plant-based milk alternatives. Students ordering beverages will be able to choose oat, almond, or soy milk instead of regular dairy milk. Due to higher supplier costs, selecting one of these options will add 50 cents to the price of the drink. The café clarified that no other menu items will be affected by this change. Management hopes this update will better accommodate students with different dietary preferences and restrictions.',
          ],
          questions: [
            {
              prompt: 'What change is being introduced?',
              options: [
                'Alternative milk choices',
                'New dessert options',
                'Lower drink prices',
                'A modification of existing prices',
              ],
              answer: 'A',
            },
            {
              prompt: 'What can be understood about the rest of the menu?',
              options: [
                'Some prices will increase',
                'Only drinks will be discounted',
                'Other items will remain unchanged',
                'One product will be removed',
              ],
              answer: 'C',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'notice',
          heading: 'Read a store notice',
          body: [
            'Due to an upcoming seasonal transition, the store will offer a 30% discount on all winter apparel this weekend only. The promotion applies to coats, knitwear, scarves, gloves, and other cold-weather garments. Because this is a limited-time clearance event, customers may not combine this offer with any other coupons, loyalty rewards, or ongoing promotions. The management anticipates a significant increase in customer traffic and advises shoppers to arrive early to ensure a wider selection of available sizes and styles.',
          ],
          questions: [
            {
              prompt: 'What is the primary purpose of this sale?',
              options: [
                'To introduce a new clothing collection',
                'To reduce prices for loyal customers',
                'To clear winter inventory before the season changes',
                'To test a new discount system',
              ],
              answer: 'C',
            },
            {
              prompt: 'What restriction is placed on customers?',
              options: [
                'Only certain items can be purchased',
                'They must arrive early',
                'Purchases must be made online',
                'Other discounts cannot be applied',
              ],
              answer: 'D',
            },
            {
              prompt: 'What can be inferred about product availability?',
              options: [
                'All sizes will be fully stocked throughout the weekend',
                'Popular items may sell out quickly',
                'Winter clothing is rarely purchased',
                'The store will restock items during the sale',
              ],
              answer: 'B',
            },
          ],
        },
        {
          type: 'passage',
          kind: 'academic',
          heading: 'Read an academic passage',
          title: 'The Development of Artificial Intelligence',
          body: [
            'Artificial intelligence (AI) refers to the ability of machines to perform tasks that typically require human intelligence, such as learning, reasoning, and problem-solving. Although the concept of intelligent machines has existed for decades, recent advances in computing power and data availability have significantly accelerated the development of AI technologies. Today, AI systems are used in a wide range of applications, from medical diagnosis to language translation.',
            'One of the key factors behind this progress is the rise of machine learning, a method that allows computers to learn from data without being explicitly programmed for every task. By analyzing large datasets, these systems can identify patterns and make predictions with increasing accuracy. For example, AI models can detect diseases in medical images or recommend products based on user preferences. As these systems improve, they become more capable of performing complex and specialized tasks.',
            'Despite these benefits, the rapid growth of AI has raised important ethical and social concerns. Some experts worry about issues such as job displacement, privacy, and the potential misuse of AI technologies. In response, governments and organizations are working to establish guidelines and regulations to ensure that AI is developed and used responsibly. As AI continues to evolve, its impact on society will likely become even more significant.',
          ],
          questions: [
            {
              prompt: 'What is the main idea of the passage?',
              options: [
                'AI has no practical applications',
                'AI is developing rapidly and has both benefits and concerns',
                'Machine learning is no longer relevant',
                'Governments oppose AI development',
              ],
              answer: 'B',
            },
            {
              prompt: 'The word “accelerated” in the passage is closest in meaning to',
              options: ['slowed down', 'stopped', 'sped up', 'ignored'],
              answer: 'C',
              evidence: [0],
            },
            {
              prompt: 'What is the author’s purpose in the third paragraph?',
              options: [
                'To explain how AI systems are built',
                'To highlight concerns and responses related to AI',
                'To describe technical details of machine learning',
                'To argue against technological progress',
              ],
              answer: 'B',
              evidence: [2],
            },
            {
              prompt:
                'There are four locations in the passage where the following sentence could be added. Where would the sentence best fit?',
              excerpt: [
                '**“This progress has allowed AI to move from theoretical research into practical, everyday use.”**',
                '[A] Artificial intelligence (AI) refers to the ability of machines to perform tasks that typically require human intelligence, such as learning, reasoning, and problem-solving. [B] Although the concept of intelligent machines has existed for decades, recent advances in computing power and data availability have significantly accelerated the development of AI technologies. [C] Today, AI systems are used in a wide range of applications, from medical diagnosis to language translation. [D]',
              ],
              options: ['Location A', 'Location B', 'Location C', 'Location D'],
              answer: 'C',
              evidence: [0],
            },
            {
              prompt: 'Which of the following is NOT mentioned in the passage as a concern related to the growth of AI?',
              options: [
                'The loss of jobs due to automation',
                'Risks to personal privacy',
                'The possible misuse of AI technologies',
                'The high cost of developing AI systems',
              ],
              answer: 'D',
              evidence: [2],
            },
          ],
        },
      ],
    },
  ],
}
