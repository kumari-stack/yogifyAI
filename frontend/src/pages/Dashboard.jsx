function Dashboard({ userName, onLogout, onNavigate }) {
    const dashboardItems = [
        {
            icon: "🧘",
            title: "Yoga Pose Library",
            description: "Explore yoga poses and learn how to practice them.",
            label: "Explore poses",
            page: "yoga",
        },
        {
            icon: "✨",
            title: "Personalized Routine",
            description: "Discover routines based on your wellness goals.",
            label: "View routines",
            page: "routine",
        },
        {
            icon: "📈",
            title: "Progress Tracking",
            description: "Keep track of your yoga practice sessions.",
            label: "Track progress",
            page: "progress",
        },
        {
            icon: "💬",
            title: "Yoga Assistant",
            description: "Chat with Yogify AI about yoga and general wellness.",
            label: "Ask assistant",
            page: "chat",
        },
       {
    icon: "📖",
    title: "Wellness Guide",
    description: "Explore helpful wellness tips and guidance.",
    label: "Read guide",
    page: "wellness",
},

{
    icon: "🤖",
    title: "AI Yoga Pose Detection",
    description: "Practice yoga with AI-powered pose detection and feedback.",
    label: "Start Detection",
    page: "ai-detection",
},

    ];

    return (
        <main className="min-h-screen bg-[#f8faf7] px-4 py-10 sm:px-8">
            <div className="mx-auto max-w-7xl">
                <section className="rounded-3xl bg-gradient-to-r from-[#244b36] to-[#527b56] p-6 text-white sm:p-10">
                    <p className="text-sm font-medium text-[#d3e5ca]">
                        YOUR PERSONAL WELLNESS SPACE
                    </p>

                    <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
                        Welcome{userName ? `, ${userName}` : " to YogifyAI"}!
                    </h1>

                    <p className="mt-4 max-w-2xl leading-7 text-[#e0ebdc]">
                        Your yoga journey starts here. Explore poses, discover
                        routines, and keep building your practice at your own pace.
                    </p>
                </section>

                <section className="mt-10">
                    <h2 className="text-2xl font-bold">
                        Your wellness toolkit
                    </h2>

                    <p className="mt-2 text-[#718075]">
                        Choose a section to get started.
                    </p>

                    <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {dashboardItems.map((item) => (
                            <article
                                key={item.title}
                                className="rounded-3xl border border-[#e4eae2] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf4e9] text-3xl">
                                    {item.icon}
                                </div>

                                <h3 className="mt-5 text-xl font-bold">
                                    {item.title}
                                </h3>

                                <p className="mt-3 min-h-14 leading-7 text-[#718075]">
                                    {item.description}
                                </p>

                                <button
                                    type="button"
                                    disabled={!item.page}
                                    onClick={() => {
                                        if (item.page) {
                                            onNavigate(item.page);
                                        }
                                    }}
                                    className={`mt-5 rounded-full px-5 py-2.5 text-sm font-semibold ${
                                        item.page
                                            ? "bg-[#315b45] text-white hover:bg-[#244b36]"
                                            : "cursor-not-allowed bg-[#edf3e9] text-[#315b45] opacity-70"
                                    }`}
                                >
                                    {item.label}
                                    {!item.page && " — coming soon"}
                                </button>
                            </article>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
}

export default Dashboard;