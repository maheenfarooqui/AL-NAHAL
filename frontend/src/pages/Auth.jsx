import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import logo from "../assets/logo.webp";
import { registerUser, loginUser, googleLogin } from "../api/authApi/authApi";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const email = formData.get("email").trim();
    const password = formData.get("password");

    try {
      setLoading(true);

      if (isLogin) {
        await loginUser({ email, password });
        toast.success("Login successful!");
      } else {
        const username = formData.get("name").trim();

        await registerUser({
          username,
          email,
          password,
        });

        toast.success("Account created successfully!");
      }

      navigate("/");
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Something went wrong. Please try again.";

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F8F2EE] px-5 text-[#603A35]">
      <header className="mx-auto flex h-20 max-w-6xl items-center justify-between">
        <Link to="/" className="text-sm transition hover:text-[#F36B32]">
          ← Back to Home
        </Link>
      </header>

      <section className="mx-auto my-8 grid max-w-5xl overflow-hidden rounded-xl bg-[#FFFDFA] shadow-[0_10px_35px_rgba(79,45,38,0.08)] md:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-10 sm:px-12 sm:py-12">
          <img
            src={logo}
            alt="Al-Nahal logo"
            className="mb-6 w-38 object-contain"
          />

          <p className="mb-2 text-[10px] font-bold font-body tracking-[2px] text-[#F36B32]">
            {isLogin ? "WELCOME BACK" : "JOIN OUR HONEY FAMILY"}
          </p>

          <h1 className="text-3xl font-bold font-body text-[#674039] sm:text-4xl font-heading">
            {isLogin ? "Welcome Back!" : "Create Account"}
          </h1>

          <p className="mb-7 mt-3 text-sm leading-6 text-[#7A6A60]">
            {isLogin
              ? "Sign in to continue your Al-Nahal journey."
              : "Create your account and discover the goodness of natural honey."}
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-xs font-heading"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  className="w-full rounded-md border border-[#EEE2DC] bg-[#FAF5F1] px-4 py-3 text-sm outline-none transition placeholder:text-[#B3A29A] focus:border-[#F36B32] focus:ring-2 focus:ring-[#F36B32]/10"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-xs font-heading"
              >
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                required
                className="w-full rounded-md border border-[#EEE2DC] bg-[#FAF5F1] px-4 py-3 text-sm outline-none transition placeholder:text-[#B3A29A] focus:border-[#F36B32] focus:ring-2 focus:ring-[#F36B32]/10"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-xs font-heading"
              >
                Password
              </label>

              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                autoComplete={isLogin ? "current-password" : "new-password"}
                minLength={6}
                required
                className="w-full rounded-md border border-[#EEE2DC] bg-[#FAF5F1] px-4 py-3 text-sm outline-none transition placeholder:text-[#B3A29A] focus:border-[#F36B32] focus:ring-2 focus:ring-[#F36B32]/10"
              />
            </div>

            {!isLogin && (
              <p className="text-xs leading-5 text-[#7A6A60]">
                <span className="mr-2 text-[#F36B32]">✦</span>
                Your account, your favorite honey, all in one place.
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="cursor-pointer  w-full rounded-md bg-[#F36B32] px-4 py-3 text-sm font-bold font-body text-white transition hover:-translate-y-0.5 hover:bg-[#DC5725] focus:outline-none focus:ring-2 focus:ring-[#F36B32]/40 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Please wait..."
                : isLogin
                  ? "Login to Your Account"
                  : "Create My Account"}
            </button>
          </form>
          <div className="mt-5">
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-[#EEE2DC]" />
              <span className="text-xs text-[#A3948D]">OR</span>
              <div className="h-px flex-1 bg-[#EEE2DC]" />
            </div>

            <button
              type="button"
              onClick={googleLogin}
              className="cursor-pointer mt-5 flex w-full items-center justify-center gap-3 rounded-md border border-[#EEE2DC] bg-white px-4 py-3 text-sm font-bold text-[#603A35] transition hover:bg-[#FAF5F1]"
            >
              <img
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                alt="Google"
                className="h-5 w-5"
              />
              Continue with Google
            </button>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-1 text-xs text-[#7A6A60]">
            <span>
              {isLogin ? "Don't have an account?" : "Already have an account?"}
            </span>

            <button
              type="button"
              onClick={() => setIsLogin((prev) => !prev)}
              className="cursor-pointer font-bold font-body text-[#F36B32] hover:underline"
            >
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </div>

          <p className="mt-6 text-center text-[10px] leading-5 text-[#A3948D] font-heading">
            Welcome to Al-Nahal — enjoy nature's goodness in every jar.
          </p>
        </div>

        <div className="relative flex items-center overflow-hidden bg-[#F2E5DB] px-7 py-10 sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#F36B32]/15" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full border border-[#F36B32]/15" />

          <div className="relative">
            <p className="text-[10px] font-bold font-body tracking-[2px] text-[#F36B32] font-heading">
              FROM OUR HIVES TO YOUR HOME
            </p>

            <h2 className="mt-4 text-4xl font-bold font-body leading-tight text-[#674039] font-heading">
              A Little Sweetness,
              <br />A Lot of Goodness.
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#826B62]">
              Discover the natural taste of Al-Nahal honey, carefully brought to
              you with quality and care.
            </p>

            <div className="mt-9 space-y-6">
              {[
                ["✿", "Pure & Natural", "Nature's goodness in every jar."],
                ["❋", "Made with Care", "Quality you can feel good about."],
                ["♡", "Sweet Moments", "A natural choice for your family."],
              ].map(([icon, title, description]) => (
                <div key={title} className="flex items-center gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#F36B32]/30 text-xl text-[#F36B32]">
                    {icon}
                  </div>

                  <div>
                    <h3 className="text-sm font-bold font-body text-[#603A35]">
                      {title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-[#7A6A60]">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="pb-6 text-center text-[11px] text-[#A3948D]">
        © {new Date().getFullYear()} Al-Nahal Honey. All rights reserved.
      </footer>
    </main>
  );
}
