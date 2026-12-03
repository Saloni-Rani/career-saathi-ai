import API_BASE_URL from '../api';

import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BrainCircuit } from 'lucide-react';
import { quickQuestions } from '../quickQuestions';

const questions = [
  {
    category: 'Your Interests',
    question: 'Which activity interests you the most?',
    options: [
      'Solving technical problems',
      'Helping and guiding people',
      'Creating designs and content',
      'Working with tools and machines',
      'Managing business activities',
    ],
  },
  {
    category: 'Your Interests',
    question: 'Which subject do you enjoy the most?',
    options: [
      'Mathematics and Science',
      'Computer Science and Technology',
      'Arts and Design',
      'Business and Economics',
      'Social Studies and Psychology',
    ],
  },
  {
    category: 'Your Interests',
    question: 'What would you prefer to do in your free time?',
    options: [
      'Learn new technologies',
      'Read or research new topics',
      'Create something artistic',
      'Interact with people',
      'Explore practical activities',
    ],
  },
  {
    category: 'Your Interests',
    question: 'Which type of challenge excites you?',
    options: [
      'Solving complex problems',
      'Understanding human behaviour',
      'Building something creative',
      'Organising and leading a team',
      'Fixing practical problems',
    ],
  },
  {
    category: 'Your Interests',
    question: 'What motivates you most?',
    options: [
      'Innovation and discovery',
      'Helping others succeed',
      'Creativity and expression',
      'Financial independence',
      'Recognition and leadership',
    ],
  },
  {
    category: 'Your Skills',
    question: 'How comfortable are you with computers?',
    options: [
      'Very comfortable',
      'Somewhat comfortable',
      'Basic knowledge',
      'I need more practice',
      'I prefer non-computer work',
    ],
  },
  {
    category: 'Your Skills',
    question: 'How would you rate your problem-solving ability?',
    options: [
      'Excellent',
      'Good',
      'Average',
      'Need improvement',
    ],
  },
  {
    category: 'Your Skills',
    question: 'Which skill describes you best?',
    options: [
      'Analytical thinking',
      'Communication',
      'Creativity',
      'Technical ability',
      'Organisation',
    ],
  },
  {
    category: 'Your Skills',
    question: 'How do you approach a difficult task?',
    options: [
      'Break it into smaller problems',
      'Ask someone for guidance',
      'Try different creative approaches',
      'Research before starting',
      'Learn by practical experimentation',
    ],
  },
  {
    category: 'Your Skills',
    question: 'How comfortable are you learning new skills?',
    options: [
      'Very comfortable',
      'Comfortable with guidance',
      'Sometimes find it difficult',
      'Prefer familiar tasks',
    ],
  },
  {
    category: 'Work Preferences',
    question: 'Where would you prefer to work?',
    options: [
      'Office or corporate environment',
      'From home or remotely',
      'Workshop or practical environment',
      'Outdoors or in the field',
      'My own business',
    ],
  },
  {
    category: 'Work Preferences',
    question: 'Would you prefer working independently or in a team?',
    options: [
      'Mostly independently',
      'Mostly in a team',
      'A balanced combination',
      'I can adapt to both',
    ],
  },
  {
    category: 'Work Preferences',
    question: 'Which work environment suits you?',
    options: [
      'Structured and predictable',
      'Creative and flexible',
      'Fast-paced and challenging',
      'Practical and hands-on',
      'People-oriented',
    ],
  },
  {
    category: 'Work Preferences',
    question: 'How do you feel about leadership responsibilities?',
    options: [
      'I enjoy leading others',
      'I can lead when required',
      'I prefer supporting a team',
      'I prefer working independently',
    ],
  },
  {
    category: 'Work Preferences',
    question: 'Would you be comfortable relocating for a job?',
    options: [
      'Yes, anywhere',
      'Yes, within my state',
      'Only to nearby cities',
      'Prefer working from my hometown',
      'Prefer remote work',
    ],
  },
  {
    category: 'Learning Style',
    question: 'How do you learn best?',
    options: [
      'Watching videos and demonstrations',
      'Reading books and notes',
      'Practising hands-on',
      'Learning with a teacher',
      'Working on real projects',
    ],
  },
  {
    category: 'Learning Style',
    question: 'Which training format do you prefer?',
    options: [
      'College or university',
      'Short-term vocational course',
      'Online certification',
      'Apprenticeship or internship',
      'Self-learning',
    ],
  },
  {
    category: 'Learning Style',
    question: 'How much time can you dedicate to learning a new skill?',
    options: [
      'Less than 5 hours per week',
      '5–10 hours per week',
      '10–20 hours per week',
      'More than 20 hours per week',
    ],
  },
  {
    category: 'Learning Style',
    question: 'How do you feel about practical examinations?',
    options: [
      'I enjoy them',
      'I am comfortable with them',
      'I prefer written examinations',
      'I need more practice',
    ],
  },
  {
    category: 'Learning Style',
    question: 'Would you consider a skill-based vocational course?',
    options: [
      'Definitely',
      'Yes, if it offers good opportunities',
      'Maybe, I need more information',
      'Prefer a traditional degree',
    ],
  },
  {
    category: 'Career Goals',
    question: 'What matters most when choosing a career?',
    options: [
      'Good salary',
      'Job security',
      'Personal interest',
      'Career growth',
      'Work-life balance',
    ],
  },
  {
    category: 'Career Goals',
    question: 'What is your preferred starting monthly income?',
    options: [
      'Below ₹15,000',
      '₹15,000–₹25,000',
      '₹25,000–₹40,000',
      '₹40,000–₹60,000',
      'Above ₹60,000',
    ],
  },
  {
    category: 'Career Goals',
    question: 'Which career area interests you most?',
    options: [
      'IT and Software',
      'Healthcare',
      'Business and Management',
      'Design and Media',
      'Engineering and Manufacturing',
      'Agriculture and Environment',
      'Hospitality and Tourism',
      'Not sure yet',
    ],
  },
  {
    category: 'Career Goals',
    question: 'Would you like to start your own business?',
    options: [
      'Yes, definitely',
      'Maybe in the future',
      'Prefer a salaried job',
      'Not sure',
    ],
  },
  {
    category: 'Career Goals',
    question: 'How important is job security to you?',
    options: [
      'Extremely important',
      'Very important',
      'Moderately important',
      'Not my main priority',
    ],
  },
  {
    category: 'Personal Preferences',
    question: 'How do you handle pressure?',
    options: [
      'I work well under pressure',
      'I manage it with planning',
      'I sometimes feel overwhelmed',
      'I prefer low-pressure environments',
    ],
  },
  {
    category: 'Personal Preferences',
    question: 'How comfortable are you communicating with strangers?',
    options: [
      'Very comfortable',
      'Fairly comfortable',
      'A little uncomfortable',
      'Prefer limited interaction',
    ],
  },
  {
    category: 'Personal Preferences',
    question: 'What kind of work gives you satisfaction?',
    options: [
      'Solving difficult problems',
      'Helping people',
      'Making creative things',
      'Building or repairing things',
      'Achieving business goals',
    ],
  },
  {
    category: 'Personal Preferences',
    question: 'How do you make important decisions?',
    options: [
      'Based on research and facts',
      'Based on personal interest',
      'After discussing with family',
      'With advice from experts',
      'A combination of these',
    ],
  },
  {
    category: 'Personal Preferences',
    question: 'What is your biggest career aspiration?',
    options: [
      'Become a highly skilled professional',
      'Get a stable and secure job',
      'Become an entrepreneur',
      'Help society through my work',
      'Achieve financial independence',
      'Still exploring my options',
    ],
  },
];

function Assessment() {
  const navigate = useNavigate();
  const location = useLocation();

  const assessmentType = location.pathname.endsWith('/quick')
    ? 'quick'
    : 'detailed';

  const activeQuestions =
    assessmentType === 'quick' ? quickQuestions : questions;

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setCurrent(0);
    setAnswers({});
  }, [location.pathname]);

  const question = activeQuestions[current];
  const progress = ((current + 1) / activeQuestions.length) * 100;

  const selectAnswer = (answer: string) => {
    setAnswers((previous) => ({
      ...previous,
      [current]: answer,
    }));
  };

  const handleNext = async () => {
    if (!answers[current]) {
      return;
    }

    if (current < activeQuestions.length - 1) {
      setCurrent((previous) => previous + 1);
      return;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      alert('Please log in again to submit your assessment.');
      navigate('/login');
      return;
    }

    const formattedAnswers = activeQuestions.map(
      (question, index) => ({
        question: question.question,
        category: question.category,
        answer: answers[index],
      })
    );

    try {
      setSubmitting(true);

      const response = await fetch(
        `${API_BASE_URL}/api/assessments`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            assessmentType,
            answers: formattedAnswers,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || 'Unable to save your assessment.');
        return;
      }

      alert('Your assessment has been saved successfully!');
      navigate('/assessment-results');
    } catch (error) {
      console.error('Assessment submission error:', error);
      alert('Unable to connect to the server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-3xl">

        <button
          onClick={() => navigate('/assessment')}
          className="mb-8 flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-teal-700"
        >
          <ArrowLeft size={18} />
          Back to Assessment Options
        </button>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-teal-50 p-3">
              <BrainCircuit size={28} className="text-teal-700" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                {assessmentType === 'quick'
                  ? 'Quick Career Assessment'
                  : 'Detailed Career Assessment'}
              </h1>

              <p className="text-sm text-slate-500">
                Discover your interests, skills and career preferences
              </p>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between text-sm">
            <span className="font-semibold text-teal-700">
              {question.category}
            </span>

            <span className="text-slate-500">
              Question {current + 1} of {activeQuestions.length}
            </span>
          </div>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-teal-700 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>

          <h2 className="mt-8 text-xl font-bold text-slate-900 sm:text-2xl">
            {question.question}
          </h2>

          <div className="mt-6 space-y-3">
            {question.options.map((option) => (
              <button
                key={option}
                onClick={() => selectAnswer(option)}
                className={`w-full rounded-xl border p-4 text-left text-sm transition ${
                  answers[current] === option
                    ? 'border-teal-700 bg-teal-50 font-semibold text-teal-800'
                    : 'border-slate-200 hover:border-teal-500 hover:bg-slate-50'
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between">

            <button
              onClick={() =>
                setCurrent((previous) => Math.max(0, previous - 1))
              }
              disabled={current === 0 || submitting}
              className="rounded-lg border px-5 py-3 text-sm font-semibold text-slate-600 disabled:opacity-40"
            >
              Previous
            </button>

            <button
              onClick={handleNext}
              disabled={!answers[current] || submitting}
              className="flex items-center gap-2 rounded-lg bg-teal-700 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {submitting
                ? 'Saving...'
                : current === activeQuestions.length - 1
                  ? 'Finish Assessment'
                  : 'Next'}

              <ArrowRight size={17} />
            </button>

          </div>
        </div>

        <p className="mt-5 text-center text-xs text-slate-400">
          Your answers will help CareerSaathi AI understand your career preferences.
        </p>

      </div>
    </div>
  );
}

export default Assessment;
