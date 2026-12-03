import API_BASE_URL from '../api';

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  BrainCircuit,
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  Lightbulb,
  LoaderCircle,
  RefreshCw,
  TrendingUp,
} from 'lucide-react';

import { careers } from '../data/careers.ts';
import type { Career } from '../data/careers.ts';

interface AssessmentAnswer {
  question: string;
  category: string;
  answer: string;
}

interface AssessmentData {
  assessmentType?: 'quick' | 'detailed';
  totalQuestions?: number;
  answers: AssessmentAnswer[];
  completedAt: string;
}

const themeKeywords: Record<string, string[]> = {
  Technology: [
    'technical', 'computer', 'technology', 'coding', 'code',
    'software', 'logical', 'problem-solving', 'problem solving',
    'mathematics', 'science', 'data', 'innovation', 'analytical',
    'network', 'cloud', 'it and software',
  ],

  Design: [
    'design', 'creative', 'creativity', 'artistic', 'content',
    'visual', 'imagination', 'colour', 'color', 'drawing',
  ],

  Business: [
    'business', 'management', 'leadership', 'organising',
    'organisation', 'organizing', 'financial', 'finance',
    'economics', 'marketing', 'entrepreneur',
  ],

  Healthcare: [
    'helping', 'guiding people', 'patient', 'healthcare',
    'care', 'empathy', 'social', 'psychology',
  ],

  'Skilled Trades': [
    'tools', 'machines', 'practical', 'hands-on', 'hands on',
    'repair', 'electrical', 'workshop', 'field', 'mechanic',
    'building', 'experimenting',
  ],

  Analytics: [
    'research', 'facts', 'excel', 'sql', 'statistics',
    'analytical', 'analysis', 'numbers',
  ],
};

const careerThemes: Record<string, string[]> = {
  'web-developer': ['Technology', 'Design'],
  'cloud-engineer': ['Technology', 'Analytics'],
  'data-analyst': ['Technology', 'Analytics', 'Business'],
  'graphic-designer': ['Design'],
  electrician: ['Skilled Trades'],
  'healthcare-assistant': ['Healthcare'],
  'digital-marketer': ['Business', 'Design'],
  'accounting-assistant': ['Business', 'Analytics'],
  'solar-technician': ['Skilled Trades', 'Technology'],
  'automobile-technician': ['Skilled Trades', 'Technology'],
};

const categoryWeights: Record<string, number> = {
  'Your Interests': 3,
  'Your Skills': 3,
  'Career Goals': 3,
  'Work Preferences': 2,
  'Learning Style': 1,
  'Personal Preferences': 2,
};

function getCareerRecommendations(
  answers: AssessmentAnswer[]
): Career[] {
  const scores: Record<string, number> = {};

  Object.keys(themeKeywords).forEach((theme) => {
    scores[theme] = 0;
  });

  answers.forEach((item) => {
    const answerText = item.answer.toLowerCase();
    const weight = categoryWeights[item.category] || 1;

    Object.entries(themeKeywords).forEach(([theme, keywords]) => {
      const matches = keywords.filter((keyword) =>
        answerText.includes(keyword)
      );

      if (matches.length > 0) {
        scores[theme] += weight;
      }
    });
  });

  const rankedCareers = careers
    .map((career) => {
      const themes = careerThemes[career.id] || [];

      const score = themes.reduce(
        (total, theme) => total + scores[theme],
        0
      );

      return { career, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return rankedCareers.slice(0, 3).map((item) => item.career);
}

function AssessmentResults() {
  const navigate = useNavigate();

  const [assessment, setAssessment] = useState<AssessmentData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchResults = async () => {
    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/login');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const response = await fetch(
        `${API_BASE_URL}/api/assessments/my-assessment`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || 'Unable to retrieve assessment results.'
        );
      }

      setAssessment(data.assessment);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResults();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <LoaderCircle
            className="mx-auto animate-spin text-teal-700"
            size={40}
          />
          <p className="mt-4 font-medium text-slate-600">
            Preparing your career results...
          </p>
        </div>
      </div>
    );
  }

  if (error || !assessment) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-5">
        <div className="w-full max-w-md rounded-2xl border bg-white p-8 text-center shadow-sm">
          <BrainCircuit className="mx-auto text-teal-700" size={42} />

          <h1 className="mt-5 text-xl font-bold text-slate-900">
            Results not available
          </h1>

          <p className="mt-3 text-sm text-slate-500">
            {error || 'No completed assessment was found.'}
          </p>

          <button
            onClick={() => navigate('/assessment')}
            className="mt-6 rounded-lg bg-teal-700 px-6 py-3 font-semibold text-white hover:bg-teal-800"
          >
            Take Assessment
          </button>

          <button
            onClick={fetchResults}
            className="mt-3 flex w-full items-center justify-center gap-2 text-sm font-semibold text-teal-700"
          >
            <RefreshCw size={16} />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const answers = assessment.answers || [];
  const recommendations = getCareerRecommendations(answers);

  const groupedAnswers = answers.reduce(
    (groups: Record<string, AssessmentAnswer[]>, item) => {
      if (!groups[item.category]) {
        groups[item.category] = [];
      }

      groups[item.category].push(item);
      return groups;
    },
    {}
  );

  const completedDate = assessment.completedAt
    ? new Date(assessment.completedAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : 'Date unavailable';

  const assessmentName =
    assessment.assessmentType === 'quick'
      ? 'Quick Assessment'
      : assessment.assessmentType === 'detailed'
        ? 'Detailed Assessment'
        : 'Career Assessment';

  return (
    <div className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-5xl">

        {/* HEADER */}
        <button
          onClick={() => navigate('/dashboard')}
          className="mb-8 flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-teal-700"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="rounded-2xl bg-teal-800 p-7 text-white sm:p-10">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white/15 p-3">
              <GraduationCap size={30} />
            </div>

            <div>
              <p className="text-sm text-teal-100">
                CareerSaathi AI
              </p>
              <h1 className="text-2xl font-bold sm:text-3xl">
                Your Assessment Results
              </h1>
            </div>
          </div>

          <p className="mt-5 max-w-2xl leading-7 text-teal-50">
            Explore your responses, understand your preferences and discover
            career options that may suit your interests.
          </p>
        </div>

        {/* ASSESSMENT SUMMARY */}
        <div className="mt-7 grid gap-4 sm:grid-cols-3">

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <BrainCircuit className="text-teal-700" size={24} />
            <p className="mt-4 text-sm text-slate-500">
              Assessment completed
            </p>
            <h2 className="mt-1 font-bold text-slate-900">
              {assessmentName}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <CheckCircle2 className="text-teal-700" size={24} />
            <p className="mt-4 text-sm text-slate-500">
              Questions answered
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              {answers.length}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <CalendarDays className="text-teal-700" size={24} />
            <p className="mt-4 text-sm text-slate-500">
              Completion date
            </p>
            <h2 className="mt-1 font-bold text-slate-900">
              {completedDate}
            </h2>
          </div>

        </div>

        {/* ANSWER SUMMARY */}
        <section className="mt-10">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <BookOpen size={24} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Your Career Profile
              </h2>
              <p className="text-sm text-slate-500">
                A summary of the answers you submitted
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {Object.entries(groupedAnswers).map(([category, items]) => (
              <div
                key={category}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <h3 className="font-bold text-teal-800">
                  {category}
                </h3>

                <div className="mt-4 space-y-4">
                  {items.map((item, index) => (
                    <div key={`${category}-${index}`}>
                      <p className="text-sm text-slate-500">
                        {item.question}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-800">
                        {item.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CAREER RECOMMENDATIONS */}
        <section className="mt-12">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-purple-50 p-3 text-purple-700">
              <TrendingUp size={24} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Suggested Career Paths
              </h2>
              <p className="text-sm text-slate-500">
                Career options matched to themes in your answers
              </p>
            </div>
          </div>

          {recommendations.length > 0 ? (
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {recommendations.map((career) => (
                <div
                  key={career.id}
                  className="flex flex-col rounded-xl border border-slate-200 bg-white p-5"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                      <BriefcaseBusiness size={23} />
                    </div>

                    <span className="text-xs font-semibold text-teal-700">
                      {career.category}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {career.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-500">
                    {career.description}
                  </p>

                  <div className="mt-5">
                    <p className="text-sm font-bold text-slate-800">
                      Suggested courses
                    </p>

                    <ul className="mt-2 space-y-2">
                      {career.courses.slice(0, 2).map((course) => (
                        <li
                          key={course}
                          className="flex items-start gap-2 text-sm text-slate-600"
                        >
                          <CheckCircle2
                            className="mt-0.5 shrink-0 text-teal-700"
                            size={15}
                          />
                          {course}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() =>
                      navigate(
                        `/roadmap?career=${encodeURIComponent(career.title)}`
                      )
                    }
                    className="mt-6 w-full rounded-lg bg-teal-700 px-4 py-3 text-sm font-semibold text-white hover:bg-teal-800"
                  >
                    View Career Roadmap
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-slate-600">
                We could not identify a clear career theme from these answers.
                Explore the career directory to compare different options.
              </p>

              <button
                onClick={() => navigate('/careers')}
                className="mt-4 rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white"
              >
                Explore All Careers
              </button>
            </div>
          )}
        </section>

        {/* NEXT STEPS */}
        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-amber-50 p-3 text-amber-700">
              <Lightbulb size={24} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Recommended Next Steps
              </h2>
              <p className="text-sm text-slate-500">
                Turn your career exploration into action
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {[
              'Explore the recommended career descriptions and required skills.',
              'Compare courses and training programmes before choosing one.',
              'Practise relevant skills through projects or hands-on learning.',
              'Create a career roadmap and track your learning progress.',
            ].map((step, index) => (
              <div key={step} className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-50 text-sm font-bold text-teal-800">
                  {index + 1}
                </span>
                <p className="pt-1 text-sm leading-6 text-slate-600">
                  {step}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => navigate('/careers')}
              className="rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800"
            >
              Explore Careers
            </button>

            <button
              onClick={() => navigate('/counsellor')}
              className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Talk to Career Counsellor
            </button>

            <button
              onClick={() => navigate('/assessment')}
              className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Retake Assessment
            </button>
          </div>
        </section>

        {/* DISCLAIMER */}
        <p className="mt-6 text-center text-xs leading-6 text-slate-400">
          These career suggestions are based on weighted keyword themes
          in your submitted answers and the career information available
          in CareerSaathi AI. They are exploratory suggestions, not a
          psychological evaluation or a guarantee of career suitability.
        </p>

      </div>
    </div>
  );
}

export default AssessmentResults;
