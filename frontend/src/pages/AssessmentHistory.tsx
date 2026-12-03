import API_BASE_URL from '../api';

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  BrainCircuit,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  LoaderCircle,
  RefreshCw,
} from 'lucide-react';

interface AssessmentRecord {
  _id: string;
  assessmentType?: 'quick' | 'detailed';
  totalQuestions?: number;
  answers: {
    question: string;
    category: string;
    answer: string;
  }[];
  completedAt: string;
}

interface HistoryResponse {
  message: string;
  totalAssessments: number;
  assessments: AssessmentRecord[];
}

function AssessmentHistory() {
  const navigate = useNavigate();

  const [history, setHistory] = useState<AssessmentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchHistory = async () => {
    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/login');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const response = await fetch(
        `${API_BASE_URL}/api/assessments/history`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data: HistoryResponse = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || 'Unable to retrieve assessment history.'
        );
      }

      setHistory(data.assessments || []);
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
    fetchHistory();
  }, []);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getAssessmentName = (type?: string) => {
    if (type === 'quick') return 'Quick Assessment';
    if (type === 'detailed') return 'Detailed Assessment';
    return 'Career Assessment';
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <LoaderCircle
            className="mx-auto animate-spin text-teal-700"
            size={40}
          />
          <p className="mt-4 text-slate-600">
            Loading your assessment history...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-5xl">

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
              <ClipboardList size={30} />
            </div>

            <div>
              <p className="text-sm text-teal-100">
                CareerSaathi AI
              </p>
              <h1 className="text-2xl font-bold sm:text-3xl">
                Assessment History
              </h1>
            </div>
          </div>

          <p className="mt-5 max-w-2xl leading-7 text-teal-50">
            View your completed career assessments and keep track of your
            career exploration journey.
          </p>
        </div>

        {/* SUMMARY */}
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <BrainCircuit className="text-teal-700" size={25} />
            <p className="mt-4 text-sm text-slate-500">
              Total completed assessments
            </p>
            <h2 className="mt-1 text-3xl font-bold text-slate-900">
              {history.length}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <CheckCircle2 className="text-teal-700" size={25} />
            <p className="mt-4 text-sm text-slate-500">
              Latest assessment
            </p>
            <h2 className="mt-1 text-xl font-bold text-slate-900">
              {history.length > 0
                ? getAssessmentName(history[0].assessmentType)
                : 'Not available'}
            </h2>
          </div>
        </div>

        {/* ERROR */}
        {error && (
          <div className="mt-7 rounded-xl border border-red-200 bg-red-50 p-5">
            <p className="text-sm text-red-700">{error}</p>

            <button
              onClick={fetchHistory}
              className="mt-3 flex items-center gap-2 text-sm font-semibold text-red-700"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        )}

        {/* HISTORY LIST */}
        {!error && (
          <section className="mt-10">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                <CalendarDays size={24} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Your Previous Attempts
                </h2>
                <p className="text-sm text-slate-500">
                  Sorted from newest to oldest
                </p>
              </div>
            </div>

            {history.length === 0 ? (
              <div className="mt-5 rounded-xl border border-slate-200 bg-white p-8 text-center">
                <ClipboardList
                  className="mx-auto text-slate-400"
                  size={42}
                />

                <h3 className="mt-4 font-bold text-slate-800">
                  No assessment history yet
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Complete your first career assessment to see it here.
                </p>

                <button
                  onClick={() => navigate('/assessment')}
                  className="mt-5 rounded-lg bg-teal-700 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-800"
                >
                  Start Assessment
                </button>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                {history.map((item, index) => (
                  <div
                    key={item._id}
                    className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                          <BrainCircuit size={24} />
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-bold text-slate-900">
                              {getAssessmentName(item.assessmentType)}
                            </h3>

                            {index === 0 && (
                              <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
                                Latest
                              </span>
                            )}
                          </div>

                          <p className="mt-2 text-sm text-slate-500">
                            {formatDate(item.completedAt)}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-lg bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700">
                        {item.totalQuestions || item.answers?.length || 0}{' '}
                        questions
                      </div>
                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <p className="text-sm text-slate-500">
                        Answers saved
                      </p>

                      <p className="mt-1 font-semibold text-slate-800">
                        {item.answers?.length || 0} responses
                      </p>

                      {index === 0 && (
                        <button
                          onClick={() => navigate('/assessment-results')}
                          className="mt-4 rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800"
                        >
                          View Latest Results
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={() => navigate('/assessment')}
            className="rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800"
          >
            Take Another Assessment
          </button>

          <button
            onClick={fetchHistory}
            className="flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-white"
          >
            <RefreshCw size={16} />
            Refresh History
          </button>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Your assessment history is retrieved from your account's saved
          records.
        </p>

      </div>
    </div>
  );
}

export default AssessmentHistory;
