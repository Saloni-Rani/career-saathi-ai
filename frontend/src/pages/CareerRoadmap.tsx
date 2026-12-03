import API_BASE_URL from '../api';

import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import {
  ArrowLeft,
  Map,
  CheckCircle2,
  Circle,
  Clock,
  Loader2,
  Save,
  Target,
} from 'lucide-react';
import { careers } from '../data/careers.ts';

interface Milestone {
  title: string;
  description: string;
  duration: string;
  completed: boolean;
}

interface RoadmapData {
  careerTitle: string;
  description: string;
  milestones: Milestone[];
}

function CareerRoadmap() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const requestedCareer = searchParams.get('career');

  const [careerTitle, setCareerTitle] = useState(
    requestedCareer || ''
  );
  const [roadmap, setRoadmap] = useState<RoadmapData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const token = localStorage.getItem('token');

  useEffect(() => {
    const loadRoadmap = async () => {
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        const response = await axios.get(
          `${API_BASE_URL}/api/roadmap`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setRoadmap(response.data.roadmap);
        setCareerTitle(response.data.roadmap.careerTitle);
      } catch (err) {
        if (axios.isAxiosError(err) && err.response?.status !== 404) {
          setError(
            err.response?.data?.message ||
              'Unable to load your roadmap.'
          );
        }
      } finally {
        setLoading(false);
      }
    };

    loadRoadmap();
  }, [token, navigate]);

  const generateRoadmap = (title: string) => {
    const career = careers.find(
      (item) => item.title === title
    );

    if (!career) {
      setError('Please select a career from the available catalogue.');
      return;
    }

    const milestones: Milestone[] = [
      {
        title: 'Understand the Career',
        description: `Learn about ${career.title}, its responsibilities and available opportunities.`,
        duration: 'Week 1',
        completed: false,
      },
      {
        title: 'Build Foundation Skills',
        description: `Start learning: ${career.skills.slice(0, 3).join(', ')}.`,
        duration: 'Weeks 2–4',
        completed: false,
      },
      {
        title: 'Develop Technical Skills',
        description: `Practise the important skills: ${career.skills.join(', ')}.`,
        duration: 'Months 2–3',
        completed: false,
      },
      {
        title: 'Complete Relevant Training',
        description: `Explore training options: ${career.courses.join(', ')}.`,
        duration: 'Months 3–5',
        completed: false,
      },
      {
        title: 'Build Practical Experience',
        description:
          'Complete practical projects, assignments or supervised hands-on training relevant to this career.',
        duration: 'Months 5–6',
        completed: false,
      },
      {
        title: 'Prepare for Opportunities',
        description: `Prepare your resume and explore opportunities such as ${career.opportunities.join(', ')}.`,
        duration: 'Month 6 onwards',
        completed: false,
      },
    ];

    setCareerTitle(title);
    setError('');
    setRoadmap({
      careerTitle: title,
      description: career.description,
      milestones,
    });
  };

  const toggleMilestone = (index: number) => {
    if (!roadmap) return;

    const updatedMilestones = roadmap.milestones.map(
      (milestone, i) =>
        i === index
          ? { ...milestone, completed: !milestone.completed }
          : milestone
    );

    setRoadmap({
      ...roadmap,
      milestones: updatedMilestones,
    });
  };

  const saveRoadmap = async () => {
    if (!roadmap || !token) return;

    setSaving(true);
    setError('');

    try {
      const response = await axios.put(
        `${API_BASE_URL}/api/roadmap`,
        roadmap,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setRoadmap(response.data.roadmap);
      setCareerTitle(response.data.roadmap.careerTitle);
      alert('Your career roadmap has been saved successfully!');
    } catch (err) {
      setError(
        axios.isAxiosError(err)
          ? err.response?.data?.message || 'Unable to save roadmap.'
          : 'Unable to save roadmap.'
      );
    } finally {
      setSaving(false);
    }
  };

  const completedCount =
    roadmap?.milestones.filter((item) => item.completed).length || 0;

  const totalCount = roadmap?.milestones.length || 0;

  const progress =
    totalCount > 0
      ? Math.round((completedCount / totalCount) * 100)
      : 0;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="animate-spin text-teal-700" size={35} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="flex items-center justify-between border-b bg-white px-6 py-4">
        <h1 className="text-xl font-bold text-slate-900">
          CareerSaathi <span className="text-teal-700">AI</span>
        </h1>

        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold hover:bg-slate-100"
        >
          <ArrowLeft size={17} /> Dashboard
        </button>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
          Your Career Journey
        </p>

        <h2 className="mt-3 text-3xl font-bold text-slate-900">
          Career Roadmap
        </h2>

        <p className="mt-3 text-slate-500">
          Turn your career goal into manageable learning milestones
          and track your progress.
        </p>

        <div className="mt-8 rounded-2xl border bg-white p-6 shadow-sm">
          <label className="font-semibold text-slate-800">
            Select Your Target Career
          </label>

          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
            <select
              value={careerTitle}
              onChange={(e) => setCareerTitle(e.target.value)}
              className="w-full rounded-lg border bg-white px-4 py-3 outline-none focus:border-teal-600"
            >
              <option value="">Choose a career</option>
              {careers.map((career) => (
                <option key={career.id} value={career.title}>
                  {career.title}
                </option>
              ))}
            </select>

            <button
              onClick={() => generateRoadmap(careerTitle)}
              disabled={!careerTitle}
              className="rounded-lg bg-teal-700 px-6 py-3 font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Generate Roadmap
            </button>
          </div>
        </div>

        {error && (
          <p className="mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700">
            {error}
          </p>
        )}

        {roadmap ? (
          <>
            <div className="mt-8 rounded-2xl bg-teal-800 p-7 text-white">
              <div className="flex items-center gap-3">
                <Target size={30} />
                <div>
                  <p className="text-sm text-teal-100">
                    Your Target Career
                  </p>
                  <h3 className="text-2xl font-bold">
                    {roadmap.careerTitle}
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-sm leading-6 text-teal-100">
                {roadmap.description}
              </p>

              <div className="mt-7 flex items-center justify-between">
                <span className="font-semibold">Your Progress</span>
                <span className="text-2xl font-bold">{progress}%</span>
              </div>

              <div className="mt-3 h-3 overflow-hidden rounded-full bg-teal-950/40">
                <div
                  className="h-full rounded-full bg-white transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p className="mt-3 text-sm text-teal-100">
                {completedCount} of {totalCount} milestones completed
              </p>
            </div>

            <div className="mt-8 rounded-2xl border bg-white p-7">
              <div className="flex items-center gap-3">
                <Map className="text-teal-700" size={25} />
                <h3 className="text-xl font-bold text-slate-900">
                  Your Learning Journey
                </h3>
              </div>

              <div className="mt-8 space-y-7">
                {roadmap.milestones.map((milestone, index) => (
                  <div key={`${milestone.title}-${index}`} className="flex gap-4">
                    <button
                      onClick={() => toggleMilestone(index)}
                      className="mt-1 shrink-0"
                      aria-label={
                        milestone.completed
                          ? 'Mark milestone incomplete'
                          : 'Mark milestone complete'
                      }
                    >
                      {milestone.completed ? (
                        <CheckCircle2
                          size={27}
                          className="text-teal-700"
                        />
                      ) : (
                        <Circle
                          size={27}
                          className="text-slate-400"
                        />
                      )}
                    </button>

                    <div className="flex-1 border-b pb-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4
                          className={`font-bold ${
                            milestone.completed
                              ? 'text-teal-700'
                              : 'text-slate-900'
                          }`}
                        >
                          {index + 1}. {milestone.title}
                        </h4>

                        <span className="flex items-center gap-1 text-xs text-slate-500">
                          <Clock size={14} />
                          {milestone.duration}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        {milestone.description}
                      </p>

                      <p className="mt-3 text-xs font-semibold text-teal-700">
                        {milestone.completed
                          ? 'COMPLETED'
                          : 'PENDING'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={saveRoadmap}
                disabled={saving}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 py-3 font-semibold text-white hover:bg-teal-800 disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 className="animate-spin" size={18} />
                ) : (
                  <Save size={18} />
                )}
                {saving ? 'Saving...' : 'Save My Progress'}
              </button>
            </div>
          </>
        ) : (
          <div className="mt-8 rounded-2xl border bg-white p-10 text-center">
            <Map className="mx-auto text-teal-700" size={42} />
            <h3 className="mt-4 text-xl font-bold text-slate-900">
              Start Your Career Journey
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Select a career above to generate your personalised
              learning roadmap.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default CareerRoadmap;
