 import { useEffect, useState, useRef, useCallback } from "react";

function ProgressTracking() {
    const [summary, setSummary] = useState({
        totalSessions: 0,
        totalMinutes: 0,
    });
    const [weeklyProgress, setWeeklyProgress] = useState([]);
    const [history, setHistory] = useState([]);
    const [dailyActivity, setDailyActivity] = useState({
    yogaMinutes: 0,
    appUsageMinutes: 0,
    dailyGoal: 25,
});
    const [loading, setLoading] = useState(true);
    // 🧘 Yoga Practice Timer
const [selectedDuration, setSelectedDuration] = useState(15);
const [remainingSeconds, setRemainingSeconds] = useState(15 * 60);
const [isRunning, setIsRunning] = useState(false);
const [isPaused, setIsPaused] = useState(false);

const timerRef = useRef(null);
const elapsedSecondsRef = useRef(0);
const autoSaveRef = useRef(false);

    const [error, setError] = useState("");



    // 📊 Fetch All Progress Data
const fetchProgress = useCallback(async () => {
    try {
        const token =
            localStorage.getItem("token") ||
            localStorage.getItem("accessToken");

        const API_URL =
            import.meta.env.VITE_API_URL || "https://yogifyai.onrender.com";

        if (!token) {
            setError("Please log in to view your progress.");
            return;
        }

        const headers = {
            Authorization: `Bearer ${token}`,
        };

        const [
            summaryResponse,
            weeklyResponse,
            historyResponse,
            dailyActivityResponse,
        ] = await Promise.all([
            fetch(`${API_URL}/api/progress/summary`, { headers }),
            fetch(`${API_URL}/api/progress/weekly`, { headers }),
            fetch(`${API_URL}/api/progress/my`, { headers }),
            fetch(`${API_URL}/api/daily-activity/today`, { headers }),
        ]);

        const [
            summaryData,
            weeklyData,
            historyData,
            dailyActivityData,
        ] = await Promise.all([
            summaryResponse.json(),
            weeklyResponse.json(),
            historyResponse.json(),
            dailyActivityResponse.json(),
        ]);

        if (
            !summaryResponse.ok ||
            !weeklyResponse.ok ||
            !historyResponse.ok ||
            !dailyActivityResponse.ok
        ) {
            throw new Error("Could not load progress data.");
        }

        // 📊 Daily Activity
        setDailyActivity(
            dailyActivityData.activity || {
                yogaMinutes: 0,
                appUsageMinutes: 0,
                dailyGoal: 25,
            }
        );

        // 📈 Summary
        const summaryResult =
            summaryData.summary || summaryData.data || summaryData;

        setSummary({
            totalSessions: summaryResult.totalSessions ?? 0,
            totalMinutes: summaryResult.totalMinutes ?? 0,
        });

        // 📅 Weekly Progress
        const weeklyResult =
            Array.isArray(weeklyData)
                ? weeklyData
                : weeklyData.weeklyProgress ||
                  weeklyData.weekly ||
                  weeklyData.progress ||
                  weeklyData.data ||
                  [];

        setWeeklyProgress(
            Array.isArray(weeklyResult) ? weeklyResult : []
        );

        // 📖 Practice History
        const historyResult =
            Array.isArray(historyData)
                ? historyData
                : historyData.progress ||
                  historyData.history ||
                  historyData.data ||
                  [];

        setHistory(
            Array.isArray(historyResult) ? historyResult : []
        );

        setError("");

    } catch (err) {
        console.error("Progress tracking error:", err);
        setError(err.message || "Something went wrong.");
    } finally {
        setLoading(false);
    }
}, []);

// 🔄 Fetch Progress When Page Loads
useEffect(() => {
    fetchProgress();
}, [fetchProgress]);





    // ▶️ Start Yoga Timer
// 🧘 Start Yoga Timer
const startTimer = () => {
    setRemainingSeconds(selectedDuration * 60);

    elapsedSecondsRef.current = 0;
    autoSaveRef.current = false;

    setIsPaused(false);
    setIsRunning(true);
};

// ⏸️ Pause Yoga Timer
const pauseTimer = () => {
    setIsPaused(true);
};

// ▶️ Resume Yoga Timer
const resumeTimer = () => {
    setIsPaused(false);
};




// 💾 Save Yoga Practice Progress
const saveYogaProgress = useCallback(async (seconds) => {
    if (seconds < 60 || autoSaveRef.current) return;

    autoSaveRef.current = true;

    try {
        const token =
            localStorage.getItem("token") ||
            localStorage.getItem("accessToken");

        const API_URL =
            import.meta.env.VITE_API_URL || "https://yogifyai.onrender.com";

        const response = await fetch(
            `${API_URL}/api/progress`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    yogaPose: "6b12c390520abca2046cd5c8",
                    duration: Math.floor(seconds / 60),
                }),
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Failed to save yoga progress."
            );
        }

        // 🔄 Refresh All Progress Data
        await fetchProgress();

        alert("Yoga practice saved successfully! 🌿");

    } catch (error) {
        autoSaveRef.current = false;
        alert(error.message);
    }
}, [fetchProgress]);



// ⏹ Stop Yoga Timer
const stopTimer = async () => {
    clearInterval(timerRef.current);

    setIsRunning(false);
    setIsPaused(false);

    const practicedSeconds = elapsedSecondsRef.current;

    // 💾 Save practiced minutes
    await saveYogaProgress(practicedSeconds);

    elapsedSecondsRef.current = 0;
    setRemainingSeconds(selectedDuration * 60);
};
// ⏱️ Format Timer (MM:SS)
const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
        remaining
    ).padStart(2, "0")}`;
};

  // ⏳ Yoga Timer Countdown
useEffect(() => {
    if (!isRunning || isPaused) return;

    timerRef.current = setInterval(() => {
        elapsedSecondsRef.current += 1;

        setRemainingSeconds((previous) =>
            Math.max(previous - 1, 0)
        );
    }, 1000);

    return () => clearInterval(timerRef.current);
}, [isRunning, isPaused]);


// 💾 Automatically Save When Timer Completes
useEffect(() => {
    if (remainingSeconds === 0 && isRunning) {
        clearInterval(timerRef.current);

        setIsRunning(false);

        saveYogaProgress(elapsedSecondsRef.current);

        elapsedSecondsRef.current = 0;
    }
}, [remainingSeconds, isRunning, saveYogaProgress]);



    if (loading) {
        return (
            <div className="min-h-screen bg-[#f8faf7] p-8 text-center">
                Loading your progress...
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-[#f8faf7] p-8 text-center text-red-600">
                {error}
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-[#f8faf7] px-4 py-10 sm:px-8">
            <div className="mx-auto max-w-7xl">
                <h1 className="text-3xl font-bold text-[#244b36]">
                    Progress Tracking
                </h1>

                <p className="mt-2 text-[#718075]">
                    Keep track of your yoga practice and celebrate your progress.
                </p>

                  {/* 🌿 Today's Daily Activity */}
<section className="mt-8 grid gap-5 sm:grid-cols-3">

    {/* 🧘 Yoga Practice */}
    <article className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="text-3xl">🧘</div>

        <p className="mt-4 text-sm font-medium text-[#718075]">
            Today's Yoga Practice
        </p>

        <p className="mt-2 text-3xl font-bold text-[#315b45]">
           {Number(dailyActivity.yogaMinutes.toFixed(1))} min
        </p>
    </article>

    {/* ⏱️ App Usage */}
    <article className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="text-3xl">⏱️</div>

        <p className="mt-4 text-sm font-medium text-[#718075]">
            Active App Usage
        </p>

        <p className="mt-2 text-3xl font-bold text-[#315b45]">
            {dailyActivity.appUsageMinutes} min
        </p>
    </article>

    {/* 🎯 Daily Goal */}
    <article className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="text-3xl">🎯</div>

        <p className="mt-4 text-sm font-medium text-[#718075]">
            Daily Yoga Goal
        </p>

        <p className="mt-2 text-3xl font-bold text-[#315b45]">
            {dailyActivity.dailyGoal} min
        </p>
    </article>

</section>


{/* 🧘 Daily Yoga Practice Timer */}
<section className="mt-8 rounded-3xl bg-white p-6 shadow-sm sm:p-8">

    <div className="text-center">
        <h2 className="text-2xl font-bold text-[#244b36]">
            Daily Yoga Practice
        </h2>

        <p className="mt-2 text-[#718075]">
            Take a peaceful moment for your yoga practice.
        </p>
    </div>

    {/* ⏱️ Duration Selection */}
    <div className="mt-6 flex flex-wrap justify-center gap-3">

        {[1,15, 20, 25, 30].map((minutes) => (
            <button
                key={minutes}
                onClick={() => {
                    setSelectedDuration(minutes);
                    setRemainingSeconds(minutes * 60);
                }}
                disabled={isRunning}
                className={`rounded-xl px-5 py-3 font-semibold transition ${
                    selectedDuration === minutes
                        ? "bg-emerald-600 text-white"
                        : "bg-emerald-50 text-[#315b45] hover:bg-emerald-100"
                } disabled:cursor-not-allowed`}
            >
                {minutes} Min
            </button>
        ))}

    </div>

    {/* 🟢 Circular Timer */}
    <div className="my-8 flex justify-center">

        <div className="flex h-56 w-56 items-center justify-center rounded-full border-[10px] border-emerald-100 bg-emerald-50 shadow-inner">

            <div className="text-center">
                <p className="text-5xl font-bold text-[#315b45]">
                    {formatTime(remainingSeconds)}
                </p>

                <p className="mt-2 text-sm font-medium text-[#718075]">
                    {isRunning
                        ? isPaused
                            ? "Paused"
                            : "Practice Time"
                        : "Ready to Begin"}
                </p>
            </div>

        </div>

    </div>

    {/* 🎮 Timer Buttons */}
    <div className="flex flex-wrap justify-center gap-3">

        {!isRunning && (
            <button
                onClick={startTimer}
                className="rounded-xl bg-emerald-600 px-7 py-3 font-bold text-white shadow-md transition hover:bg-emerald-700"
            >
                ▶ Start
            </button>
        )}

        {isRunning && !isPaused && (
            <button
                onClick={pauseTimer}
                className="rounded-xl bg-amber-500 px-7 py-3 font-bold text-white shadow-md transition hover:bg-amber-600"
            >
                ⏸ Pause
            </button>
        )}

        {isRunning && isPaused && (
            <button
                onClick={resumeTimer}
                className="rounded-xl bg-emerald-600 px-7 py-3 font-bold text-white shadow-md transition hover:bg-emerald-700"
            >
                ▶ Resume
            </button>
        )}

        {isRunning && (
            <button
                onClick={stopTimer}
                className="rounded-xl bg-red-500 px-7 py-3 font-bold text-white shadow-md transition hover:bg-red-600"
            >
                ⏹ Stop
            </button>
        )}

    </div>

</section>



                <section className="mt-8 grid gap-5 sm:grid-cols-2">
                    <article className="rounded-3xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-[#718075]">
                            Total Sessions
                        </p>
                        <p className="mt-3 text-4xl font-bold text-[#315b45]">
                            {summary.totalSessions}
                        </p>
                    </article>

                    <article className="rounded-3xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-[#718075]">
                            Total Practice Minutes
                        </p>
                        <p className="mt-3 text-4xl font-bold text-[#315b45]">
                            {summary.totalMinutes}
                        </p>
                    </article>
                </section>

                <section className="mt-8 rounded-3xl bg-white p-6 shadow-sm">
                    <h2 className="text-xl font-bold text-[#244b36]">
                        This Week
                    </h2>

                    {weeklyProgress.length === 0 ? (
                        <p className="mt-4 text-[#718075]">
                            No weekly progress data yet.
                        </p>
                    ) : (
                        <div className="mt-4 space-y-3">
                            {weeklyProgress.map((item, index) => (
                                <div
                                    key={item._id || item.date || index}
                                    className="flex flex-wrap justify-between gap-2 rounded-2xl bg-[#f4f7f1] p-4"
                                >
                                    <span>
                                        {item.date
                                            ? new Date(
                                                  item.date
                                              ).toLocaleDateString()
                                            : `Day ${index + 1}`}
                                    </span>

                                    <span className="font-semibold text-[#315b45]">
                                        {item.sessions ??
                                            item.totalSessions ??
                                            0}{" "}
                                        sessions ·{" "}
                                        {item.minutes ??
                                            item.totalMinutes ??
                                            0}{" "}
                                        min
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                <section className="mt-8 rounded-3xl bg-white p-6 shadow-sm">
                    <h2 className="text-xl font-bold text-[#244b36]">
                        Practice History
                    </h2>

                    {history.length === 0 ? (
                        <p className="mt-4 text-[#718075]">
                            No practice sessions recorded yet.
                        </p>
                    ) : (
                        <div className="mt-4 space-y-3">
                            {history.map((item, index) => (
                                <div
                                    key={item._id || index}
                                    className="rounded-2xl border border-[#e4eae2] p-4"
                                >
                                    <p className="font-semibold text-[#315b45]">
                                        {item.yogaPose?.poseName ||
                                            "Yoga Session"}
                                    </p>

                                    <p className="mt-1 text-sm text-[#718075]">
                                        {item.duration} minutes ·{" "}
                                        {item.completedAt
                                            ? new Date(
                                                  item.completedAt
                                              ).toLocaleDateString()
                                            : "Date unavailable"}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}

export default ProgressTracking;