
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Search,
  BriefcaseBusiness,
  BookOpen,
  GraduationCap,
  Clock,
  ChevronRight,
  X,
} from 'lucide-react';
import { careers } from '../data/careers.ts';

function ExploreCareers() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedCareer, setSelectedCareer] = useState<
    (typeof careers)[number] | null
  >(null);

  const categories = [
    'All',
    ...new Set(careers.map((career) => career.category)),
  ];

  const filteredCareers = useMemo(() => {
    return careers.filter((career) => {
      const matchesCategory =
        category === 'All' || career.category === category;

      const searchableText = [
        career.title,
        career.description,
        career.category,
        ...career.skills,
        ...career.courses,
      ]
        .join(' ')
        .toLowerCase();

      return (
        matchesCategory &&
        searchableText.includes(search.toLowerCase())
      );
    });
  }, [search, category]);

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
          <ArrowLeft size={17} />
          Dashboard
        </button>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-12">
        <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
          Career Discovery
        </p>

        <h2 className="mt-3 text-3xl font-bold text-slate-900">
          Explore Your Career Opportunities
        </h2>

        <p className="mt-3 max-w-2xl text-slate-500">
          Discover different career paths, understand the skills
          you need and find learning opportunities to get started.
        </p>

        <div className="mt-8 flex max-w-2xl items-center gap-3 rounded-xl border bg-white px-4 py-3 shadow-sm">
          <Search className="text-slate-400" size={20} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search careers, skills or courses..."
            className="w-full bg-transparent outline-none"
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                category === item
                  ? 'bg-teal-700 text-white'
                  : 'border bg-white text-slate-600 hover:border-teal-600'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">
            Available Career Paths
          </h3>
          <p className="text-sm text-slate-500">
            {filteredCareers.length} careers found
          </p>
        </div>

        {filteredCareers.length === 0 ? (
          <div className="mt-6 rounded-2xl border bg-white p-10 text-center">
            <Search className="mx-auto text-slate-400" size={35} />
            <h3 className="mt-4 font-bold text-slate-800">
              No careers found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try another search term or category.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCareers.map((career) => (
              <div
                key={career.id}
                className="flex flex-col rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                    <BriefcaseBusiness size={25} />
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                    {career.category}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {career.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-6 text-slate-500">
                  {career.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">
                  <Clock size={16} />
                  {career.duration}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {career.skills.slice(0, 3).map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-teal-50 px-2 py-1 text-xs text-teal-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setSelectedCareer(career)}
                  className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-3 font-semibold text-white hover:bg-teal-800"
                >
                  Explore Career <ChevronRight size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </main>

      {selectedCareer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-7 shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-sm font-semibold text-teal-700">
                  {selectedCareer.category}
                </span>
                <h2 className="mt-2 text-2xl font-bold text-slate-900">
                  {selectedCareer.title}
                </h2>
              </div>

              <button
                onClick={() => setSelectedCareer(null)}
                className="rounded-lg p-2 hover:bg-slate-100"
                aria-label="Close career details"
              >
                <X size={22} />
              </button>
            </div>

            <p className="mt-4 leading-7 text-slate-600">
              {selectedCareer.description}
            </p>

            <div className="mt-6">
              <h3 className="flex items-center gap-2 font-bold">
                <BookOpen size={19} className="text-teal-700" />
                Required Skills
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedCareer.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-teal-50 px-3 py-2 text-sm text-teal-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h3 className="flex items-center gap-2 font-bold">
                <GraduationCap size={19} className="text-teal-700" />
                Qualifications
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
                {selectedCareer.qualifications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h3 className="font-bold">Suggested Courses</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
                {selectedCareer.courses.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h3 className="font-bold">Career Opportunities</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
                {selectedCareer.opportunities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-800">
                Estimated Learning Duration
              </p>
              <p className="mt-1 text-sm text-slate-600">
                {selectedCareer.duration}
              </p>
            </div>

            <button
              onClick={() => {
                const careerTitle = selectedCareer.title;
                setSelectedCareer(null);
                navigate(
                  `/roadmap?career=${encodeURIComponent(careerTitle)}`
                );
              }}
              className="mt-6 w-full rounded-lg bg-teal-700 px-5 py-3 font-semibold text-white hover:bg-teal-800"
            >
              Create My Career Roadmap
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ExploreCareers;
