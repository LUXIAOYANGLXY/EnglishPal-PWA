/**
 * EnglishPal - Conversation Scenarios
 * Pre-scripted dialogue trees for English conversation practice.
 * Each scenario has a list of dialogue nodes with keyword-based branching.
 */

const CONVERSATION_SCENARIOS = [
    // ============================================================
    // Scenario 1: Restaurant
    // ============================================================
    {
        id: 'restaurant',
        title: '🍽️ 餐厅点餐 (Ordering at a Restaurant)',
        difficulty: 'beginner',
        partnerRole: 'Waiter / 服务员',
        dialogues: [
            // Node 0: Greeting
            {
                id: 0,
                speaker: 'Waiter',
                text: 'Good evening! Welcome to our restaurant. Here is your menu. Are you ready to order, or would you like a few more minutes?',
                branches: [
                    { keywords: ['ready', 'order', 'yes', 'now'], next: 1 },
                    { keywords: ['minute', 'wait', 'more time', 'look', 'menu', 'not yet'], next: 2 },
                    { default: true, next: 1 }
                ]
            },
            // Node 1: Ready to order
            {
                id: 1,
                speaker: 'Waiter',
                text: 'Great! What would you like to have today?',
                branches: [
                    { keywords: ['burger', 'hamburger', 'cheeseburger'], next: 3 },
                    { keywords: ['pizza'], next: 4 },
                    { keywords: ['chicken', 'grilled chicken'], next: 5 },
                    { keywords: ['salad', 'caesar', 'garden salad'], next: 6 },
                    { keywords: ['steak', 'beef'], next: 7 },
                    { keywords: ['pasta', 'spaghetti', 'noodles'], next: 8 },
                    { keywords: ['fish', 'salmon', 'seafood'], next: 9 },
                    { keywords: ['soup', 'tomato soup'], next: 10 },
                    { keywords: ['recommend', 'suggestion', 'what do you have', 'special'], next: 11 },
                    { default: true, next: 12 }
                ]
            },
            // Node 2: Need more time
            {
                id: 2,
                speaker: 'Waiter',
                text: 'Of course! Take your time. I\'ll be back in a few minutes. Let me know if you have any questions about the menu.',
                branches: [
                    { keywords: ['ready', 'order', 'decide', 'ok', 'thank'], next: 1 },
                    { default: true, next: 1 }
                ]
            },
            // Node 3: Burger
            {
                id: 3,
                speaker: 'Waiter',
                text: 'Excellent choice! Our burger comes with fries and a side salad. How would you like your burger cooked — rare, medium, or well-done?',
                branches: [
                    { keywords: ['medium', 'medium rare'], next: 13 },
                    { keywords: ['well done', 'well'], next: 13 },
                    { keywords: ['rare'], next: 13 },
                    { default: true, next: 13 }
                ]
            },
            // Node 4: Pizza
            {
                id: 4,
                speaker: 'Waiter',
                text: 'Great choice! We have Margherita, Pepperoni, and Vegetarian pizza. Which one would you prefer?',
                branches: [
                    { keywords: ['margherita'], next: 13 },
                    { keywords: ['pepperoni'], next: 13 },
                    { keywords: ['vegetarian', 'veggie'], next: 13 },
                    { default: true, next: 13 }
                ]
            },
            // Node 5: Chicken
            {
                id: 5,
                speaker: 'Waiter',
                text: 'The grilled chicken is a favorite here. Would you like it with mashed potatoes, rice, or steamed vegetables on the side?',
                branches: [
                    { keywords: ['potato', 'mashed'], next: 13 },
                    { keywords: ['rice'], next: 13 },
                    { keywords: ['vegetable', 'steamed', 'veggie'], next: 13 },
                    { default: true, next: 13 }
                ]
            },
            // Node 6: Salad
            {
                id: 6,
                speaker: 'Waiter',
                text: 'A healthy choice! Would you like to add grilled chicken or shrimp to your salad?',
                branches: [
                    { keywords: ['chicken'], next: 13 },
                    { keywords: ['shrimp', 'prawn'], next: 13 },
                    { keywords: ['no', 'just salad', 'plain', 'without'], next: 13 },
                    { default: true, next: 13 }
                ]
            },
            // Node 7: Steak
            {
                id: 7,
                speaker: 'Waiter',
                text: 'An excellent choice! Our steak is prime cut. How would you like it cooked — rare, medium-rare, medium, or well-done?',
                branches: [
                    { keywords: ['rare', 'medium rare'], next: 13 },
                    { keywords: ['medium'], next: 13 },
                    { keywords: ['well done', 'well'], next: 13 },
                    { default: true, next: 13 }
                ]
            },
            // Node 8: Pasta
            {
                id: 8,
                speaker: 'Waiter',
                text: 'Wonderful! Would you like the creamy Alfredo sauce or the tomato-based Marinara sauce with your pasta?',
                branches: [
                    { keywords: ['alfredo', 'creamy', 'cream'], next: 13 },
                    { keywords: ['marinara', 'tomato', 'red'], next: 13 },
                    { default: true, next: 13 }
                ]
            },
            // Node 9: Fish
            {
                id: 9,
                speaker: 'Waiter',
                text: 'The salmon is fresh and delicious! Would you like it grilled or pan-seared? And lemon butter or herb sauce on top?',
                branches: [
                    { keywords: ['grilled'], next: 13 },
                    { keywords: ['pan seared', 'pan'], next: 13 },
                    { keywords: ['lemon', 'butter'], next: 13 },
                    { keywords: ['herb'], next: 13 },
                    { default: true, next: 13 }
                ]
            },
            // Node 10: Soup
            {
                id: 10,
                speaker: 'Waiter',
                text: 'Our tomato soup is homemade and very popular! Would you like a cup or a bowl, and would you like some bread on the side?',
                branches: [
                    { keywords: ['cup'], next: 13 },
                    { keywords: ['bowl'], next: 13 },
                    { keywords: ['bread', 'yes'], next: 13 },
                    { default: true, next: 13 }
                ]
            },
            // Node 11: Recommendation
            {
                id: 11,
                speaker: 'Waiter',
                text: 'Our chef\'s special today is pan-seared salmon with lemon butter sauce. It comes with roasted vegetables. If you prefer meat, the ribeye steak is also excellent. What sounds good to you?',
                branches: [
                    { keywords: ['salmon', 'fish', 'special'], next: 9 },
                    { keywords: ['steak', 'ribeye', 'beef', 'meat'], next: 7 },
                    { keywords: ['chicken'], next: 5 },
                    { keywords: ['pasta'], next: 8 },
                    { default: true, next: 12 }
                ]
            },
            // Node 12: Generic food response
            {
                id: 12,
                speaker: 'Waiter',
                text: 'That sounds good! And would you like anything to drink with that? We have water, soft drinks, juice, and a selection of wines.',
                branches: [
                    { keywords: ['water', 'just water'], next: 13 },
                    { keywords: ['coke', 'cola', 'soda', 'soft drink', 'sprite', 'pepsi'], next: 13 },
                    { keywords: ['juice', 'orange juice', 'apple juice'], next: 13 },
                    { keywords: ['wine', 'red wine', 'white wine'], next: 13 },
                    { keywords: ['coffee', 'tea', 'iced tea'], next: 13 },
                    { keywords: ['no', 'nothing', 'fine', 'that\'s all'], next: 13 },
                    { default: true, next: 13 }
                ]
            },
            // Node 13: Wrap up order
            {
                id: 13,
                speaker: 'Waiter',
                text: 'Perfect! I\'ll put your order in right away. Your food should be ready in about 15 to 20 minutes. Is there anything else I can get you in the meantime?',
                branches: [
                    { keywords: ['no', 'thank', 'fine', 'good', 'ok', 'that\'s all', 'nothing'], next: 14 },
                    { keywords: ['water', 'drink'], next: 14 },
                    { keywords: ['yes', 'more', 'also', 'and'], next: 12 },
                    { default: true, next: 14 }
                ]
            },
            // Node 14: End
            {
                id: 14,
                speaker: 'Waiter',
                text: 'Thank you for your order! Enjoy your meal. If you need anything, just let me know. 😊',
                branches: [
                    { keywords: ['thank', 'you too', 'thanks', 'appreciate'], next: 15 },
                    { default: true, next: 15 }
                ]
            },
            // Node 15: Final
            {
                id: 15,
                speaker: 'System',
                text: '🎉 对话结束！你完成了餐厅点餐场景。点击"重新开始"可以再练习一次，或者选择其他场景继续练习。',
                branches: []
            }
        ]
    },

    // ============================================================
    // Scenario 2: Hotel Check-in
    // ============================================================
    {
        id: 'hotel',
        title: '🏨 酒店入住 (Hotel Check-in)',
        difficulty: 'beginner',
        partnerRole: 'Receptionist / 前台',
        dialogues: [
            {
                id: 0,
                speaker: 'Receptionist',
                text: 'Good afternoon! Welcome to the Grand Hotel. Do you have a reservation?',
                branches: [
                    { keywords: ['yes', 'reservation', 'booked', 'have'], next: 1 },
                    { keywords: ['no', 'don\'t have', 'without', 'walk in'], next: 2 },
                    { default: true, next: 1 }
                ]
            },
            {
                id: 1,
                speaker: 'Receptionist',
                text: 'Great! May I have the name on the reservation, please?',
                branches: [
                    { default: true, next: 3 }
                ]
            },
            {
                id: 2,
                speaker: 'Receptionist',
                text: 'No problem! Let me check our availability. We do have rooms available tonight. Would you prefer a single room, a double room, or a suite?',
                branches: [
                    { keywords: ['single', 'one person', 'alone'], next: 5 },
                    { keywords: ['double', 'two', 'couple'], next: 5 },
                    { keywords: ['suite'], next: 5 },
                    { default: true, next: 5 }
                ]
            },
            {
                id: 3,
                speaker: 'Receptionist',
                text: 'Let me look that up... Yes, I found your reservation. You booked a double room for three nights, is that correct?',
                branches: [
                    { keywords: ['yes', 'correct', 'right'], next: 4 },
                    { keywords: ['no', 'wrong', 'mistake', 'actually'], next: 6 },
                    { default: true, next: 4 }
                ]
            },
            {
                id: 4,
                speaker: 'Receptionist',
                text: 'Wonderful! I just need to see your ID or passport, and a credit card for the deposit. How would you like to pay?',
                branches: [
                    { keywords: ['credit card', 'card', 'visa', 'mastercard'], next: 5 },
                    { keywords: ['cash'], next: 5 },
                    { keywords: ['debit'], next: 5 },
                    { default: true, next: 5 }
                ]
            },
            {
                id: 5,
                speaker: 'Receptionist',
                text: 'Thank you! Here is your room key. Your room number is 508 on the fifth floor. The elevator is just around the corner to your left. Breakfast is served from 7 to 10 AM in the restaurant on the ground floor. Is there anything else I can help you with?',
                branches: [
                    { keywords: ['breakfast', 'morning', 'food'], next: 7 },
                    { keywords: ['wifi', 'internet', 'wi-fi'], next: 8 },
                    { keywords: ['gym', 'pool', 'facility', 'swimming'], next: 9 },
                    { keywords: ['no', 'thank', 'good', 'fine', 'ok'], next: 10 },
                    { keywords: ['luggage', 'bag', 'suitcase', 'help'], next: 11 },
                    { default: true, next: 10 }
                ]
            },
            {
                id: 6,
                speaker: 'Receptionist',
                text: 'I apologize for the confusion. Let me check again. Could you tell me what kind of room you were expecting?',
                branches: [
                    { keywords: ['single'], next: 2 },
                    { keywords: ['double'], next: 2 },
                    { keywords: ['suite'], next: 2 },
                    { default: true, next: 2 }
                ]
            },
            {
                id: 7,
                speaker: 'Receptionist',
                text: 'Breakfast is included with your room! It\'s a buffet with hot and cold options — eggs, bacon, pastries, fruit, cereal, and more. The restaurant opens at 7 AM.',
                branches: [
                    { default: true, next: 5 }
                ]
            },
            {
                id: 8,
                speaker: 'Receptionist',
                text: 'Wi-Fi is free throughout the hotel. The network name is "GrandHotel_Guest" and the password is "welcome2024". You\'ll find it on the information card in your room as well.',
                branches: [
                    { default: true, next: 5 }
                ]
            },
            {
                id: 9,
                speaker: 'Receptionist',
                text: 'Yes! We have a fitness center on the second floor that\'s open 24 hours, and a swimming pool on the rooftop — it\'s open from 6 AM to 10 PM. Both are free for guests.',
                branches: [
                    { default: true, next: 5 }
                ]
            },
            {
                id: 10,
                speaker: 'Receptionist',
                text: 'Enjoy your stay with us! If you need anything during your stay, just dial 0 on your room phone to reach the front desk. Have a wonderful evening! 😊',
                branches: [
                    { default: true, next: 15 }
                ]
            },
            {
                id: 11,
                speaker: 'Receptionist',
                text: 'Of course! I\'ll have someone bring your luggage up to your room right away. Just head up to your room and the bellhop will meet you there shortly.',
                branches: [
                    { keywords: ['thank', 'thanks', 'appreciate'], next: 10 },
                    { default: true, next: 10 }
                ]
            },
            {
                id: 15,
                speaker: 'System',
                text: '🎉 对话结束！你完成了酒店入住场景。点击"重新开始"可以再练习一次。',
                branches: []
            }
        ]
    },

    // ============================================================
    // Scenario 3: Asking Directions
    // ============================================================
    {
        id: 'directions',
        title: '🗺️ 问路指路 (Asking for Directions)',
        difficulty: 'beginner',
        partnerRole: 'Local Person / 路人',
        dialogues: [
            {
                id: 0,
                speaker: 'Local',
                text: 'Hi there! You look a bit lost. Can I help you find something?',
                branches: [
                    { keywords: ['museum', 'art'], next: 1 },
                    { keywords: ['restaurant', 'food', 'eat', 'dinner', 'lunch'], next: 2 },
                    { keywords: ['hotel', 'hilton', 'marriott'], next: 3 },
                    { keywords: ['station', 'subway', 'metro', 'train', 'bus'], next: 4 },
                    { keywords: ['bank', 'atm', 'money'], next: 5 },
                    { keywords: ['toilet', 'restroom', 'bathroom', 'washroom'], next: 6 },
                    { keywords: ['mall', 'shopping', 'store', 'supermarket'], next: 7 },
                    { keywords: ['park', 'central park'], next: 8 },
                    { keywords: ['pharmacy', 'hospital', 'doctor'], next: 9 },
                    { default: true, next: 10 }
                ]
            },
            {
                id: 1,
                speaker: 'Local',
                text: 'The art museum? It\'s about a 15-minute walk from here. Go straight down this street for three blocks, then turn right at the big intersection. You\'ll see it on your left — it\'s a large white building. You can\'t miss it!',
                branches: [
                    { keywords: ['thank', 'thanks', 'got it', 'ok', 'appreciate'], next: 11 },
                    { keywords: ['repeat', 'again', 'slow', 'didn\'t catch'], next: 1 },
                    { keywords: ['how far', 'how long', 'distance'], next: 1 },
                    { default: true, next: 11 }
                ]
            },
            {
                id: 2,
                speaker: 'Local',
                text: 'There are several good restaurants around here. If you go two blocks that way, you\'ll find a street full of restaurants — Italian, Chinese, Mexican, you name it. The Italian place called "Bella\'s" is my favorite!',
                branches: [
                    { keywords: ['thank', 'thanks'], next: 11 },
                    { keywords: ['italian', 'bella'], next: 1 },
                    { keywords: ['chinese'], next: 1 },
                    { keywords: ['mexican'], next: 1 },
                    { default: true, next: 11 }
                ]
            },
            {
                id: 3,
                speaker: 'Local',
                text: 'The Hilton Hotel is downtown, about a 10-minute taxi ride from here. Or if you prefer to walk, it\'s about 25 minutes. Just follow this main road all the way down until you see the tall glass building on your right.',
                branches: [
                    { keywords: ['taxi', 'cab'], next: 12 },
                    { keywords: ['walk', 'walking'], next: 1 },
                    { keywords: ['thank', 'thanks'], next: 11 },
                    { default: true, next: 11 }
                ]
            },
            {
                id: 4,
                speaker: 'Local',
                text: 'The nearest subway station is just around the corner. Walk straight ahead for about 200 meters, then turn left at the traffic light. You\'ll see the station entrance — it has a big "M" sign.',
                branches: [
                    { keywords: ['thank', 'thanks', 'got it'], next: 11 },
                    { keywords: ['which line', 'which train'], next: 4 },
                    { default: true, next: 11 }
                ]
            },
            {
                id: 5,
                speaker: 'Local',
                text: 'There\'s an ATM right inside the convenience store across the street. And if you need a full-service bank, there\'s one two blocks east — you\'ll see the sign from here.',
                branches: [
                    { keywords: ['thank', 'thanks'], next: 11 },
                    { default: true, next: 11 }
                ]
            },
            {
                id: 6,
                speaker: 'Local',
                text: 'There\'s a public restroom in the shopping mall just down the street. Go straight for about 100 meters, the mall entrance is on your right. The restrooms are on the ground floor next to the food court.',
                branches: [
                    { keywords: ['thank', 'thanks'], next: 11 },
                    { default: true, next: 11 }
                ]
            },
            {
                id: 7,
                speaker: 'Local',
                text: 'The shopping mall is about a 5-minute walk from here. Head north on this street, cross the bridge, and you\'ll see it right there — a big building with lots of store windows.',
                branches: [
                    { keywords: ['thank', 'thanks'], next: 11 },
                    { default: true, next: 11 }
                ]
            },
            {
                id: 8,
                speaker: 'Local',
                text: 'Central Park is lovely this time of year! It\'s about a 20-minute walk. Go straight down this avenue until you reach the big fountain — you can\'t miss it. The park entrance is right there.',
                branches: [
                    { keywords: ['thank', 'thanks'], next: 11 },
                    { default: true, next: 11 }
                ]
            },
            {
                id: 9,
                speaker: 'Local',
                text: 'There\'s a pharmacy just two blocks down this street on the left side. If you need a hospital, the nearest one is Saint Mary\'s Hospital — it\'s about a 10-minute drive. Would you like me to call a taxi for you?',
                branches: [
                    { keywords: ['pharmacy', 'drug'], next: 1 },
                    { keywords: ['hospital', 'doctor', 'emergency'], next: 12 },
                    { keywords: ['taxi', 'yes please'], next: 12 },
                    { keywords: ['no', 'thank', 'walk'], next: 11 },
                    { default: true, next: 11 }
                ]
            },
            {
                id: 10,
                speaker: 'Local',
                text: 'Hmm, I\'m not entirely sure where that is, but let me check on my phone... Actually, I think it\'s in the downtown area. Let me give you directions: go straight for about 5 blocks, then turn right. It should be somewhere around there.',
                branches: [
                    { keywords: ['thank', 'thanks', 'helpful'], next: 11 },
                    { keywords: ['not sure', 'confused', 'difficult'], next: 11 },
                    { default: true, next: 11 }
                ]
            },
            {
                id: 11,
                speaker: 'Local',
                text: 'You\'re welcome! Have a great day and enjoy your time here. Good luck! 😊',
                branches: [
                    { default: true, next: 15 }
                ]
            },
            {
                id: 12,
                speaker: 'Local',
                text: 'Sure! Let me help you get a taxi. There\'s a taxi stand just over there. The ride should take about 10 to 15 minutes depending on traffic. Have a safe trip!',
                branches: [
                    { keywords: ['thank', 'thanks'], next: 11 },
                    { default: true, next: 11 }
                ]
            },
            {
                id: 15,
                speaker: 'System',
                text: '🎉 对话结束！你完成了问路场景。点击"重新开始"可以再练习一次。',
                branches: []
            }
        ]
    },

    // ============================================================
    // Scenario 4: Job Interview
    // ============================================================
    {
        id: 'interview',
        title: '💼 工作面试 (Job Interview)',
        difficulty: 'intermediate',
        partnerRole: 'Interviewer / 面试官',
        dialogues: [
            {
                id: 0,
                speaker: 'Interviewer',
                text: 'Good morning! Thank you for coming in today. Please have a seat. How are you doing?',
                branches: [
                    { keywords: ['good', 'great', 'fine', 'well', 'nervous', 'excited', 'thank'], next: 1 },
                    { default: true, next: 1 }
                ]
            },
            {
                id: 1,
                speaker: 'Interviewer',
                text: 'So, tell me a little bit about yourself and why you\'re interested in this position.',
                branches: [
                    { keywords: ['experience', 'worked', 'job', 'years', 'background', 'studied', 'graduated', 'university', 'college', 'degree', 'skill'], next: 2 },
                    { default: true, next: 2 }
                ]
            },
            {
                id: 2,
                speaker: 'Interviewer',
                text: 'That\'s interesting! And what would you say are your greatest strengths that make you a good fit for this role?',
                branches: [
                    { keywords: ['team', 'teamwork', 'collaborate', 'communication'], next: 3 },
                    { keywords: ['problem', 'solve', 'solution', 'analytical'], next: 3 },
                    { keywords: ['learn', 'quick', 'adapt', 'flexible'], next: 3 },
                    { keywords: ['leader', 'leadership', 'manage', 'organize'], next: 3 },
                    { keywords: ['hard work', 'dedicated', 'hardworking', 'passion'], next: 3 },
                    { keywords: ['creative', 'innovate', 'idea', 'design'], next: 3 },
                    { default: true, next: 3 }
                ]
            },
            {
                id: 3,
                speaker: 'Interviewer',
                text: 'Great. Now, everyone has areas where they can improve. Can you tell me about a weakness you\'ve been working on?',
                branches: [
                    { keywords: ['perfectionist', 'perfect', 'detail'], next: 4 },
                    { keywords: ['public speaking', 'presentation', 'speaking'], next: 4 },
                    { keywords: ['delegat', 'trust', 'control'], next: 4 },
                    { keywords: ['patience', 'rush', 'hurry'], next: 4 },
                    { keywords: ['no', 'organization', 'time management'], next: 4 },
                    { default: true, next: 4 }
                ]
            },
            {
                id: 4,
                speaker: 'Interviewer',
                text: 'I appreciate your honesty. Let me ask you — where do you see yourself professionally in five years?',
                branches: [
                    { keywords: ['grow', 'growth', 'advance', 'promote', 'senior'], next: 5 },
                    { keywords: ['learn', 'skill', 'develop', 'expert', 'master'], next: 5 },
                    { keywords: ['lead', 'manager', 'leader', 'team lead'], next: 5 },
                    { keywords: ['company', 'here', 'this company', 'long term'], next: 5 },
                    { keywords: ['startup', 'own business', 'entrepreneur'], next: 5 },
                    { default: true, next: 5 }
                ]
            },
            {
                id: 5,
                speaker: 'Interviewer',
                text: 'That\'s a great vision. Now, can you describe a challenging situation you faced at work and how you handled it?',
                branches: [
                    { keywords: ['deadline', 'tight', 'pressure', 'time'], next: 6 },
                    { keywords: ['conflict', 'disagree', 'argument', 'colleague'], next: 6 },
                    { keywords: ['mistake', 'error', 'wrong', 'fail', 'failure'], next: 6 },
                    { keywords: ['difficult', 'customer', 'client', 'angry'], next: 6 },
                    { keywords: ['project', 'complex', 'big', 'large'], next: 6 },
                    { default: true, next: 6 }
                ]
            },
            {
                id: 6,
                speaker: 'Interviewer',
                text: 'Very impressive way of handling that. Do you have any questions for me about the role or the company?',
                branches: [
                    { keywords: ['salary', 'pay', 'compensation', 'benefit'], next: 7 },
                    { keywords: ['team', 'colleague', 'culture', 'environment'], next: 7 },
                    { keywords: ['training', 'learn', 'development', 'growth'], next: 7 },
                    { keywords: ['hours', 'schedule', 'remote', 'work from home', 'hybrid'], next: 7 },
                    { keywords: ['next step', 'process', 'timeline', 'when hear'], next: 7 },
                    { keywords: ['no', 'nothing', 'covered', 'answered'], next: 7 },
                    { default: true, next: 7 }
                ]
            },
            {
                id: 7,
                speaker: 'Interviewer',
                text: 'Thank you for those thoughtful questions. I think we\'ve covered everything. We\'ll be reviewing all candidates this week and you should hear from us by Friday. It was a pleasure meeting you! Do you have any final thoughts?',
                branches: [
                    { keywords: ['thank', 'pleasure', 'appreciate', 'opportunity', 'look forward', 'excited', 'hope'], next: 8 },
                    { default: true, next: 8 }
                ]
            },
            {
                id: 8,
                speaker: 'Interviewer',
                text: 'Thank you again for your time. We\'ll be in touch soon. Have a great rest of your day! 👋',
                branches: [
                    { default: true, next: 15 }
                ]
            },
            {
                id: 15,
                speaker: 'System',
                text: '🎉 对话结束！你完成了工作面试场景。面试是英语口语中非常重要的应用场景，多加练习会让你更自信！',
                branches: []
            }
        ]
    },

    // ============================================================
    // Scenario 5: Shopping
    // ============================================================
    {
        id: 'shopping',
        title: '🛍️ 购物 (Shopping)',
        difficulty: 'beginner',
        partnerRole: 'Shop Assistant / 店员',
        dialogues: [
            {
                id: 0,
                speaker: 'Assistant',
                text: 'Hello! Welcome to our store. Are you looking for anything in particular today, or just browsing?',
                branches: [
                    { keywords: ['looking', 'searching', 'need', 'want', 'find'], next: 1 },
                    { keywords: ['browse', 'just looking', 'looking around', 'window shopping'], next: 2 },
                    { keywords: ['help', 'question', 'ask'], next: 3 },
                    { default: true, next: 2 }
                ]
            },
            {
                id: 1,
                speaker: 'Assistant',
                text: 'Sure! What kind of item are you looking for? We have clothing, shoes, accessories, and more.',
                branches: [
                    { keywords: ['shirt', 't-shirt', 'top', 'blouse'], next: 4 },
                    { keywords: ['pants', 'jeans', 'trousers'], next: 5 },
                    { keywords: ['dress', 'skirt'], next: 6 },
                    { keywords: ['shoes', 'sneakers', 'boots'], next: 7 },
                    { keywords: ['jacket', 'coat', 'sweater', 'hoodie'], next: 8 },
                    { keywords: ['bag', 'purse', 'wallet'], next: 9 },
                    { keywords: ['gift', 'present', 'for someone'], next: 10 },
                    { default: true, next: 3 }
                ]
            },
            {
                id: 2,
                speaker: 'Assistant',
                text: 'Take your time! If you need any help, just let me know. I\'ll be right here. We also have a sale section at the back of the store with items up to 50% off!',
                branches: [
                    { keywords: ['sale', 'discount', 'off', 'cheap', 'deal'], next: 11 },
                    { keywords: ['thank', 'thanks', 'ok'], next: 2 },
                    { keywords: ['help', 'find', 'looking', 'question'], next: 1 },
                    { keywords: ['size', 'fit'], next: 12 },
                    { default: true, next: 2 }
                ]
            },
            {
                id: 3,
                speaker: 'Assistant',
                text: 'Of course! What would you like to know?',
                branches: [
                    { keywords: ['price', 'cost', 'how much', 'expensive'], next: 13 },
                    { keywords: ['size', 'fit', 'medium', 'large', 'small'], next: 12 },
                    { keywords: ['color', 'black', 'white', 'blue', 'red'], next: 14 },
                    { keywords: ['return', 'refund', 'exchange', 'policy'], next: 15 },
                    { keywords: ['try on', 'fitting room', 'change'], next: 16 },
                    { default: true, next: 13 }
                ]
            },
            {
                id: 4,
                speaker: 'Assistant',
                text: 'Our shirts and tops are right over here. We have a variety of styles and colors. What size are you looking for — small, medium, large, or extra large?',
                branches: [
                    { keywords: ['small', 's'], next: 14 },
                    { keywords: ['medium', 'm'], next: 14 },
                    { keywords: ['large', 'l'], next: 14 },
                    { keywords: ['extra large', 'xl'], next: 14 },
                    { default: true, next: 14 }
                ]
            },
            {
                id: 5,
                speaker: 'Assistant',
                text: 'Our jeans and pants section is on the left. We carry slim fit, regular fit, and relaxed fit styles. Do you know your size?',
                branches: [
                    { keywords: ['yes', 'know', 'size'], next: 14 },
                    { keywords: ['no', 'not sure', 'measure'], next: 12 },
                    { default: true, next: 12 }
                ]
            },
            {
                id: 6,
                speaker: 'Assistant',
                text: 'We have a beautiful selection of dresses and skirts right this way. Are you shopping for a special occasion or everyday wear?',
                branches: [
                    { keywords: ['special', 'occasion', 'party', 'wedding', 'formal'], next: 14 },
                    { keywords: ['everyday', 'casual', 'daily', 'work'], next: 14 },
                    { default: true, next: 14 }
                ]
            },
            {
                id: 7,
                speaker: 'Assistant',
                text: 'Our shoe department is on the second floor. We have athletic shoes, casual sneakers, boots, and formal shoes. What style are you interested in?',
                branches: [
                    { keywords: ['athletic', 'running', 'sport', 'gym'], next: 14 },
                    { keywords: ['casual', 'sneaker', 'everyday'], next: 14 },
                    { keywords: ['boot', 'winter'], next: 14 },
                    { keywords: ['formal', 'dress shoe', 'leather'], next: 14 },
                    { default: true, next: 14 }
                ]
            },
            {
                id: 8,
                speaker: 'Assistant',
                text: 'Great choice — it\'s getting chilly outside! Our jackets and coats are on the rack by the window. We have light jackets, winter coats, and sweaters in various materials. Let me know if you want to try anything on.',
                branches: [
                    { keywords: ['try on', 'fitting'], next: 16 },
                    { keywords: ['warm', 'winter', 'heavy'], next: 14 },
                    { keywords: ['light', 'thin', 'spring'], next: 14 },
                    { default: true, next: 14 }
                ]
            },
            {
                id: 9,
                speaker: 'Assistant',
                text: 'Our bags and accessories are in the corner section. We have leather handbags, backpacks, wallets, and belts. They make great gifts too!',
                branches: [
                    { keywords: ['leather', 'genuine'], next: 14 },
                    { keywords: ['backpack', 'bag'], next: 14 },
                    { keywords: ['wallet'], next: 14 },
                    { keywords: ['gift'], next: 10 },
                    { default: true, next: 14 }
                ]
            },
            {
                id: 10,
                speaker: 'Assistant',
                text: 'A gift! How lovely. Who are you shopping for, and what\'s the occasion? I can help you pick something perfect.',
                branches: [
                    { keywords: ['birthday'], next: 14 },
                    { keywords: ['anniversary'], next: 14 },
                    { keywords: ['mother', 'mom', 'father', 'dad', 'friend', 'girlfriend', 'boyfriend', 'wife', 'husband'], next: 14 },
                    { default: true, next: 14 }
                ]
            },
            {
                id: 11,
                speaker: 'Assistant',
                text: 'Yes! All items with a red tag are on sale — 30% to 50% off. It\'s a great time to grab a bargain. Let me know if you find anything you like!',
                branches: [
                    { keywords: ['thank', 'great', 'awesome'], next: 2 },
                    { keywords: ['try on', 'fitting'], next: 16 },
                    { default: true, next: 2 }
                ]
            },
            {
                id: 12,
                speaker: 'Assistant',
                text: 'Let me help you find the right size. What size do you normally wear? If you\'re not sure, I can grab a measuring tape and we can figure it out together.',
                branches: [
                    { keywords: ['small', 's'], next: 14 },
                    { keywords: ['medium', 'm'], next: 14 },
                    { keywords: ['large', 'l'], next: 14 },
                    { keywords: ['measure', 'tape', 'yes please'], next: 14 },
                    { default: true, next: 14 }
                ]
            },
            {
                id: 13,
                speaker: 'Assistant',
                text: 'Let me check the price for you... This item is $49.99, and right now we actually have a promotion — buy one get one 20% off. Pretty good deal!',
                branches: [
                    { keywords: ['expensive', 'too much', 'over budget'], next: 11 },
                    { keywords: ['good', 'reasonable', 'fair', 'deal', 'ok'], next: 16 },
                    { keywords: ['cheap', 'affordable'], next: 16 },
                    { keywords: ['try on', 'fitting'], next: 16 },
                    { default: true, next: 16 }
                ]
            },
            {
                id: 14,
                speaker: 'Assistant',
                text: 'Let me show you what we have. Here are a few options I think you\'ll like. Would you like to try any of these on?',
                branches: [
                    { keywords: ['yes', 'try', 'try on', 'fitting'], next: 16 },
                    { keywords: ['no', 'not sure', 'maybe', 'look'], next: 14 },
                    { keywords: ['like', 'this one', 'that one'], next: 16 },
                    { default: true, next: 16 }
                ]
            },
            {
                id: 15,
                speaker: 'Assistant',
                text: 'Our return policy is very flexible. You can return or exchange any item within 30 days, as long as you have the receipt and the tags are still attached. For sale items, it\'s a 14-day return window.',
                branches: [
                    { keywords: ['thank', 'good', 'great'], next: 3 },
                    { keywords: ['try on', 'fitting'], next: 16 },
                    { keywords: ['buy', 'purchase', 'take'], next: 16 },
                    { default: true, next: 16 }
                ]
            },
            {
                id: 16,
                speaker: 'Assistant',
                text: 'The fitting rooms are right at the back. Take your time trying things on, and if you need a different size or color, just give me a shout! 😊',
                branches: [
                    { keywords: ['thank', 'thanks', 'will do'], next: 17 },
                    { default: true, next: 17 }
                ]
            },
            {
                id: 17,
                speaker: 'System',
                text: '🎉 对话结束！你完成了购物场景。购物是出国旅行必备的英语技能，多练几次会更流利哦！',
                branches: []
            }
        ]
    },

    // ============================================================
    // Scenario 6: Making Friends (Small Talk)
    // ============================================================
    {
        id: 'smalltalk',
        title: '☕ 社交闲聊 (Small Talk & Making Friends)',
        difficulty: 'intermediate',
        partnerRole: 'New Friend / 新朋友',
        dialogues: [
            {
                id: 0,
                speaker: 'Friend',
                text: 'Hey! I don\'t think we\'ve met before. I\'m Alex. Nice to meet you!',
                branches: [
                    { default: true, next: 1 }
                ]
            },
            {
                id: 1,
                speaker: 'Friend',
                text: 'So, are you new to this city, or have you been here for a while?',
                branches: [
                    { keywords: ['new', 'just moved', 'recently', 'first time'], next: 2 },
                    { keywords: ['been here', 'long time', 'years', 'grew up', 'born', 'local'], next: 3 },
                    { keywords: ['visit', 'travel', 'tourist', 'vacation', 'holiday'], next: 4 },
                    { default: true, next: 2 }
                ]
            },
            {
                id: 2,
                speaker: 'Friend',
                text: 'Welcome to the city then! How are you finding it so far? Have you had a chance to explore much?',
                branches: [
                    { keywords: ['love', 'great', 'amazing', 'beautiful', 'nice', 'good'], next: 5 },
                    { keywords: ['ok', 'alright', 'so far', 'getting used'], next: 5 },
                    { keywords: ['difficult', 'hard', 'confusing', 'lost'], next: 5 },
                    { keywords: ['not yet', 'haven\'t', 'busy', 'work'], next: 5 },
                    { default: true, next: 5 }
                ]
            },
            {
                id: 3,
                speaker: 'Friend',
                text: 'Oh cool, a local! Then you probably know all the best spots. What\'s your favorite thing about living here?',
                branches: [
                    { keywords: ['food', 'restaurant', 'eat', 'cuisine'], next: 5 },
                    { keywords: ['park', 'nature', 'outdoor', 'green'], next: 5 },
                    { keywords: ['people', 'friendly', 'community'], next: 5 },
                    { keywords: ['weather', 'climate', 'sun'], next: 5 },
                    { keywords: ['nightlife', 'bar', 'club', 'entertainment'], next: 5 },
                    { default: true, next: 5 }
                ]
            },
            {
                id: 4,
                speaker: 'Friend',
                text: 'That\'s exciting! How long are you visiting for? And where are you visiting from?',
                branches: [
                    { keywords: ['china', 'beijing', 'shanghai', 'chinese'], next: 5 },
                    { keywords: ['japan', 'korea', 'asia'], next: 5 },
                    { keywords: ['europe', 'uk', 'france', 'germany'], next: 5 },
                    { keywords: ['week', 'days', 'month'], next: 5 },
                    { default: true, next: 5 }
                ]
            },
            {
                id: 5,
                speaker: 'Friend',
                text: 'That\'s really interesting! So what kind of things do you like to do in your free time? Any hobbies or interests?',
                branches: [
                    { keywords: ['movie', 'film', 'tv', 'netflix', 'watch'], next: 6 },
                    { keywords: ['music', 'song', 'sing', 'instrument', 'guitar', 'piano', 'play'], next: 6 },
                    { keywords: ['sport', 'soccer', 'basketball', 'tennis', 'swim', 'run', 'exercise', 'gym', 'fitness'], next: 6 },
                    { keywords: ['read', 'book', 'novel', 'reading'], next: 6 },
                    { keywords: ['game', 'video game', 'gaming', 'play game'], next: 6 },
                    { keywords: ['cook', 'cooking', 'bake', 'baking', 'food'], next: 6 },
                    { keywords: ['travel', 'traveling', 'trip', 'explore'], next: 6 },
                    { keywords: ['photo', 'photography', 'picture'], next: 6 },
                    { keywords: ['hike', 'hiking', 'outdoor', 'nature', 'camp'], next: 6 },
                    { default: true, next: 6 }
                ]
            },
            {
                id: 6,
                speaker: 'Friend',
                text: 'No way, me too! We should totally do that together sometime. Hey, I was actually about to grab a coffee at the café across the street — would you like to join me?',
                branches: [
                    { keywords: ['yes', 'sure', 'love to', 'sounds good', 'great', 'absolutely', 'definitely', 'of course'], next: 7 },
                    { keywords: ['no', 'sorry', 'busy', 'can\'t', 'maybe later', 'another time', 'rain check'], next: 8 },
                    { keywords: ['now', 'right now', 'let\'s go'], next: 7 },
                    { default: true, next: 7 }
                ]
            },
            {
                id: 7,
                speaker: 'Friend',
                text: 'Awesome! Let\'s go. They make the best lattes here. So tell me more about yourself — what do you do for work or study?',
                branches: [
                    { keywords: ['student', 'study', 'university', 'college', 'school', 'major'], next: 9 },
                    { keywords: ['work', 'job', 'company', 'engineer', 'teacher', 'design', 'business', 'marketing', 'software', 'developer'], next: 9 },
                    { keywords: ['freelance', 'self employed', 'own business'], next: 9 },
                    { default: true, next: 9 }
                ]
            },
            {
                id: 8,
                speaker: 'Friend',
                text: 'No worries at all! Maybe another time. Here, let me give you my number — text me when you\'re free and we can meet up!',
                branches: [
                    { keywords: ['sure', 'great', 'thanks', 'yes', 'sounds good', 'will do'], next: 15 },
                    { default: true, next: 15 }
                ]
            },
            {
                id: 9,
                speaker: 'Friend',
                text: 'That\'s really cool! Well, I\'m really glad we met. This city can feel a bit lonely sometimes, but meeting new people makes all the difference. We should definitely stay in touch!',
                branches: [
                    { keywords: ['yes', 'agree', 'definitely', 'absolutely', 'sure'], next: 10 },
                    { keywords: ['contact', 'phone', 'number', 'wechat', 'instagram', 'social', 'media'], next: 10 },
                    { default: true, next: 10 }
                ]
            },
            {
                id: 10,
                speaker: 'Friend',
                text: 'Great! Let me give you my contact info. Feel free to reach out anytime — I\'m always happy to show new friends around the city. It was really nice meeting you! 😊',
                branches: [
                    { default: true, next: 15 }
                ]
            },
            {
                id: 15,
                speaker: 'System',
                text: '🎉 对话结束！你完成了社交闲聊场景。Small talk 是英语国家社交的重要技能，多练习会让你更自然地交流！',
                branches: []
            }
        ]
    }
];
