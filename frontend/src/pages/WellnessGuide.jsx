function WellnessGuide() {
    const wellnessTips = [
        {
            icon: "🧘",
            title: "Yoga Advantages",
            description:
                "Yoga combines gentle movement, breathing, and relaxation. Practicing yoga regularly may help support flexibility, balance, body awareness, and relaxation. Choose beginner-friendly poses that feel comfortable, and stop if you experience pain or discomfort."
        },
        {
            icon: "💧",
            title: "Stay Hydrated",
            description:
                "Build a healthy hydration habit by drinking water regularly throughout the day. Keep water nearby and take breaks to drink when you feel thirsty. Your hydration needs may vary depending on your activity and the weather."
        },
        {
            icon: "😴",
            title: "Healthy Sleep",
            description:
                "Support your sleep by keeping a regular bedtime and wake-up routine. Make your sleeping space comfortable and allow yourself enough time to rest. A calming activity before bed may help you wind down."
        },
        {
            icon: "🌿",
            title: "Relax Your Mind",
            description:
                "Make a little space in your day to relax. You could sit quietly, listen to calming music, or focus on comfortable, natural breathing. Choose a simple activity that helps you take a break from daily distractions."
        },
        {
            icon: "🚶",
            title: "Stay Active",
            description:
                "Include enjoyable movement in your everyday routine. Take a short walk, stretch gently, dance, or try an activity you like. Regular movement breaks can help you feel more refreshed."
        },
        {
            icon: "🌱",
            title: "Healthy Habits Checklist",
            description:
                "Build your own daily wellness routine and keep track of habits you complete. You might include drinking water, taking a movement break, or making time to relax. Use the checklist as a gentle reminder, not a source of pressure."
        },
        {
            icon: "🌬️",
            title: "Breathing Exercise",
            description:
                "Take a short pause and notice your breathing. Breathe comfortably and naturally, without forcing deep breaths. You can stop whenever you want and return to your day at your own pace."
        },
        {
            icon: "🧠",
            title: "Mindfulness Tips",
            description:
                "Practice noticing the present moment through small activities. Pay attention to the sounds around you, enjoy a quiet pause, or focus on one task at a time. These activities can help you become more aware of your surroundings."
        },
        {
            icon: "🧘‍♀️",
            title: "Yoga for Wellness",
            description:
                "Explore beginner-friendly yoga poses that encourage gentle movement, balance, and relaxation. Learn each pose at a comfortable pace and avoid pushing your body beyond what feels right."
        },
        {
            icon: "☀️",
            title: "Daily Wellness Quote",
            description:
                "Find inspiration in a positive wellness quote. Let it remind you to be patient with yourself, appreciate small steps, and make time for your well-being."
        },
        {
            icon: "🗂️",
            title: "Wellness Categories",
            description:
                "Explore topics based on what you want to focus on today. Choose categories such as Relaxation, Sleep, Hydration, or Fitness to find related tips and activities."
        },
        {
            icon: "😊",
            title: "Mood Check-In",
            description:
                "Take a moment to notice how you are feeling today. Choose a mood such as happy, calm, tired, or stressed. Checking in with yourself can help you become more aware of your feelings."
        },
        {
            icon: "🎯",
            title: "Daily Wellness Challenge",
            description:
                "Try a small wellness challenge, such as taking a short walk, stretching, or spending a few quiet minutes away from screens. Choose challenges that feel simple and achievable for you."
        },
        {
            icon: "🛁",
            title: "Self-Care Ideas",
            description:
                "Make time for activities that help you recharge. You might listen to music, enjoy a hobby, spend time outdoors, or take a relaxing break. Choose what feels enjoyable and comfortable."
        },
        {
            icon: "🌙",
            title: "Sleep Routine Builder",
            description:
                "Create a relaxing bedtime routine with simple activities such as preparing for the next day, reducing screen time before bed, and keeping your sleeping space comfortable."
        },
        {
            icon: "🚰",
            title: "Hydration Tracker",
            description:
                "Keep track of your water breaks throughout the day with a simple checklist or progress indicator. Use it as a reminder to pay attention to your hydration needs."
        },
        {
            icon: "🕯️",
            title: "Relaxation Corner",
            description:
                "Take a break from daily tasks with calming activities. This could include peaceful sounds, a short relaxation prompt, or a few quiet moments to unwind."
        },
        {
            icon: "📚",
            title: "Focus and Productivity Tips",
            description:
                "Make tasks easier to manage by breaking them into smaller steps. Try taking short breaks and reducing distractions. Find a routine that supports your focus without creating extra pressure."
        },
        {
            icon: "📱",
            title: "Healthy Screen-Time Habits",
            description:
                "Create a balanced relationship with screens by taking regular breaks, stretching, and making time for offline activities. Small changes can make screen use more comfortable and intentional."
        },
        {
            icon: "📔",
            title: "Gratitude Journal",
            description:
                "Write down one or two things you appreciated today, such as a kind conversation, a small achievement, or a pleasant moment. You can revisit your entries whenever you want to reflect."
        },
        {
            icon: "📈",
            title: "Wellness Progress",
            description:
                "Review the habits and activities you have completed during the week. Notice your progress and celebrate your efforts without comparing yourself with anyone else."
        },
        {
            icon: "🌳",
            title: "Nature and Outdoor Breaks",
            description:
                "Spend a little time outdoors by taking a short walk, sitting in a garden, or noticing the plants and sounds around you. A change of environment can offer a refreshing break."
        },
        {
            icon: "❓",
            title: "Wellness Quiz",
            description:
                "Answer a few light questions about your daily habits and wellness interests. Your choices can help suggest relevant topics, such as relaxation, sleep, movement, or hydration."
        },
        {
            icon: "📝",
            title: "Personal Wellness Goals",
            description:
                "Choose a small wellness goal that matters to you, such as taking movement breaks or making time to relax. Track your progress and adjust your goal whenever needed."
        },
        {
            icon: "✨",
            title: "Healthy Skin Care",
            description:
                "Care for your skin with a gentle and consistent routine. Use a mild cleanser, a moisturizer that suits your skin, and sunscreen when outdoors. Avoid harsh products, and remember that everyone's skin is different."
        },
        {
            icon: "🥗",
            title: "Healthy Eating Habits",
            description:
                "Support your well-being by enjoying a variety of nourishing foods. Include different fruits, vegetables, grains, and protein-rich foods in your meals. Healthy eating is about balance, not strict rules."
        },
        {
            icon: "🪑",
            title: "Healthy Posture and Stretching",
            description:
                "Build comfortable posture habits during study, work, and everyday activities. Support your back, relax your shoulders, and change positions when needed. Take regular movement breaks and stretch gently."
        },
        {
            icon: "📵",
            title: "Digital Detox and Mindful Breaks",
            description:
                "Give yourself time away from screens during the day. Put your phone aside while eating, take a short walk, read, or enjoy a hobby. Choose realistic screen breaks that fit your routine."
        },
        {
            icon: "💚",
            title: "Emotional Well-Being",
            description:
                "Make time to notice and understand your feelings without judging yourself. You can talk with someone you trust, write your thoughts in a journal, or take a quiet break when you need one."
        },
        {
            icon: "🌅",
            title: "Healthy Morning Routine",
            description:
                "Start your day with a few simple habits that help you feel ready. Give yourself time to wake up, enjoy breakfast, and choose a small goal for the day. Make your routine comfortable and realistic."
        },
        {
            icon: "🌆",
            title: "Healthy Evening Routine",
            description:
                "Create a calm evening routine to wind down after a busy day. You could tidy your space, prepare for the next day, enjoy a quiet activity, or reduce screen time before bed if it helps you relax."
        },
        {
            icon: "🌬️",
            title: "Healthy Breathing Habits",
            description:
                "Take a few moments to notice your breathing. Breathe comfortably and naturally, without forcing yourself to take deep breaths. A short breathing pause can help you slow down and refocus."
        },
        {
            icon: "🧼",
            title: "Personal Hygiene",
            description:
                "Practice simple hygiene habits to care for your body and feel comfortable. Wash your hands regularly, keep your body clean, wear clean clothes, and maintain a routine that suits your needs."
        },
        {
            icon: "⏸️",
            title: "Healthy Study Breaks",
            description:
                "Give your mind and body a break during long study sessions. Stand up, stretch gently, walk around, or look away from your screen for a while. Short breaks can help you return with renewed attention."
        },
        {
            icon: "👀",
            title: "Eye Care",
            description:
                "Support your eyes during reading, studying, and screen use by taking regular breaks and looking at something in the distance. Adjust your screen brightness and keep text at a comfortable size."
        },
        {
            icon: "🎵",
            title: "Listening to Music for Relaxation",
            description:
                "Make time for music you enjoy. Calm melodies, favorite songs, or nature sounds can create a pleasant atmosphere while you relax or take a break. Keep the volume at a comfortable level."
        },
        {
            icon: "🌈",
            title: "Healthy Weekend Routine",
            description:
                "Use your weekend to balance rest, enjoyable activities, and tasks you want to complete. Spend time on a hobby or connect with people you care about. Keep your plans flexible and refreshing."
        },
        {
            icon: "💬",
            title: "Positive Self-Talk",
            description:
                "Notice how you speak to yourself when something feels difficult. Try replacing harsh self-criticism with kind and realistic words, such as 'I can take this one step at a time.'"
        },
        {
            icon: "🤝",
            title: "Healthy Boundaries",
            description:
                "Recognize your needs and communicate them respectfully. It is okay to say no when you cannot take on more, ask for personal space, or take time to rest. Healthy boundaries support respectful relationships."
        },
        {
            icon: "⚽",
            title: "Enjoyable Physical Activities",
            description:
                "Explore movement you genuinely enjoy, such as walking, dancing, cycling, playing a sport, or gentle yoga. Choose activities that fit your interests and comfort level."
        },
        {
            icon: "🏆",
            title: "Celebrate Small Achievements",
            description:
                "Notice the small steps you make toward your goals. You might celebrate completing a task, trying a new activity, or remembering to take a break. Recognizing your efforts can help you stay encouraged."
        }
    ];

    return (
        <div className="min-h-screen bg-green-50 px-6 py-10">
            <div className="mx-auto max-w-6xl">
                <h1 className="mb-3 text-3xl font-bold text-green-900">
                    Wellness Guide
                </h1>

                <p className="mb-8 max-w-3xl text-gray-600">
                    Explore practical wellness tips and simple activities to
                    support your everyday well-being. Choose the topics that
                    interest you and build habits at your own pace.
                </p>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {wellnessTips.map((tip, index) => (
                        <div
                            key={index}
                            className="rounded-2xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                        >
                            <div className="mb-3 text-3xl">
                                {tip.icon}
                            </div>

                            <h2 className="mb-3 text-xl font-semibold text-green-900">
                                {index + 1}. {tip.title}
                            </h2>

                            <p className="leading-7 text-gray-600">
                                {tip.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default WellnessGuide;