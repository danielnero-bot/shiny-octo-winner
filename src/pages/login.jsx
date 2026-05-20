import { useState } from "react";
import {
  MdSchool,
  MdMail,
  MdLock,
  MdVisibility,
  MdVisibilityOff,
  MdArrowForward,
  MdHub,
  MdCheckCircle,
  MdPlayArrow,
} from "react-icons/md";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router";
import { supabase } from "../lib/supabase";
import "../index.css";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError(authError.message);
        setLoading(false);
        return;
      }

      const userId = data?.user?.id;
      if (!userId) {
        setError("User session could not be established.");
        setLoading(false);
        return;
      }

      // Check role by querying the 'students' table first
      const { data: studentProfile, error: studentError } = await supabase
        .from("students")
        .select("id")
        .eq("id", userId)
        .maybeSingle();

      if (studentProfile) {
        // Redirect to student dashboard
        navigate("/student/dashboard");
        return;
      }

      // If not in students, check 'teachers' table
      const { data: teacherProfile, error: teacherError } = await supabase
        .from("teachers")
        .select("id")
        .eq("id", userId)
        .maybeSingle();

      if (teacherProfile) {
        // Redirect to teacher/faculty dashboard
        navigate("/teacher/dashboard");
        return;
      }

      // Fallback dashboard if no specific profile exists
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-body-md min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#faf8ff] text-[#191b23] overflow-hidden">
      {/* Brand Pane (Hidden on Mobile) */}
      <section className="hidden lg:flex lg:col-span-5 xl:col-span-5 bg-gradient-to-tr from-[#003ba1] via-[#004ac6] to-[#4b41e1] text-white p-12 flex-col justify-between relative overflow-hidden">
        {/* Glow Spheres */}
        <div className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] bg-white/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[350px] h-[350px] bg-[#4b41e1]/40 rounded-full blur-[90px] pointer-events-none"></div>

        {/* Top Header */}
        <div className="flex items-center gap-3 z-10">
          <div className="w-10 h-10 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
            <MdSchool className="text-white text-xl animate-pulse" />
          </div>
          <span className="font-display-lg text-lg font-bold tracking-tight text-white/90">
            Aegis Portal
          </span>
        </div>

        {/* Middle Marketing / Intro Area */}
        <div className="my-auto z-10 max-w-[90%]">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/15 border border-white/10 rounded-full backdrop-blur-md mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400"></span>
            <span className="text-[11px] font-semibold tracking-wider uppercase text-white/95">
              Secure Gateway V2.4
            </span>
          </div>

          <h2 className="font-display-lg text-[36px] font-bold leading-tight mb-6 text-white text-shadow-sm">
            Empowering institutional learning, unified.
          </h2>
          <p className="text-white/80 font-body-md text-base leading-relaxed mb-8">
            Access your courses, faculty directories, enrollment metrics, and
            academic performance benchmarks with single-sign-on integration.
          </p>

          {/* List of Features */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-3.5 rounded-xl hover:bg-white/10 transition-all duration-300">
              <MdCheckCircle className="text-white/80 text-xl flex-shrink-0" />
              <span className="font-body-sm text-white/90 font-medium">
                Integrated Student & Faculty Database
              </span>
            </div>
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-3.5 rounded-xl hover:bg-white/10 transition-all duration-300">
              <MdCheckCircle className="text-white/80 text-xl flex-shrink-0" />
              <span className="font-body-sm text-white/90 font-medium">
                Real-time Grading & Curriculum Planners
              </span>
            </div>
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-3.5 rounded-xl hover:bg-white/10 transition-all duration-300">
              <MdCheckCircle className="text-white/80 text-xl flex-shrink-0" />
              <span className="font-body-sm text-white/90 font-medium">
                Advanced Analytics & Scheduling Engines
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="z-10 flex items-center justify-between text-white/60 text-xs">
          <span>&copy; {new Date().getFullYear()} Aegis Academy</span>
          <span className="flex items-center gap-1 hover:text-white cursor-pointer transition-colors">
            Terms of Service <MdPlayArrow className="text-[10px]" />
          </span>
        </div>
      </section>

      {/* Login Credentials Form Pane */}
      <section className="col-span-1 lg:col-span-7 xl:col-span-7 flex flex-col justify-center items-center p-8 lg:p-16 relative bg-[#faf8ff]">
        {/* Glow Spheres for mobile & desktop backdrop */}
        <div className="absolute top-[-150px] right-[-150px] w-[350px] h-[350px] bg-[#004ac6]/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-[-150px] left-[-150px] w-[350px] h-[350px] bg-[#4b41e1]/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="w-full max-w-[420px] flex flex-col z-10">
          {/* Logo only on Mobile */}
          <div className="flex lg:hidden items-center gap-3 mb-8 self-center">
            <div className="w-10 h-10 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center">
              <MdSchool className="text-primary text-xl" />
            </div>
            <span className="font-display-lg text-lg font-bold tracking-tight text-primary">
              Aegis Portal
            </span>
          </div>

          {/* Heading */}
          <div className="mb-8">
            <h1 className="font-headline-lg text-[28px] font-bold text-[#191b23] mb-2 tracking-tight">
              Welcome back
            </h1>
            <p className="font-body-sm text-[#434655]/85">
              Enter your credentials below to access your account portal.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 rounded-xl bg-red-50 border border-red-200/50 p-4 text-red-600 font-body-sm flex items-center gap-2 animate-shake">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span>
              {error}
            </div>
          )}

          {/* Main Credentials Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email Input */}
            <div className="space-y-1.5">
              <label
                htmlFor="email"
                className="font-label-caps text-xs font-semibold text-[#737686] tracking-wider uppercase block ml-1"
              >
                Institutional Email
              </label>
              <div className="relative group">
                <MdMail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#737686] group-focus-within:text-primary transition-colors text-lg" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@university.edu"
                  className="w-full pl-11 pr-4 py-3.5 bg-white border border-[#c3c6d7] rounded-xl font-body-md text-[#191b23] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-[#737686]/40 shadow-sm shadow-[#c3c6d7]/10"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-1.5">
              <label
                htmlFor="password"
                className="font-label-caps text-xs font-semibold text-[#737686] tracking-wider uppercase block ml-1"
              >
                Password
              </label>
              <div className="relative group">
                <MdLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#737686] group-focus-within:text-primary transition-colors text-lg" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-11 py-3.5 bg-white border border-[#c3c6d7] rounded-xl font-body-md text-[#191b23] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-[#737686]/40 shadow-sm shadow-[#c3c6d7]/10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#737686] hover:text-primary transition-colors"
                >
                  {showPassword ? (
                    <MdVisibilityOff className="text-lg" />
                  ) : (
                    <MdVisibility className="text-lg" />
                  )}
                </button>
              </div>
            </div>

            {/* Remembers and Forgot options */}
            <div className="flex items-center justify-between py-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-[#c3c6d7] text-primary focus:ring-primary h-4.5 w-4.5"
                />
                <span className="font-body-sm text-[#434655] select-none group-hover:text-[#191b23] transition-colors">
                  Remember session
                </span>
              </label>

              <a
                href="#"
                className="font-body-sm text-primary font-bold hover:underline decoration-2 underline-offset-4"
              >
                Forgot Password?
              </a>
            </div>

            {/* CTA Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 px-4 bg-primary text-white font-bold rounded-xl shadow-md hover:bg-primary-container transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed group shadow-primary/10 mt-2"
            >
              <span>{loading ? "Authenticating..." : "Sign In"}</span>
              {!loading && (
                <MdArrowForward className="text-lg group-hover:translate-x-1 transition-transform" />
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="w-full my-8 flex items-center gap-3">
            <div className="h-[1px] flex-1 bg-[#c3c6d7]/40"></div>
            <span className="font-label-caps text-[#737686] text-[10px] tracking-widest font-bold">
              OR CONTINUE WITH
            </span>
            <div className="h-[1px] flex-1 bg-[#c3c6d7]/40"></div>
          </div>

          {/* Social Sign-In buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 py-3 px-4 bg-white border border-[#c3c6d7] rounded-xl hover:bg-[#f3f3fe]/50 hover:border-primary/30 transition-all group font-medium text-sm shadow-sm active:scale-[0.98]">
              <FcGoogle className="text-xl group-hover:scale-110 transition-transform" />
              <span className="font-body-sm text-[#191b23] font-semibold">
                Google
              </span>
            </button>

            <button className="flex items-center justify-center gap-2 py-3 px-4 bg-white border border-[#c3c6d7] rounded-xl hover:bg-[#f3f3fe]/50 hover:border-primary/30 transition-all group font-medium text-sm shadow-sm active:scale-[0.98]">
              <MdHub className="text-xl text-[#737686] group-hover:text-primary transition-colors group-hover:scale-110 transition-transform" />
              <span className="font-body-sm text-[#191b23] font-semibold">
                SSO
              </span>
            </button>
          </div>

          {/* Sign Up Link */}
          <div className="mt-8 text-center">
            <p className="font-body-sm text-[#434655]">
              Don't have an institutional account?{" "}
              <button
                onClick={() => navigate("/signup")}
                className="text-primary font-bold hover:underline decoration-2 underline-offset-4 bg-transparent border-none cursor-pointer p-0"
              >
                Sign Up Now
              </button>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Login;