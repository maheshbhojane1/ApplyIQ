import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
  signInWithGoogle,
  signInWithGithub,
  signInWithEmail,
  signUpWithEmail,
  resetPassword,
  updateUserProfile
} from "../firebase/config";
import {
  Eye, EyeOff, Mail, Lock, User,
  ArrowRight, Briefcase, BarChart2, Zap
} from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  // Mode: "login" | "signup" | "reset"
  const [mode, setMode] = useState("login");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Google Login
  const handleGoogle = async () => {
    setLoading(true);
    try {
      await signInWithGoogle();
      toast.success("Welcome to ApplyIQ! 🎉");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  // GitHub Login
  const handleGithub = async () => {
    setLoading(true);
    try {
      await signInWithGithub();
      toast.success("Welcome to ApplyIQ! 🎉");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Email Login / Signup
  const handleEmailAuth = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (mode === "login") {
        await signInWithEmail(form.email, form.password);
        toast.success("Welcome back! 👋");
        navigate("/dashboard");

      } else if (mode === "signup") {
        if (!form.name.trim()) {
          toast.error("Please enter your name");
          setLoading(false);
          return;
        }
        const result = await signUpWithEmail(form.email, form.password);
        await updateUserProfile(form.name, null);
        toast.success("Account created! Welcome 🎉");
        navigate("/dashboard");

      } else if (mode === "reset") {
        await resetPassword(form.email);
        toast.success("Reset email sent! Check your inbox 📧");
        setMode("login");
      }
    } catch (err) {
      const msg = err.code === "auth/user-not-found"
        ? "No account found with this email"
        : err.code === "auth/wrong-password"
        ? "Incorrect password"
        : err.code === "auth/email-already-in-use"
        ? "Email already registered"
        : err.code === "auth/weak-password"
        ? "Password must be at least 6 characters"
        : err.message;
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    { icon: Briefcase, text: "Visual Kanban job tracker" },
    { icon: BarChart2, text: "AI-powered rejection analyzer" },
    { icon: Zap, text: "Integrated job search across platforms" },
  ];

  return (
    <div className="min-h-screen bg-bg flex">

      {/* LEFT — Branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative overflow-hidden">

        {/* Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2
          w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(108,99,255,0.15) 0%, transparent 70%)" }}
        />

        {/* Logo */}
        <div className="font-syne font-black text-3xl z-10">
          Apply<span className="text-accent">IQ</span>
        </div>

        {/* Center Content */}
        <div className="z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-syne font-black text-5xl leading-tight mb-6"
          >
            Track smarter.<br />
            <span className="text-accent">Land faster.</span>
          </motion.h2>

          <p className="text-muted text-lg mb-10 leading-relaxed max-w-md">
            Stop losing track of where you applied.
            ApplyIQ gives you clarity, insights, and AI tools
            to supercharge your job search.
          </p>

          <div className="flex flex-col gap-4">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20
                  flex items-center justify-center">
                  <f.icon size={16} className="text-accent" />
                </div>
                <span className="text-sm font-medium">{f.text}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <p className="text-muted text-sm z-10">
          © 2025 ApplyIQ · Built for job seekers 🚀
        </p>
      </div>

      {/* RIGHT — Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >

          {/* Mobile Logo */}
          <div className="font-syne font-black text-2xl mb-8 lg:hidden">
            Apply<span className="text-accent">IQ</span>
          </div>

          {/* Mode Heading */}
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-8"
            >
              <h3 className="font-syne font-bold text-3xl mb-2">
                {mode === "login" && "Welcome back 👋"}
                {mode === "signup" && "Create account ✨"}
                {mode === "reset" && "Reset password 🔑"}
              </h3>
              <p className="text-muted text-sm">
                {mode === "login" && "Sign in to your ApplyIQ account"}
                {mode === "signup" && "Start tracking your job search for free"}
                {mode === "reset" && "Enter your email to receive a reset link"}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Social Buttons — only on login/signup */}
          {mode !== "reset" && (
            <div className="flex flex-col gap-3 mb-6">
              <button
                onClick={handleGoogle}
                disabled={loading}
                className="w-full flex items-center justify-center gap-3
                  bg-card border border-border rounded-xl py-3 px-4
                  text-sm font-medium hover:border-accent/50
                  transition-all duration-200 disabled:opacity-50"
              >
                <img
                  src="https://www.google.com/favicon.ico"
                  alt="Google" className="w-4 h-4"
                />
                Continue with Google
              </button>

              <button
                onClick={handleGithub}
                disabled={loading}
                className="w-full flex items-center justify-center gap-3
                  bg-card border border-border rounded-xl py-3 px-4
                  text-sm font-medium hover:border-accent/50
                  transition-all duration-200 disabled:opacity-50"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205
                    11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235
                    -3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23
                    -1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845
                    1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765
                    -1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385
                    1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3
                    1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56
                    3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23
                    1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375
                    .81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225
                    .69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                Continue with GitHub
              </button>
            </div>
          )}

          {/* Divider */}
          {mode !== "reset" && (
            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 h-px bg-border" />
              <span className="text-muted text-xs">or</span>
              <div className="flex-1 h-px bg-border" />
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleEmailAuth} className="flex flex-col gap-4">

            {/* Name — signup only */}
            {mode === "signup" && (
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type="text"
                  name="name"
                  placeholder="Full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-card border border-border rounded-xl
                    py-3 pl-10 pr-4 text-sm outline-none
                    focus:border-accent transition-colors placeholder:text-muted"
                />
              </div>
            )}

            {/* Email */}
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full bg-card border border-border rounded-xl
                  py-3 pl-10 pr-4 text-sm outline-none
                  focus:border-accent transition-colors placeholder:text-muted"
              />
            </div>

            {/* Password */}
            {mode !== "reset" && (
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                  className="w-full bg-card border border-border rounded-xl
                    py-3 pl-10 pr-10 text-sm outline-none
                    focus:border-accent transition-colors placeholder:text-muted"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-white"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            )}

            {/* Forgot password */}
            {mode === "login" && (
              <button
                type="button"
                onClick={() => setMode("reset")}
                className="text-right text-xs text-muted hover:text-accent transition-colors"
              >
                Forgot password?
              </button>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2
                bg-accent hover:bg-accent/90 text-white font-semibold
                rounded-xl py-3 text-sm transition-all duration-200
                disabled:opacity-50 shadow-lg shadow-accent/20
                hover:shadow-accent/40 hover:-translate-y-0.5"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30
                  border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {mode === "login" && "Sign In"}
                  {mode === "signup" && "Create Account"}
                  {mode === "reset" && "Send Reset Link"}
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Mode switcher */}
          <div className="mt-6 text-center text-sm text-muted">
            {mode === "login" && (
              <>Don't have an account?{" "}
                <button
                  onClick={() => setMode("signup")}
                  className="text-accent hover:underline font-medium"
                >
                  Sign up free
                </button>
              </>
            )}
            {mode === "signup" && (
              <>Already have an account?{" "}
                <button
                  onClick={() => setMode("login")}
                  className="text-accent hover:underline font-medium"
                >
                  Sign in
                </button>
              </>
            )}
            {mode === "reset" && (
              <>Remember your password?{" "}
                <button
                  onClick={() => setMode("login")}
                  className="text-accent hover:underline font-medium"
                >
                  Back to sign in
                </button>
              </>
            )}
          </div>

        </motion.div>
      </div>
    </div>
  );
}