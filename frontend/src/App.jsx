import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import YogaLibrary from "./pages/YogaLibrary";
import PersonalizedRoutine from "./pages/PersonalizedRoutine";
import ProgressTracking from "./pages/ProgressTracking";
import ChatAssistant from "./pages/ChatAssistant";
import WellnessGuide from "./pages/WellnessGuide";
import AIPoseDetection from "./components/AIPoseDetection";

const API_URL =
    import.meta.env.VITE_API_URL || "https://yogifyai.onrender.com";

function App() {
    const [page, setPage] = useState("home");
    const [chatOpen, setChatOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(
        Boolean(localStorage.getItem("token"))
    );
    const [userName, setUserName] = useState(
        localStorage.getItem("userName") || ""
    );

    const [form, setForm] = useState({
        fullName: "",
        email: "",
        password: "",
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const features = [
        [
            "🌿",
            "Yoga Pose Library",
            "Explore poses, benefits, and simple practice guidance.",
        ],
        [
            "✨",
            "Personalized Routine",
            "Find yoga routines based on your wellness goal.",
        ],
        [
            "📈",
            "Progress Tracking",
            "Save practice sessions and review your progress.",
        ],
        [
            "💬",
            "Yoga Assistant",
            "Get helpful answers to common yoga questions.",
        ],
        [
            "📖",
            "Wellness Guide",
            "Explore practical guidance for your daily routine.",
        ],
    ];

    const updateForm = (event) => {
        setForm({ ...form, [event.target.name]: event.target.value });
    };

    const openPage = (nextPage) => {
        setMessage("");
        setForm({ fullName: "", email: "", password: "" });
        setPage(nextPage);
        window.scrollTo(0, 0);
    };

   const handleAuth = async (event) => {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    const isSignup = page === "signup";
    const endpoint = isSignup ? "/api/auth/signup" : "/api/auth/login";

    try {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(
                isSignup
                    ? {
                          fullName: form.fullName,
                          email: form.email,
                          password: form.password,
                      }
                    : {
                          email: form.email,
                          password: form.password,
                      }
            ),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Authentication failed.");
        }

        // Signup successful: token ki zaroorat nahi, Login page par bhejo.
        if (isSignup) {
            setForm({
                fullName: "",
                email: form.email,
                password: "",
            });
            setPage("login");
            setMessage("Signup successful! Please login with your email and password.");
            return;
        }

        // Token check sirf Login ke liye.
        const token = data.token || data.accessToken;

        if (!token) {
            throw new Error(
                "Login response mein token nahi mila. Backend response check karein."
            );
        }

        localStorage.setItem("token", token);

        const name = data.user?.fullName || data.fullName || "";

        if (name) {
            localStorage.setItem("userName", name);
            setUserName(name);
        }

        setIsLoggedIn(true);
      setPage("dashboard");
        setMessage("");
    } catch (error) {
        setMessage(error.message || "Server se connect nahi ho paya.");
    } finally {
        setLoading(false);
    }
};
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("userName");
        setIsLoggedIn(false);
        setUserName("");
        setPage("home");
    };

    return (
        <div className="min-h-screen bg-[#f8faf7] text-[#20382d]">
            {/* Navbar */}
            <header className="sticky top-0 z-40 border-b border-[#e4eae2] bg-[#f8faf7]/95 px-4 backdrop-blur sm:px-8">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-3 py-4">
                  
                  {/* Back arrow: logged-in feature pages par */}
{isLoggedIn && page !== "dashboard" && (
    <button
        onClick={() => {
            setPage("dashboard");
            setMessage("");
            window.scrollTo(0, 0);
        }}
        aria-label="Back to dashboard"
        className="order-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#cbd9c8] text-xl font-bold hover:bg-[#edf3e9]"
    >
        ←
    </button>
)}

{/* Logo: left side */}
<button
    onClick={() => openPage("home")}
    className="order-2 flex shrink-0 items-center gap-2 text-2xl font-bold"
></button>
                  
                  
                  
                    {/* Logo: left side */}
                    <button

                        onClick={() => openPage("home")}
                        className="order-2 flex shrink-0 items-center gap-2 text-2xl font-bold"
                    >
                        <span className="text-3xl text-[#287344]">❋</span>
                        Yogify<span className="text-[#7c9b68]">AI</span>
                    </button>

                    {/* Login / Signup: right side on mobile */}
                    {isLoggedIn ? (
                        <div className="order-2 ml-auto flex shrink-0 items-center gap-2 sm:order-3 sm:ml-0 sm:gap-3">
                            <span className="hidden text-sm sm:inline">
                                Hi, {userName || "there"}!
                            </span>

                            <button
                                onClick={handleLogout}
                                className="rounded-full border border-[#cbd9c8] px-3 py-2 text-sm font-semibold hover:bg-[#edf3e9] sm:px-4"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <div className="order-2 ml-auto flex shrink-0 items-center gap-1 sm:order-3 sm:ml-0 sm:gap-2">
                            <button
                                onClick={() => openPage("login")}
                                className="rounded-full px-3 py-2 text-sm font-semibold text-[#315b45] hover:bg-[#edf3e9] sm:px-4"
                            >
                                Login
                            </button>

                            <button
                                onClick={() => openPage("signup")}
                                className="rounded-full bg-[#315b45] px-3 py-2 text-sm font-semibold text-white hover:bg-[#244633] sm:px-4"
                            >
                                Sign up
                            </button>
                        </div>
                    )}

                    {/* Navigation: second row on mobile, center row on desktop */}
                    <nav className="order-3 flex w-full items-center justify-center gap-5 text-sm font-medium sm:order-2 sm:ml-auto sm:w-auto sm:justify-start sm:gap-6">
                        <button
                            onClick={() => openPage("home")}
                            className="whitespace-nowrap hover:text-[#39764a]"
                        >
                            Home
                        </button>

                        <a
                            href="#features"
                            className="whitespace-nowrap hover:text-[#39764a]"
                        >
                            Features
                        </a>

                        <a
                            href="#about"
                            className="whitespace-nowrap hover:text-[#39764a]"
                        >
                            About
                        </a>
                    </nav>
                </div>
            </header>

       {isLoggedIn && page === "dashboard" ? (
    <Dashboard
        userName={userName}
        onLogout={handleLogout}
       onNavigate={(nextPage) => {
    if (nextPage === "chat") {
        setChatOpen(true);
    } else {
        setPage(nextPage);
    }
}}
    />
) : isLoggedIn && page === "yoga" ? (
    <YogaLibrary />
) : isLoggedIn && page === "routine" ? (
    <PersonalizedRoutine />
) : isLoggedIn && page === "progress" ? (
    <ProgressTracking />
) : isLoggedIn && page === "wellness" ? (
    <WellnessGuide />
) : isLoggedIn && page === "ai-detection" ? (
    <AIPoseDetection />
) : page === "home" ? (


                <main>
                    {/* Hero */}
                    <section
                        id="home"
                        className="px-4 py-14 sm:px-8 sm:py-20"
                    >
                        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
                            <div>
                                <p className="mb-5 inline-flex rounded-full border border-[#dce8d7] bg-white px-4 py-2 text-sm font-medium text-[#47794b]">
                                    Your personal yoga companion
                                </p>

                                <h1 className="text-4xl font-bold leading-tight sm:text-6xl">
                                    Find your balance.
                                    <span className="block text-[#39764a]">
                                        Grow every day.
                                    </span>
                                </h1>

                                <p className="mt-6 max-w-xl text-base leading-8 text-[#66766b] sm:text-lg">
                                    Explore yoga poses, goal-based routines,
                                    wellness guidance, and progress tracking in
                                    one calm and simple place.
                                </p>

                                <div className="mt-8 flex flex-wrap gap-3">
                                    <button
                                        onClick={() =>
                                            openPage(
                                                isLoggedIn ? "home" : "signup"
                                            )
                                        }
                                        className="rounded-full bg-[#315b45] px-7 py-3.5 font-semibold text-white hover:bg-[#244633]"
                                    >
                                        {isLoggedIn
                                            ? "Welcome to Yogify"
                                            : "Get Started →"}
                                    </button>

                                    <a
                                        href="#features"
                                        className="rounded-full border border-[#cbd9c8] bg-white px-7 py-3.5 font-semibold text-[#315b45] hover:bg-[#edf3e9]"
                                    >
                                        Explore Features
                                    </a>
                                </div>
                            </div>

                            <div className="rounded-[2rem] bg-gradient-to-br from-[#e9f3e4] to-[#d2e2c8] p-6 shadow-lg sm:p-10">
                                <div className="flex min-h-80 flex-col items-center justify-center text-center">
                                    <div className="text-8xl sm:text-9xl">
                                        🧘‍♀️
                                    </div>

                                    <h2 className="mt-6 text-2xl font-bold text-[#315b45] sm:text-3xl">
                                        Breathe. Move. Reset.
                                    </h2>

                                    <p className="mt-3 max-w-sm leading-7 text-[#66766b]">
                                        Make a little space for yourself, one
                                        practice at a time.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Features */}
                    <section id="features" className="px-4 py-16 sm:px-8">
                        <div className="mx-auto max-w-7xl">
                            <div className="mx-auto max-w-2xl text-center">
                                <p className="font-bold uppercase tracking-[0.2em] text-[#789765]">
                                    YogifyAI features
                                </p>

                                <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                                    Your wellness toolkit
                                </h2>

                                <p className="mt-4 leading-7 text-[#66766b]">
                                    Simple tools to help you explore, practice,
                                    and keep track.
                                </p>
                            </div>

                            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                {features.map(
                                    ([icon, title, description]) => (
                                        <article
                                            key={title}
                                            className="rounded-3xl border border-[#e4eae2] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                                        >
                                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf4e9] text-3xl">
                                                {icon}
                                            </div>

                                            <h3 className="mt-5 text-xl font-bold">
                                                {title}
                                            </h3>

                                            <p className="mt-3 leading-7 text-[#718075]">
                                                {description}
                                            </p>
                                        </article>
                                    )
                                )}
                            </div>
                        </div>
                    </section>

                    {/* About */}
                    <section id="about" className="px-4 py-16 sm:px-8">
                        <div className="mx-auto max-w-4xl rounded-[2rem] bg-[#edf3e9] p-8 text-center sm:p-12">
                            <p className="font-semibold text-[#47794b]">
                                About YogifyAI
                            </p>

                            <h2 className="mt-3 text-3xl font-bold">
                                Yoga and wellness, made easier to explore.
                            </h2>

                            <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#66766b]">
                                YogifyAI brings yoga poses, routines, progress
                                history, and wellness guidance together in one
                                beginner-friendly platform.
                            </p>

                            {!isLoggedIn && (
                                <button
                                    onClick={() => openPage("signup")}
                                    className="mt-7 rounded-full bg-[#315b45] px-7 py-3 font-semibold text-white hover:bg-[#244633]"
                                >
                                    Create your account
                                </button>
                            )}
                        </div>
                    </section>
                </main>
            ) : (
                /* Login / Signup */
                <main className="flex min-h-[calc(100vh-80px)] items-center justify-center px-4 py-12">
                    <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-[#e4eae2] bg-white shadow-xl md:grid-cols-2">
                        <div className="hidden flex-col justify-between bg-gradient-to-br from-[#244b36] to-[#527b56] p-10 text-white md:flex">
                            <div>
                                <span className="text-3xl">❋ YogifyAI</span>

                                <p className="mt-16 text-sm font-semibold uppercase tracking-[0.2em] text-[#d3e5ca]">
                                    Your wellness journey
                                </p>

                                <h2 className="mt-4 text-4xl font-bold leading-tight">
                                    Make time for yourself.
                                </h2>

                                <p className="mt-5 leading-7 text-[#e0ebdc]">
                                    Explore yoga, build a routine, and keep your
                                    practice moving forward.
                                </p>
                            </div>

                            <div className="text-7xl text-[#c5dfb6]">✳</div>
                        </div>

                        <div className="p-6 sm:p-10">
                            <button
                                onClick={() => openPage("home")}
                                className="mb-8 text-sm font-semibold text-[#597461] hover:text-[#315b45]"
                            >
                                ← Back to home
                            </button>

                            <h1 className="text-3xl font-bold">
                                {page === "login"
                                    ? "Welcome back"
                                    : "Create your account"}
                            </h1>

                            <p className="mt-2 text-sm leading-6 text-[#718075]">
                                {page === "login"
                                    ? "Login to continue your YogifyAI journey."
                                    : "Sign up to get started with YogifyAI."}
                            </p>

                            <form
                                onSubmit={handleAuth}
                                className="mt-8 space-y-5"
                            >
                                {page === "signup" && (
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold">
                                            Full name
                                        </label>

                                        <input
                                            name="fullName"
                                            value={form.fullName}
                                            onChange={updateForm}
                                            placeholder="Enter your full name"
                                            autoComplete="name"
                                            required
                                            className="w-full rounded-xl border border-[#dce5da] px-4 py-3 outline-none focus:border-[#6b9569]"
                                        />
                                    </div>
                                )}

                                <div>
                                    <label className="mb-2 block text-sm font-semibold">
                                        Email address
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={updateForm}
                                        placeholder="you@example.com"
                                        autoComplete="email"
                                        required
                                        className="w-full rounded-xl border border-[#dce5da] px-4 py-3 outline-none focus:border-[#6b9569]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        name="password"
                                        value={form.password}
                                        onChange={updateForm}
                                        placeholder="Enter your password"
                                        autoComplete={
                                            page === "login"
                                                ? "current-password"
                                                : "new-password"
                                        }
                                        required
                                        minLength={6}
                                        className="w-full rounded-xl border border-[#dce5da] px-4 py-3 outline-none focus:border-[#6b9569]"
                                    />
                                </div>

                                {message && (
                                    <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                                        {message}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full rounded-xl bg-[#315b45] px-5 py-3.5 font-semibold text-white transition hover:bg-[#244633] disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {loading
                                        ? "Please wait..."
                                        : page === "login"
                                          ? "Login"
                                          : "Create account"}
                                </button>
                            </form>

                            <p className="mt-6 text-center text-sm text-[#718075]">
                                {page === "login"
                                    ? "Don't have an account?"
                                    : "Already have an account?"}{" "}
                                <button
                                    onClick={() =>
                                        openPage(
                                            page === "login"
                                                ? "signup"
                                                : "login"
                                        )
                                    }
                                    className="font-semibold text-[#39764a] hover:underline"
                                >
                                    {page === "login" ? "Sign up" : "Login"}
                                </button>
                            </p>
                        </div>
                    </div>
                </main>
            )}

            <footer className="bg-[#173d2b] px-4 py-7 text-center text-sm text-[#d7e7d9]">
                YogifyAI · Practice at your own pace.
            </footer>

{isLoggedIn && (
    <ChatAssistant
        isOpen={chatOpen}
        setIsOpen={setChatOpen}
    />
)}

        </div>
    );
}

export default App;