import { useState } from "react";
import {
  MdSchool,
  MdClose,
  MdPerson,
  MdPsychology,
  MdBadge,
  MdMail,
  MdLock,
  MdVisibility,
  MdVisibilityOff,
  MdArrowForward,
  MdCheckCircle,
  MdPlayArrow,
  MdClass,
  MdMeetingRoom,
} from "react-icons/md";
import { useNavigate } from "react-router";
import { supabase } from "../lib/supabase";
import "../index.css";

const DEPARTMENTS = [
  "Computer Science & Engineering",
  "Information Technology",
  "Electrical & Electronics Engineering",
  "Mechanical Engineering",
  "Business Administration",
  "Mathematics & Statistics",
  "Physics & Chemistry",
];

const ACADEMIC_YEARS = [
  "Year 1 (Freshman)",
  "Year 2 (Sophomore)",
  "Year 3 (Junior)",
  "Year 4 (Senior)",
  "Postgraduate (MSc/PhD)",
];

export default function SignUp() {
  const navigate = useNavigate();
  const [role, setRole] = useState("student");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const [department, setDepartment] = useState("");
  const [academicYear, setAcademicYear] = useState("Year 1 (Freshman)");
  const [officeNumber, setOfficeNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");

    // Validation
    if (!fullName.trim()) {
      setError("Please enter your full name");
      return;
    }
    if (!email.trim()) {
      setError("Please enter your email");
      return;
    }
    if (!idNumber.trim()) {
      setError(role === "student" ? "Please enter your Student ID" : "Please enter your Staff ID");
      return;
    }
    if (!department) {
      setError("Please select a department");
      return;
    }
    if (role === "teacher" && !officeNumber.trim()) {
      setError("Please enter your office number");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (!termsAccepted) {
      setError("Please accept the Terms of Service and Privacy Policy");
      return;
    }

    setLoading(true);

    try {
      // Sign up with Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (authError) {
        console.error("Supabase signUp error:", authError);
        setError(authError.message || JSON.stringify(authError));
        setLoading(false);
        return;
      }

      const userId = authData?.user?.id;
      if (!userId) {
        setError("Failed to retrieve user ID after signup.");
        setLoading(false);
        return;
      }

      // Insert user data into appropriate table based on role
      const tableName = role === "student" ? "students" : "teachers";
      const profileData = role === "student" 
        ? {
            id: userId,
            full_name: fullName,
            email: email,
            student_id: idNumber,
            department: department,
            academic_year: academicYear,
          }
        : {
            id: userId,
            full_name: fullName,
            email: email,
            staff_id: idNumber,
            department: department,
            office_number: officeNumber,
          };

      const { error: insertError } = await supabase
        .from(tableName)
        .insert([profileData]);

      if (insertError) {
        setError(`Failed to create ${role} profile: ${insertError.message}`);
        setLoading(false);
        return;
      }

      // Success - navigate to login
      navigate("/");
    } catch (err) {
      setError(err.message);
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
        <div className="flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
              <MdSchool className="text-white text-xl animate-pulse" />
            </div>
            <span className="font-display-lg text-lg font-bold tracking-tight text-white/90">
              Aegis Portal
            </span>
          </div>
          <button
            onClick={() => navigate("/")}
            className="text-white/60 hover:text-white transition-colors"
          >
            <MdClose className="text-2xl" />
          </button>
        </div>

        {/* Middle Marketing / Intro Area */}
        <div className="my-auto z-10 max-w-[90%]">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/15 border border-white/10 rounded-full backdrop-blur-md mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-300"></span>
            <span className="text-[11px] font-semibold tracking-wider uppercase text-white/95">
              Registration System
            </span>
          </div>

          <h2 className="font-display-lg text-[36px] font-bold leading-tight mb-6 text-white text-shadow-sm">
            Create your institutional identity.
          </h2>
          <p className="text-white/80 font-body-md text-base leading-relaxed mb-8">
            Join thousands of students and faculty members. Registering creates
            your personal secure vault containing grades, reports, schedules, and
            academic profiles.
          </p>

          {/* List of Features */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-3.5 rounded-xl hover:bg-white/10 transition-all duration-300">
              <MdCheckCircle className="text-white/80 text-xl flex-shrink-0" />
              <span className="font-body-sm text-white/90 font-medium">
                Tailored Student & Faculty Dashboards
              </span>
            </div>
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-3.5 rounded-xl hover:bg-white/10 transition-all duration-300">
              <MdCheckCircle className="text-white/80 text-xl flex-shrink-0" />
              <span className="font-body-sm text-white/90 font-medium">
                Protected Session Encryption
              </span>
            </div>
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-3.5 rounded-xl hover:bg-white/10 transition-all duration-300">
              <MdCheckCircle className="text-white/80 text-xl flex-shrink-0" />
              <span className="font-body-sm text-white/90 font-medium">
                Curriculum Integration Out-of-the-Box
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="z-10 flex items-center justify-between text-white/60 text-xs">
          <span>&copy; {new Date().getFullYear()} Aegis Academy</span>
          <span className="flex items-center gap-1 hover:text-white cursor-pointer transition-colors">
            Privacy Policy <MdPlayArrow className="text-[10px]" />
          </span>
        </div>
      </section>

      {/* SignUp credentials form pane */}
      <section className="col-span-1 lg:col-span-7 xl:col-span-7 flex flex-col justify-start items-center p-8 lg:p-12 overflow-y-auto relative bg-[#faf8ff] h-screen">
        {/* Glow Spheres for mobile & desktop backdrop */}
        <div className="absolute top-[-150px] right-[-150px] w-[350px] h-[350px] bg-[#004ac6]/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-[-150px] left-[-150px] w-[350px] h-[350px] bg-[#4b41e1]/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="w-full max-w-[480px] flex flex-col z-10 my-auto py-6">
          {/* Logo only on Mobile */}
          <div className="flex lg:hidden items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center">
                <MdSchool className="text-primary text-xl" />
              </div>
              <span className="font-display-lg text-lg font-bold tracking-tight text-primary">
                Aegis Portal
              </span>
            </div>
            <button
              onClick={() => navigate("/")}
              className="text-[#737686] hover:text-[#191b23] transition-colors"
            >
              <MdClose className="text-2xl" />
            </button>
          </div>

          {/* Heading */}
          <div className="mb-6">
            <h1 className="font-headline-lg text-[28px] font-bold text-[#191b23] mb-2 tracking-tight">
              Create an account
            </h1>
            <p className="font-body-sm text-[#434655]/85">
              Enter your details to register as a student or staff member.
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
          <form onSubmit={handleSignUp} className="space-y-4">
            {/* Role Tab Selector */}
            <div className="space-y-1.5">
              <label className="font-label-caps text-xs font-semibold text-[#737686] tracking-wider uppercase block ml-1">
                Choose your Profile Role
              </label>
              <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#f3f3fe] p-1 border border-[#c3c6d7]/30">
                <button
                  type="button"
                  onClick={() => setRole("student")}
                  className={`flex items-center justify-center gap-2 rounded-lg py-2.5 font-bold transition-all ${
                    role === "student"
                      ? "bg-white text-primary shadow-sm"
                      : "text-[#434655] hover:bg-white/40"
                  }`}
                >
                  <MdPerson className="text-lg" />
                  <span className="font-body-sm">Student</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRole("teacher")}
                  className={`flex items-center justify-center gap-2 rounded-lg py-2.5 font-bold transition-all ${
                    role === "teacher"
                      ? "bg-white text-primary shadow-sm"
                      : "text-[#434655] hover:bg-white/40"
                  }`}
                >
                  <MdPsychology className="text-lg" />
                  <span className="font-body-sm">Faculty / Staff</span>
                </button>
              </div>
            </div>

            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="font-label-caps text-xs font-semibold text-[#737686] tracking-wider uppercase block ml-1">
                Full Name
              </label>
              <div className="relative group">
                <MdBadge className="absolute left-4 top-1/2 -translate-y-1/2 text-[#737686] group-focus-within:text-primary transition-colors text-lg" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Eleanor Vance"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-[#c3c6d7] rounded-xl font-body-md text-[#191b23] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-[#737686]/40 shadow-sm shadow-[#c3c6d7]/10"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="font-label-caps text-xs font-semibold text-[#737686] tracking-wider uppercase block ml-1">
                Institutional Email
              </label>
              <div className="relative group">
                <MdMail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#737686] group-focus-within:text-primary transition-colors text-lg" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. e.vance@university.edu"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-[#c3c6d7] rounded-xl font-body-md text-[#191b23] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-[#737686]/40 shadow-sm shadow-[#c3c6d7]/10"
                />
              </div>
            </div>

            {/* ID Number and Department */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* ID Number (Student ID / Staff ID) */}
              <div className="space-y-1.5">
                <label className="font-label-caps text-xs font-semibold text-[#737686] tracking-wider uppercase block ml-1">
                  {role === "student" ? "Student ID" : "Staff ID"}
                </label>
                <div className="relative group">
                  <MdBadge className="absolute left-4 top-1/2 -translate-y-1/2 text-[#737686] group-focus-within:text-primary transition-colors text-lg" />
                  <input
                    type="text"
                    required
                    value={idNumber}
                    onChange={(e) => setIdNumber(e.target.value)}
                    placeholder={role === "student" ? "e.g. STU-2026-001" : "e.g. TCH-2026-001"}
                    className="w-full pl-11 pr-4 py-3 bg-white border border-[#c3c6d7] rounded-xl font-body-md text-[#191b23] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-[#737686]/40 shadow-sm shadow-[#c3c6d7]/10"
                  />
                </div>
              </div>

              {/* Department */}
              <div className="space-y-1.5">
                <label className="font-label-caps text-xs font-semibold text-[#737686] tracking-wider uppercase block ml-1">
                  Department
                </label>
                <div className="relative group">
                  <select
                    required
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-[#c3c6d7] rounded-xl font-body-md text-[#191b23] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm shadow-[#c3c6d7]/10 appearance-none"
                  >
                    <option value="" disabled>Select Department</option>
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[#737686]">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Dynamic Role-specific Fields */}
            {role === "student" ? (
              /* Student Academic Year */
              <div className="space-y-1.5">
                <label className="font-label-caps text-xs font-semibold text-[#737686] tracking-wider uppercase block ml-1">
                  Academic Level / Year
                </label>
                <div className="relative group">
                  <select
                    required
                    value={academicYear}
                    onChange={(e) => setAcademicYear(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-[#c3c6d7] rounded-xl font-body-md text-[#191b23] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm shadow-[#c3c6d7]/10 appearance-none"
                  >
                    {ACADEMIC_YEARS.map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[#737686]">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                  </div>
                </div>
              </div>
            ) : (
              /* Faculty Office Number */
              <div className="space-y-1.5">
                <label className="font-label-caps text-xs font-semibold text-[#737686] tracking-wider uppercase block ml-1">
                  Office / Room Number
                </label>
                <div className="relative group">
                  <MdMeetingRoom className="absolute left-4 top-1/2 -translate-y-1/2 text-[#737686] group-focus-within:text-primary transition-colors text-lg" />
                  <input
                    type="text"
                    required
                    value={officeNumber}
                    onChange={(e) => setOfficeNumber(e.target.value)}
                    placeholder="e.g. Block C, Room 402"
                    className="w-full pl-11 pr-4 py-3 bg-white border border-[#c3c6d7] rounded-xl font-body-md text-[#191b23] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-[#737686]/40 shadow-sm shadow-[#c3c6d7]/10"
                  />
                </div>
              </div>
            )}

            {/* Password */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="font-label-caps text-xs font-semibold text-[#737686] tracking-wider uppercase block ml-1">
                  Password
                </label>
                <div className="relative group">
                  <MdLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#737686] group-focus-within:text-primary transition-colors text-lg" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-11 pr-11 py-3 bg-white border border-[#c3c6d7] rounded-xl font-body-md text-[#191b23] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-[#737686]/40 shadow-sm shadow-[#c3c6d7]/10"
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

              <div className="space-y-1.5">
                <label className="font-label-caps text-xs font-semibold text-[#737686] tracking-wider uppercase block ml-1">
                  Confirm Password
                </label>
                <div className="relative group">
                  <MdLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#737686] group-focus-within:text-primary transition-colors text-lg" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-11 pr-11 py-3 bg-white border border-[#c3c6d7] rounded-xl font-body-md text-[#191b23] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-[#737686]/40 shadow-sm shadow-[#c3c6d7]/10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#737686] hover:text-primary transition-colors"
                  >
                    {showConfirmPassword ? (
                      <MdVisibilityOff className="text-lg" />
                    ) : (
                      <MdVisibility className="text-lg" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Terms and Conditions Checkbox */}
            <div className="flex items-start gap-2.5 px-1 py-1">
              <input
                type="checkbox"
                required
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="mt-1 rounded border-[#c3c6d7] text-primary focus:ring-primary h-4.5 w-4.5"
              />
              <p className="font-body-sm text-[#434655]">
                I agree to the institutional{" "}
                <a className="font-bold text-primary hover:underline cursor-pointer">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a className="font-bold text-primary hover:underline cursor-pointer">
                  Privacy Policy
                </a>
                .
              </p>
            </div>

            {/* Submit CTA Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 px-4 bg-primary text-white font-bold rounded-xl shadow-md hover:bg-primary-container transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed group shadow-primary/10 mt-2"
            >
              <span>{loading ? "Registering account..." : "Create Account"}</span>
              {!loading && (
                <MdArrowForward className="text-lg group-hover:translate-x-1 transition-transform" />
              )}
            </button>
          </form>

          {/* Footer Navigation */}
          <footer className="mt-6 flex flex-col gap-6 text-center">
            <p className="font-body-sm text-[#434655]">
              Already registered?{" "}
              <button
                onClick={() => navigate("/")}
                className="font-bold text-primary hover:underline bg-transparent border-none cursor-pointer p-0"
              >
                Sign in here
              </button>
            </p>

            <div className="flex flex-col items-center gap-2 rounded-xl border border-[#c3c6d7]/30 bg-white p-4 text-center">
              <p className="font-label-caps text-[9px] text-[#737686] font-bold tracking-widest leading-none">
                SECURE INSTITUTIONAL ACCESS GATEWAY V2.4.0
              </p>
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
}