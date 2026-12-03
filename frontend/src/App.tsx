
import { useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
} from 'react-router-dom';

import Login from './pages/login';
import Register from './pages/register';
import VerifyEmail from './pages/VerifyEmail';
import Dashboard from './pages/Dashboard';
import Assessment from './pages/Assessment';
import AssessmentChoice from './pages/AssessmentChoice';
import ExploreCareers from './pages/ExploreCareers';
import CareerRoadmap from './pages/CareerRoadmap';
import CareerCounsellor from './pages/CareerCounsellor';
import AssessmentResults from './pages/AssessmentResults';
import AssessmentHistory from './pages/AssessmentHistory';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import AdminDashboard from './pages/AdminDashboard';

import {
  ArrowRight,
  BrainCircuit,
  GraduationCap,
  Users,
  BriefcaseBusiness,
  TrendingUp,
  ShieldCheck,
  MessageCircle,
  Menu,
  X,
  ChevronRight,
  BookOpen,
  Sparkles,
  MapPin,
  CheckCircle2,
  Globe2,
} from 'lucide-react';

const careers = [
  {
    title: 'Healthcare',
    subtitle: 'Build a career in healthcare services.',
    icon: <ShieldCheck size={25} />,
    color: 'bg-emerald-50 text-emerald-700',
    tag: 'High social impact',
  },
  {
    title: 'Information Technology',
    subtitle: 'Explore digital and technology careers.',
    icon: <BrainCircuit size={25} />,
    color: 'bg-blue-50 text-blue-700',
    tag: 'Growing opportunities',
  },
  {
    title: 'Skilled Trades',
    subtitle: 'Turn practical skills into a profession.',
    icon: <BriefcaseBusiness size={25} />,
    color: 'bg-orange-50 text-orange-700',
    tag: 'Industry focused',
  },
  {
    title: 'Business & Finance',
    subtitle: 'Discover business and financial careers.',
    icon: <TrendingUp size={25} />,
    color: 'bg-purple-50 text-purple-700',
    tag: 'Career progression',
  },
];

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-700 text-white">
              <GraduationCap size={26} />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight">
                CareerSaathi<span className="text-teal-700"> AI</span>
              </h1>
              <p className="text-[10px] font-medium tracking-widest text-slate-500">
                CAREER INTELLIGENCE PLATFORM
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#home" className="text-sm font-medium text-slate-600 hover:text-teal-700">Home</a>
            <a href="#careers" className="text-sm font-medium text-slate-600 hover:text-teal-700">Explore Careers</a>
            <a href="#about" className="text-sm font-medium text-slate-600 hover:text-teal-700">About Us</a>
            <a href="#parents" className="text-sm font-medium text-slate-600 hover:text-teal-700">For Parents</a>
          </div>

          {/* DESKTOP AUTH BUTTONS */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={() => navigate('/login')}
              className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Log in
            </button>

            <button
              onClick={() => navigate('/register')}
              className="rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
            >
              Get Started <ArrowRight className="ml-2 inline" size={16} />
            </button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {/* MOBILE NAVIGATION */}
        {menuOpen && (
          <div className="space-y-4 border-t border-slate-100 bg-white p-6 md:hidden">
            <a onClick={() => setMenuOpen(false)} href="#home" className="block">Home</a>
            <a onClick={() => setMenuOpen(false)} href="#careers" className="block">Explore Careers</a>
            <a onClick={() => setMenuOpen(false)} href="#about" className="block">About Us</a>
            <a onClick={() => setMenuOpen(false)} href="#parents" className="block">For Parents</a>

            <button
              onClick={() => {
                setMenuOpen(false);
                navigate('/login');
              }}
              className="w-full rounded-lg border border-slate-300 p-3 font-semibold text-slate-700"
            >
              Log in
            </button>

            <button
              onClick={() => {
                setMenuOpen(false);
                navigate('/register');
              }}
              className="w-full rounded-lg bg-teal-700 p-3 font-semibold text-white"
            >
              Get Started
            </button>
          </div>
        )}
      </header>

      {/* HERO */}
      <main>
        <section id="home" className="relative overflow-hidden bg-slate-50">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-28">

            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-4 py-2 text-xs font-semibold text-teal-800">
                <Sparkles size={15} />
                AI-POWERED CAREER INTELLIGENCE
              </div>

              <h2 className="max-w-xl text-5xl font-bold leading-tight tracking-tight text-slate-900 md:text-6xl">
                Your Future.
                <span className="block text-teal-700">Your Skills.</span>
                Your Career.
              </h2>

              <p className="mt-7 max-w-lg text-lg leading-8 text-slate-600">
                Discover meaningful career opportunities through intelligent
                recommendations, reliable information and personalised guidance
                for students and families.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#careers"
                  className="rounded-xl bg-teal-700 px-7 py-4 font-semibold text-white shadow-lg shadow-teal-900/10 transition hover:bg-teal-800"
                >
                  Explore Careers <ArrowRight className="ml-2 inline" size={18} />
                </a>

                <a
                  href="#about"
                  className="rounded-xl border border-slate-300 bg-white px-7 py-4 font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  Discover Our Platform
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-teal-700" />
                  Evidence-based guidance
                </span>
                <span className="flex items-center gap-2">
                  <Globe2 size={17} className="text-teal-700" />
                  English & Hindi
                </span>
              </div>
            </div>

            {/* HERO FEATURE CARD */}
            <div className="relative">
              <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-teal-100 blur-3xl" />

              <div className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl shadow-slate-900/5 md:p-9">

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Career discovery</p>
                    <h3 className="mt-1 text-2xl font-bold">Find your direction</h3>
                  </div>

                  <div className="rounded-2xl bg-teal-50 p-3 text-teal-700">
                    <BrainCircuit size={30} />
                  </div>
                </div>

                <div className="mt-8 space-y-5">
                  <div className="rounded-2xl bg-slate-50 p-5">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                        <GraduationCap size={23} />
                      </div>
                      <div>
                        <p className="font-semibold">Understand your interests</p>
                        <p className="mt-1 text-sm text-slate-500">Discover your strengths and preferences.</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-5">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-purple-100 p-3 text-purple-700">
                        <Sparkles size={23} />
                      </div>
                      <div>
                        <p className="font-semibold">Get intelligent recommendations</p>
                        <p className="mt-1 text-sm text-slate-500">Explore careers that match your profile.</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-5">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-orange-100 p-3 text-orange-700">
                        <TrendingUp size={23} />
                      </div>
                      <div>
                        <p className="font-semibold">Plan your future</p>
                        <p className="mt-1 text-sm text-slate-500">Understand skills, training and career growth.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between rounded-xl bg-teal-700 p-4 text-white">
                  <div>
                    <p className="text-sm text-teal-100">Your journey starts here</p>
                    <p className="mt-1 font-semibold">Make informed career decisions.</p>
                  </div>
                  <ArrowRight size={24} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRUST STRIP */}
        <section className="border-y border-slate-100 bg-white py-8">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 text-center md:grid-cols-4">
            <div>
              <BrainCircuit className="mx-auto text-teal-700" size={26} />
              <p className="mt-2 font-semibold">AI-powered</p>
              <p className="text-xs text-slate-500">Career matching</p>
            </div>

            <div>
              <BookOpen className="mx-auto text-teal-700" size={26} />
              <p className="mt-2 font-semibold">Evidence-based</p>
              <p className="text-xs text-slate-500">Career information</p>
            </div>

            <div>
              <Users className="mx-auto text-teal-700" size={26} />
              <p className="mt-2 font-semibold">Family-focused</p>
              <p className="text-xs text-slate-500">Decision support</p>
            </div>

            <div>
              <Globe2 className="mx-auto text-teal-700" size={26} />
              <p className="mt-2 font-semibold">Multilingual</p>
              <p className="text-xs text-slate-500">English and Hindi</p>
            </div>
          </div>
        </section>

        {/* CAREERS */}
        <section id="careers" className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-widest text-teal-700">
                Discover opportunities
              </p>

              <h2 className="mt-4 text-4xl font-bold tracking-tight">
                Explore career possibilities
              </h2>

              <p className="mt-5 leading-7 text-slate-500">
                Vocational education opens doors to diverse career opportunities.
                Explore different sectors and discover where your skills can take you.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {careers.map((career) => (
                <article
                  key={career.title}
                  className="group rounded-2xl border border-slate-200 p-6 transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-slate-900/5"
                >
                  <div className={`inline-flex rounded-xl p-3 ${career.color}`}>
                    {career.icon}
                  </div>

                  <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-teal-700">
                    {career.tag}
                  </p>

                  <h3 className="mt-2 text-lg font-bold">{career.title}</h3>

                  <p className="mt-3 min-h-12 text-sm leading-6 text-slate-500">
                    {career.subtitle}
                  </p>

                  <a
                    href="#about"
                    className="mt-6 inline-flex items-center text-sm font-semibold text-teal-700"
                  >
                    Discover more
                    <ChevronRight className="ml-1 transition group-hover:translate-x-1" size={17} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* AI COUNSELLOR */}
        <section id="about" className="bg-slate-50 py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-2">

            <div className="rounded-3xl bg-slate-900 p-8 text-white md:p-12">
              <div className="inline-flex rounded-xl bg-teal-500/20 p-4 text-teal-300">
                <MessageCircle size={34} />
              </div>

              <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-teal-300">
                Meet your AI counsellor
              </p>

              <h3 className="mt-4 text-3xl font-bold leading-snug">
                Career guidance that speaks your language.
              </h3>

              <p className="mt-5 leading-7 text-slate-300">
                Get help understanding vocational courses, job opportunities,
                skill requirements and career progression in English or Hindi.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full border border-slate-700 px-4 py-2 text-sm">English</span>
                <span className="rounded-full border border-slate-700 px-4 py-2 text-sm">हिन्दी</span>
              </div>
            </div>

            <div>
              <p className="font-bold uppercase tracking-widest text-teal-700 text-sm">
                Beyond traditional career guidance
              </p>

              <h2 className="mt-4 text-4xl font-bold leading-tight">
                Make decisions with clarity and confidence.
              </h2>

              <p className="mt-6 leading-8 text-slate-500">
                CareerSaathi AI combines intelligent recommendations, verified
                information and human counselling to help families understand
                vocational education opportunities.
              </p>

              <div className="mt-8 space-y-5">
                {[
                  'Personalised career recommendations',
                  'Transparent placement and earnings information',
                  'Interactive career progression pathways',
                  'Human counsellor support',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 shrink-0 text-teal-700" size={20} />
                    <p className="font-medium text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PARENTS */}
        <section id="parents" className="bg-white py-24">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-3xl border border-teal-100 bg-teal-50 p-8 md:flex-row md:items-center md:p-14">

            <div className="max-w-2xl">
              <div className="flex items-center gap-2 font-semibold text-teal-800">
                <Users size={20} /> For students and families
              </div>

              <h2 className="mt-5 text-3xl font-bold leading-tight md:text-4xl">
                A better career decision begins with a better conversation.
              </h2>

              <p className="mt-5 leading-7 text-slate-600">
                Help families understand career opportunities, earning potential,
                skill development and long-term career progression together.
              </p>
            </div>

            <button
              onClick={() => navigate('/register')}
              className="shrink-0 rounded-xl bg-teal-700 px-7 py-4 font-semibold text-white transition hover:bg-teal-800"
            >
              Discover Family Support <ArrowRight className="ml-2 inline" size={18} />
            </button>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-slate-900 py-20 text-center text-white">
          <div className="mx-auto max-w-3xl px-6">
            <MapPin className="mx-auto text-teal-400" size={32} />

            <h2 className="mt-6 text-3xl font-bold md:text-4xl">
              Your future deserves an informed decision.
            </h2>

            <p className="mt-5 leading-7 text-slate-300">
              Explore skills, discover opportunities and take your first step
              towards a meaningful career.
            </p>

            <button
              onClick={() => navigate('/register')}
              className="mt-8 inline-flex items-center rounded-xl bg-teal-600 px-8 py-4 font-semibold text-white hover:bg-teal-500"
            >
              Start Your Journey <ArrowRight className="ml-2" size={18} />
            </button>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 py-8 text-center text-sm text-slate-400">
        <p className="font-semibold text-white">CareerSaathi AI</p>
        <p className="mt-2">
          Right Skills. Right Career. Right Future.
        </p>
        <p className="mt-4">
          © 2026 CareerSaathi AI · Capstone Research Project
        </p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Assessment routes */}
        <Route path="/assessment" element={<AssessmentChoice />} />
        <Route path="/assessment/quick" element={<Assessment />} />
        <Route path="/assessment/detailed" element={<Assessment />} />
        <Route path="/assessment-results" element={<AssessmentResults />} />
        <Route path="/assessment-history" element={<AssessmentHistory />} />

        {/* Career routes */}
        <Route path="/careers" element={<ExploreCareers />} />
        <Route path="/roadmap" element={<CareerRoadmap />} />
        <Route path="/counsellor" element={<CareerCounsellor />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
<Route path="/reset-password" element={<ResetPassword />} />
<Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
