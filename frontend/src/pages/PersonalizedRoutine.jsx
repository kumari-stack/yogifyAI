import { useEffect, useState } from "react";

const API_URL =
    import.meta.env.VITE_API_URL || "https://yogifyai.onrender.com";


function PersonalizedRoutine() {
   
    const [yogaPoses, setYogaPoses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchRoutine = async () => {
            setLoading(true);
            setError("");
            setYogaPoses([]);

            try {
                const response = await fetch(
                    `${API_URL}/api/yoga`
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Routine load nahi ho paayi.");
                }

                setYogaPoses(data.yogaPoses || []);
            } catch (err) {
                setError(err.message || "Backend se connect nahi ho paaya.");
            } finally {
                setLoading(false);
            }
        };

        fetchRoutine();
    }, []);

    return (
        <main className="min-h-screen bg-[#f8faf7] px-4 py-10 sm:px-8">
            <div className="mx-auto max-w-7xl">
                <section className="rounded-3xl bg-gradient-to-r from-[#244b36] to-[#527b56] p-6 text-white sm:p-10">
                    <p className="text-sm font-semibold uppercase tracking-widest text-[#d3e5ca]">
                        Your yoga journey
                    </p>

                    <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
                        Personalized Routine
                    </h1>

                    <p className="mt-4 max-w-2xl leading-7 text-[#e0ebdc]">
                       Explore our complete collection of yoga poses and discover your next practice.
                    </p>
                </section>



             



                {loading && (
                    <p className="mt-8 text-center text-[#718075]">
                        Loading your routine...
                    </p>
                )}

                {error && (
                    <p className="mt-8 rounded-xl bg-red-50 p-4 text-red-700">
                        {error}
                    </p>
                )}

                {!loading && !error && yogaPoses.length === 0 && (
                    <p className="mt-8 rounded-xl bg-white p-6 text-center text-[#718075]">
                        No yoga poses are available at the moment.
                    </p>
                )}

                {!loading && !error && yogaPoses.length > 0 && (
                    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {yogaPoses.map((pose) => (
                            <article
                                key={pose._id}
                                className="overflow-hidden rounded-3xl border border-[#e4eae2] bg-white transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                {pose.imageUrl ? (
                                    <img
                                        src={pose.imageUrl}
                                        alt={pose.poseName}
                                        className="h-56 w-full object-contain bg-[#edf4e9] p-2"
                                    />
                                ) : (
                                    <div className="flex h-52 items-center justify-center bg-[#edf4e9] text-6xl">
                                        🧘
                                    </div>
                                )}

                                <div className="p-6">
                                    <h2 className="text-xl font-bold">
                                        {pose.poseName}
                                    </h2>

                                    {pose.difficulty && (
                                        <span className="mt-3 inline-block rounded-full bg-[#edf4e9] px-3 py-1 text-xs font-semibold text-[#315b45]">
                                            {pose.difficulty}
                                        </span>
                                    )}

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

export default PersonalizedRoutine;