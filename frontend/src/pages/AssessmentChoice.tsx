
import { useNavigate } from 'react-router-dom';
import {
  Clock,
  Zap,
  BrainCircuit,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

const AssessmentChoice = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-5xl">

        <button
          onClick={() => navigate('/dashboard')}
          className="mb-8 text-sm font-medium text-slate-600 hover:text-teal-700"
        >
          ← Back to Dashboard
        </button>

        <div className="mb-12 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">
            <BrainCircuit size={34} />
          </div>

          <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Choose Your Career Assessment
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Discover career opportunities based on your interests,
            skills, personality and goals. Choose the assessment
            that works best for you.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">

          {/* QUICK ASSESSMENT */}
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <Zap size={30} />
            </div>

            <h2 className="text-2xl font-bold text-slate-900">
              Quick Assessment
            </h2>

            <p className="mt-2 text-slate-600">
              Get a quick understanding of your career interests
              and explore suitable career options.
            </p>

            <div className="my-6 flex items-center gap-5">
              <div>
                <p className="text-3xl font-bold text-emerald-700">
                  6
                </p>
                <p className="text-sm text-slate-500">Questions</p>
              </div>

              <div className="h-10 w-px bg-slate-200" />

              <div>
                <p className="flex items-center gap-1 font-semibold text-slate-800">
                  <Clock size={16} /> 2–3 min
                </p>
                <p className="text-sm text-slate-500">Estimated time</p>
              </div>
            </div>

            <ul className="mb-8 space-y-3">
              {[
                'Understand your basic interests',
                'Identify your preferred work style',
                'Get initial career suggestions',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                  <CheckCircle2 size={17} className="shrink-0 text-emerald-600" />
                  {item}
                </li>
              ))}
            </ul>

            <button
              onClick={() => navigate('/assessment/quick')}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 font-semibold text-white transition hover:bg-emerald-800"
            >
              Start Quick Assessment <ArrowRight size={18} />
            </button>
          </div>

          {/* DETAILED ASSESSMENT */}
          <div className="rounded-2xl border border-teal-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
              <BrainCircuit size={30} />
            </div>

            <h2 className="text-2xl font-bold text-slate-900">
              Detailed Assessment
            </h2>

            <p className="mt-2 text-slate-600">
              Explore your interests, abilities, learning style
              and career goals through a detailed assessment.
            </p>

            <div className="my-6 flex items-center gap-5">
              <div>
                <p className="text-3xl font-bold text-teal-700">
                  30
                </p>
                <p className="text-sm text-slate-500">Questions</p>
              </div>

              <div className="h-10 w-px bg-slate-200" />

              <div>
                <p className="flex items-center gap-1 font-semibold text-slate-800">
                  <Clock size={16} /> 8–12 min
                </p>
                <p className="text-sm text-slate-500">Estimated time</p>
              </div>
            </div>

            <ul className="mb-8 space-y-3">
              {[
                'Explore your interests and abilities',
                'Understand your work preferences',
                'Get detailed career recommendations',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                  <CheckCircle2 size={17} className="shrink-0 text-teal-600" />
                  {item}
                </li>
              ))}
            </ul>

            <button
              onClick={() => navigate('/assessment/detailed')}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 font-semibold text-white transition hover:bg-teal-800"
            >
              Start Detailed Assessment <ArrowRight size={18} />
            </button>
          </div>

        </div>

        <p className="mt-10 text-center text-sm text-slate-500">
          You can choose either assessment. Both are designed
          to help you explore your career possibilities.
        </p>

      </div>
    </div>
  );
};

export default AssessmentChoice;
