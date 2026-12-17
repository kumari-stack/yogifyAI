import { useEffect, useState } from "react";

const API_URL =
    import.meta.env.VITE_API_URL || "https://yogifyai.onrender.com";

function YogaLibrary() {
    const [yogaPoses, setYogaPoses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [difficulty, setDifficulty] = useState("");

    const [category, setCategory] = useState("");

const categories = [
    "All Categories",
    "Warm Up",
    "Standing",
    "Balancing",
    "Backbend",
    "Seated Forward Bend",
    "Twist",
    "Inversion",
    "Seated Meditative",
    "Restorative",
    "Mind Relaxation",
];

const filteredPoses = category
    ? yogaPoses.filter((pose) => pose.category === category)
    : yogaPoses;

    useEffect(() => {
        const fetchYogaPoses = async () => {
            setLoading(true);
            setError("");

            try {
                const hasFilters = search.trim() || difficulty;

                const url = hasFilters
                    ? `${API_URL}/api/yoga/search?search=${encodeURIComponent(search)}&difficulty=${encodeURIComponent(difficulty)}`
                    : `${API_URL}/api/yoga`;

                const response = await fetch(url);
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Yoga poses load nahi ho paaye."
                    );
                }

                setYogaPoses(data.yogaPoses || []);
            } catch (err) {
                setError(err.message || "Backend se connect nahi ho paaya.");
            } finally {
                setLoading(false);
            }
        };

        fetchYogaPoses();
    }, [search, difficulty]);

    return (
        <main className="min-h-screen bg-[#f8faf7] px-4 py-10 sm:px-8">
            <div className="mx-auto max-w-7xl">
                <section className="rounded-3xl bg-gradient-to-r from-[#244b36] to-[#527b56] p-6 text-white sm:p-10">
                    <p className="text-sm font-semibold uppercase tracking-widest text-[#d3e5ca]">
                        Explore and learn
                    </p>

                    <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
                        Yoga Pose Library
                    </h1>

                    <p className="mt-4 max-w-2xl leading-7 text-[#e0ebdc]">
                        Explore poses, their benefits, and practice guidance at
                        your own pace.
                    </p>
                </section>

             {/* Search and difficulty filter */}
<div className="mt-8 grid gap-4 sm:grid-cols-2">
    <input
        type="text"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search yoga poses..."
        className="w-full rounded-xl border border-[#dce5d9] bg-white px-4 py-3 outline-none focus:border-[#527b56]"
    />

    <select
        value={difficulty}
        onChange={(event) => setDifficulty(event.target.value)}
        className="w-full rounded-xl border border-[#dce5d9] bg-white px-4 py-3 outline-none focus:border-[#527b56]"
    >
        <option value="">All difficulty levels</option>
        <option value="Beginner">Beginner</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Advanced">Advanced</option>
    </select>

    <select
        value={category}
        onChange={(event) => setCategory(event.target.value)}
        className="w-full rounded-xl border border-[#dce5d9] bg-white px-4 py-3 outline-none focus:border-[#527b56]"
    >
        <option value="">All Categories</option>
        {categories.slice(1).map((item) => (
            <option key={item} value={item}>
                {item}
            </option>
        ))}
    </select>
</div>

                {loading && (
                    <p className="mt-8 text-center text-[#718075]">
                        Loading yoga poses...
                    </p>
                )}

                {error && (
                    <p className="mt-8 rounded-xl bg-red-50 p-4 text-red-700">
                        {error}
                    </p>
                )}

                {!loading && !error && yogaPoses.length === 0 && (
                    <p className="mt-8 rounded-xl bg-white p-6 text-center text-[#718075]">
                        No matching Yoga found.
                    </p>
                )}

               {!loading && !error && filteredPoses.length > 0 && (
                    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                       {filteredPoses.map((pose) => (
                            <article
                                key={pose._id}
                                className="overflow-hidden rounded-3xl border border-[#e4eae2] bg-white transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                {pose.imageUrl ? (
                                    <img
                                        src={pose.imageUrl}
                                        alt={pose.poseName}
                                       className="h-64 w-full object-contain bg-[#f8faf7] p-2"
                                    />
                                ) : (
                                    <div className="flex h-52 items-center justify-center bg-[#edf4e9] text-6xl">
                                        🧘
                                    </div>
                                )}

                                <div className="p-6">
                                    <div className="flex flex-wrap items-center gap-2">
                                        {pose.difficulty && (
                                            <span className="rounded-full bg-[#edf4e9] px-3 py-1 text-xs font-semibold text-[#315b45]">
                                                {pose.difficulty}
                                            </span>
                                        )}

                                        {pose.duration && (
                                            <span className="text-xs text-[#718075]">
                                                {pose.duration} min
                                            </span>
                                        )}
                                    </div>

                                    <h2 className="mt-4 text-xl font-bold">
                                        {pose.poseName}
                                    </h2>

                                    <p className="mt-3 leading-7 text-[#718075]">
                                        {pose.description}
                                    </p>

                                    {pose.benefits?.length > 0 && (
                                        <div className="mt-4">
                                            <h3 className="text-sm font-semibold text-[#315b45]">
                                                Benefits
                                            </h3>

                                            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#718075]">
                                                {pose.benefits.map((benefit, index) => (
                                                    <li key={index}>{benefit}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}

export default YogaLibrary;