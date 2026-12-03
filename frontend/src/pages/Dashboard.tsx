
import { useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  BrainCircuit,
  BookOpen,
  User,
  LogOut,
  MessageCircle,
  TrendingUp,
  ClipboardCheck,
  History,
  ShieldCheck,
} from 'lucide-react';

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="flex items-center justify-between border-b bg-white px-6 py-4">
        <div className="flex items-center gap-3">
          <GraduationCap size={32} className="text-teal-700" />
          <h1 className="text-xl font-bold">
            CareerSaathi <span className="text-teal-700">AI</span>
          </h1>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold hover:bg-slate-100"
        >
          <LogOut size={17} /> Logout
        </button>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-12">
        <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
          Student Dashboard
        </p>

        <h2 className="mt-3 text-3xl font-bold text-slate-900">
          Welcome, {user.name || 'Student'}!
        </h2>

        <p className="mt-3 text-slate-500">
          Your career journey starts here. Discover your interests,
          explore opportunities and plan your future.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {/* Career Assessment */}
          <div className="rounded-2xl border bg-white p-7 shadow-sm">
            <BrainCircuit size={32} className="text-teal-700" />
            <h3 className="mt-5 text-xl font-bold">Career Assessment</h3>
            <p className="mt-2 text-sm text-slate-500">
              Understand your interests, strengths and skills.
            </p>
            <button
              onClick={() => navigate('/assessment')}
              className="mt-6 rounded-lg bg-teal-700 px-5 py-2.5 font-semibold text-white hover:bg-teal-800"
            >
              Start Assessment →
            </button>
          </div>

          {/* Explore Careers */}
          <div className="rounded-2xl border bg-white p-7 shadow-sm">
            <BookOpen size={32} className="text-blue-700" />
            <h3 className="mt-5 text-xl font-bold">Explore Careers</h3>
            <p className="mt-2 text-sm text-slate-500">
              Discover vocational courses and career opportunities.
            </p>
            <button
              onClick={() => navigate('/careers')}
              className="mt-6 font-semibold text-teal-700 hover:text-teal-900"
            >
              Explore Careers →
            </button>
          </div>

          {/* Career Roadmap */}
          <div className="rounded-2xl border bg-white p-7 shadow-sm">
            <TrendingUp size={32} className="text-purple-700" />
            <h3 className="mt-5 text-xl font-bold">Career Roadmap</h3>
            <p className="mt-2 text-sm text-slate-500">
              Plan your skills, training and career progression.
            </p>
            <button
              onClick={() => navigate('/roadmap')}
              className="mt-6 font-semibold text-teal-700 hover:text-teal-900"
            >
              View Roadmap →
            </button>
          </div>

          {/* Assessment Results */}
          <div className="rounded-2xl border bg-white p-7 shadow-sm">
            <ClipboardCheck size={32} className="text-orange-700" />
            <h3 className="mt-5 text-xl font-bold">Assessment Results</h3>
            <p className="mt-2 text-sm text-slate-500">
              View your assessment summary, career recommendations
              and suggested courses.
            </p>
            <button
              onClick={() => navigate('/assessment-results')}
              className="mt-6 rounded-lg bg-teal-700 px-5 py-2.5 font-semibold text-white hover:bg-teal-800"
            >
              View My Results →
            </button>
          </div>

          {/* Assessment History */}
          <div className="rounded-2xl border bg-white p-7 shadow-sm">
            <History size={32} className="text-indigo-700" />
            <h3 className="mt-5 text-xl font-bold">Assessment History</h3>
            <p className="mt-2 text-sm text-slate-500">
              Track your previous assessments, saved answers and progress.
            </p>
            <button
              onClick={() => navigate('/assessment-history')}
              className="mt-6 rounded-lg bg-teal-700 px-5 py-2.5 font-semibold text-white hover:bg-teal-800"
            >
              View History →
            </button>
          </div>

          {/* Admin Dashboard - Only for Admin */}
          {user.role === 'admin' && (
            <div className="rounded-2xl border border-teal-200 bg-white p-7 shadow-sm">
              <ShieldCheck size={32} className="text-teal-700" />

              <h3 className="mt-5 text-xl font-bold">
                Admin Dashboard
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Manage users, monitor registrations and track platform activity.
              </p>

              <button
                onClick={() => navigate('/admin')}
                className="mt-6 rounded-lg bg-teal-700 px-5 py-2.5 font-semibold text-white hover:bg-teal-800"
              >
                Open Admin Dashboard →
              </button>
            </div>
          )}

        </div>

        {/* Profile */}
        <div className="mt-8 rounded-2xl border bg-white p-7">
          <div className="flex items-center gap-3">
            <User className="text-teal-700" />
            <h3 className="text-lg font-bold">Your Profile</h3>
          </div>

          <p className="mt-4 text-slate-600">
            Name: {user.name || 'Student'}
          </p>
          <p className="mt-2 text-slate-600">
            Email: {user.email || 'Not available'}
          </p>
          <p className="mt-2 text-slate-600">
            Role: {user.role || 'Student'}
          </p>
        </div>

        {/* Career Counsellor */}
        <div className="mt-8 rounded-2xl bg-teal-800 p-8 text-white">
          <MessageCircle size={30} />
          <h3 className="mt-4 text-2xl font-bold">
            Your AI Career Counsellor
          </h3>
          <p className="mt-2 text-teal-100">
            Get career guidance in English and Hindi.
          </p>
          <button
            onClick={() => navigate('/counsellor')}
            className="mt-5 rounded-lg bg-white px-5 py-3 font-semibold text-teal-800 hover:bg-teal-50"
          >
            Chat with Counsellor →
          </button>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
