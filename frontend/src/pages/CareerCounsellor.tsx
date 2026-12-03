import API_BASE_URL from '../api';

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  ArrowLeft,
  Send,
  Bot,
  User,
  Languages,
  Lightbulb,
  MessageCircle,
} from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

function CareerCounsellor() {
  const navigate = useNavigate();

  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: 'Hello! Welcome to CareerSaathi AI. I can help you explore careers, learn technical skills, prepare for placements and plan your future. What would you like to discuss?',
    },
  ]);

  const token = localStorage.getItem('token');

  const suggestions =
    language === 'en'
      ? [
          'Which career is right for me?',
          'How do I start learning Java?',
          'How should I prepare for placements?',
          'What is the difference between Cloud and DevOps?',
        ]
      : [
          'मेरे लिए कौन सा करियर सही है?',
          'मैं Java सीखना कैसे शुरू करूं?',
          'प्लेसमेंट की तैयारी कैसे करूं?',
          'Cloud और DevOps में क्या अंतर है?',
        ];

  const getResponse = async (question: string): Promise<string> => {
    const q = question.toLowerCase().trim();
    const hindi = language === 'hi';

    // 1. Greetings
    if (
      /^(hi|hii|hiii|hello|hey|helo|namaste|good morning|good afternoon|good evening)[!. ]*$/i.test(q) ||
      q.includes('नमस्ते') ||
      q.includes('हेलो')
    ) {
      return hindi
        ? 'नमस्ते! 😊 CareerSaathi AI में आपका स्वागत है। बताइए, आप किस क्षेत्र में अपना करियर बनाना चाहते हैं? मैं आपकी मदद करने के लिए यहाँ हूँ।'
        : 'Hello! 😊 Welcome to CareerSaathi AI. I am happy to help you. Are you interested in technology, design, business, healthcare or another career field?';
    }

    // 2. Normal conversation
    if (
      q.includes('how are you') ||
      q.includes('how r u') ||
      q.includes('kaise ho') ||
      q.includes('कैसे हो')
    ) {
      return hindi
        ? 'मैं बिल्कुल ठीक हूँ! 😊 आपसे बात करके अच्छा लगा। बताइए, आज हम आपके करियर या स्किल डेवलपमेंट के बारे में क्या सीखें?'
        : 'I am doing great, thank you for asking! 😊 I am here and ready to help you. How are you doing? Would you like to discuss your career goals today?';
    }

    if (
      q.includes('thank') ||
      q.includes('धन्यवाद') ||
      q.includes('शुक्रिया')
    ) {
      return hindi
        ? 'आपका स्वागत है! 😊 अपने लक्ष्य पर लगातार काम करते रहें। आपको अपने करियर की तैयारी में सफलता मिले!'
        : 'You are most welcome! 😊 Keep learning, stay consistent and believe in your progress. I am here whenever you need career guidance.';
    }

    if (
      q.includes('who are you') ||
      q.includes('your name') ||
      q.includes('आप कौन') ||
      q.includes('तुम कौन')
    ) {
      return hindi
        ? 'मैं CareerSaathi AI का बिल्ट-इन करियर गाइडेंस असिस्टेंट हूँ। मैं करियर विकल्पों, स्किल्स, कोर्स और प्लेसमेंट की तैयारी के बारे में जानकारी दे सकता हूँ।'
        : 'I am the CareerSaathi AI career guidance assistant. I can help you explore career options, understand technical skills, discover learning paths and prepare for placements.';
    }

    // 3. Assessment results
    if (
      q.includes('assessment') ||
      q.includes('असेसमेंट') ||
      q.includes('रिजल्ट') ||
      q.includes('मेरे परिणाम')
    ) {
      try {
        const response = await axios.get(
          `${API_BASE_URL}/api/assessments/my-assessment`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const assessment = response.data.assessment;

        if (!assessment || !assessment.answers?.length) {
          return hindi
            ? 'आपका असेसमेंट अभी उपलब्ध नहीं है। कृपया पहले Career Assessment पूरा करें।'
            : 'Your assessment is not available yet. Please complete Career Assessment first.';
        }

        const categoryCounts: Record<string, number> = {};

        assessment.answers.forEach(
          (item: { category?: string }) => {
            if (item.category) {
              categoryCounts[item.category] =
                (categoryCounts[item.category] || 0) + 1;
            }
          }
        );

        const categories = Object.entries(categoryCounts)
          .sort((a, b) => b[1] - a[1]);

        const strongest = categories[0]?.[0] || 'General';

        return hindi
          ? `आपने ${assessment.assessmentType === 'quick' ? 'क्विक' : 'डिटेल्ड'} असेसमेंट पूरा किया है। आपके उत्तरों में सबसे अधिक रुचि वाला क्षेत्र "${strongest}" दिखाई देता है। अन्य क्षेत्र: ${categories.slice(1).map((item) => item[0]).join(', ') || 'अभी उपलब्ध नहीं'}। यह शुरुआती संकेत है, अंतिम करियर निर्णय नहीं। अपनी रुचि और क्षमताओं के आधार पर विकल्पों की तुलना करें।`
          : `You completed the ${assessment.assessmentType} assessment with ${assessment.totalQuestions} questions. Based on the categories of your answers, "${strongest}" appears most frequently. Other categories include: ${categories.slice(1).map((item) => item[0]).join(', ') || 'None'}. This is an initial indication, not a final career decision. Let's compare suitable career options based on your interests and abilities.`;
      } catch {
        return hindi
          ? 'आपका सेव किया हुआ असेसमेंट नहीं मिल पाया। कृपया पहले लॉगिन करके Career Assessment पूरा करें।'
          : 'I could not retrieve your saved assessment. Please log in and complete Career Assessment first.';
      }
    }

    // 4. Java
    if (/\bjava\b/.test(q) || q.includes('जावा')) {
      return hindi
        ? 'Java सीखने के लिए यह क्रम अपनाएं:\n\n1. Variables, Data Types और Operators\n2. If-Else और Loops\n3. Arrays और Strings\n4. Methods और OOP Concepts\n5. Exception Handling और Collections\n6. DSA की प्रैक्टिस\n7. छोटे प्रोजेक्ट बनाएं।\n\nशुरुआत में रोज 1 घंटा Java को दें। आप एक Calculator, Student Management System और Library Management System बना सकते हैं।'
        : 'Java is a useful programming language for software development and backend engineering.\n\nFollow this learning path:\n\n1. Variables, data types and operators.\n2. Conditions and loops.\n3. Arrays and strings.\n4. Methods and object-oriented programming (OOP).\n5. Exception handling and collections.\n6. Data Structures and Algorithms (DSA).\n7. Build practical projects.\n\nBegin with a calculator, student management system and library management system. Practise coding regularly.';
    }

    // 5. Python
    if (/\bpython\b/.test(q) || q.includes('पाइथन')) {
      return hindi
        ? 'Python सीखने के लिए Variables, Data Types, Conditions, Loops, Functions, Lists, Dictionaries और OOP से शुरुआत करें। इसके बाद छोटे प्रोजेक्ट बनाएं, जैसे Calculator, Expense Tracker और Student Record System। Python का उपयोग Data Analytics, Automation, AI और Backend Development में होता है।'
        : 'Python is beginner-friendly and useful in automation, data analytics, AI and backend development.\n\nLearn in this order:\n\n1. Variables and data types.\n2. Conditions and loops.\n3. Functions.\n4. Lists, tuples and dictionaries.\n5. File handling and exceptions.\n6. Object-oriented programming.\n7. Libraries and practical projects.\n\nTry building an expense tracker, calculator and student record system.';
    }

    // 6. C and C++
    if (/\bc\+\+\b/.test(q) || q.includes('c++')) {
      return hindi
        ? 'C++ सीखने के लिए Variables, Data Types, Conditions, Loops, Functions, Arrays, Pointers, OOP और STL सीखें। इसके बाद Arrays, Strings, Sorting, Searching और Recursion के DSA प्रश्न हल करें।'
        : 'To learn C++, start with variables, data types, conditions, loops, functions and arrays. Then learn pointers, object-oriented programming and STL. After the basics, practise DSA topics such as arrays, strings, sorting, searching and recursion.';
    }

    if (
      /\bc language\b/.test(q) ||
      q.includes('सी भाषा')
    ) {
      return hindi
        ? 'C Programming की शुरुआत Variables, Data Types, Operators, If-Else, Loops, Functions, Arrays और Pointers से करें। छोटे प्रोग्राम लिखकर अभ्यास करें।'
        : 'Start C programming with variables, data types, operators, if-else, loops, functions, arrays and pointers. Write small programs regularly to strengthen your programming fundamentals.';
    }

    // 7. JavaScript and web development
    if (
      q.includes('javascript') ||
      q.includes('html') ||
      q.includes('css') ||
      q.includes('web development') ||
      q.includes('frontend') ||
      q.includes('front end') ||
      q.includes('वेब डेवलपमेंट')
    ) {
      return hindi
        ? 'Web Development के लिए HTML, CSS और JavaScript से शुरुआत करें। फिर Responsive Design, DOM, React, APIs और Git सीखें। HTML, CSS और JavaScript से एक Portfolio Website और To-Do App बनाएं।'
        : 'For web development, follow this path:\n\n1. HTML for page structure.\n2. CSS for styling and responsive design.\n3. JavaScript for functionality.\n4. DOM manipulation and APIs.\n5. React for frontend development.\n6. Git and GitHub.\n7. Build a portfolio website and a practical web application.';
    }

    // 8. Cloud computing
    if (
      q.includes('cloud') ||
      q.includes('aws') ||
      q.includes('azure') ||
      q.includes('gcp') ||
      q.includes('क्लाउड')
    ) {
      return hindi
        ? 'Cloud Computing में करियर बनाने के लिए पहले Networking, Linux की बुनियादी जानकारी, Virtual Machines, Storage और Databases समझें। इसके बाद AWS, Azure या Google Cloud में से एक प्लेटफॉर्म चुनें। छोटे प्रोजेक्ट बनाएं और Cloud Fundamentals की तैयारी करें।'
        : 'Cloud computing offers opportunities in cloud support, cloud engineering and infrastructure roles.\n\nStart with:\n\n1. Networking fundamentals.\n2. Operating system and Linux basics.\n3. Virtual machines and storage.\n4. Cloud networking and databases.\n5. Choose one platform: AWS, Azure or Google Cloud.\n6. Practise deployment and monitoring.\n7. Build a cloud-hosted project.\n\nFocus on understanding concepts before paying for certifications.';
    }

    // 9. DevOps
    if (
      q.includes('devops') ||
      q.includes('docker') ||
      q.includes('kubernetes') ||
      q.includes('ci/cd')
    ) {
      return hindi
        ? 'DevOps में Development और Operations को जोड़कर सॉफ्टवेयर डिलीवरी बेहतर बनाई जाती है। सीखने का क्रम: Linux Basics, Git, Networking, Docker, CI/CD, Cloud और फिर Kubernetes। पहले एक छोटा एप्लिकेशन Docker में चलाएं और GitHub Actions से उसका build automate करें।'
        : 'DevOps combines development and operations to improve software delivery.\n\nRecommended learning path:\n\n1. Linux and command-line basics.\n2. Git and GitHub.\n3. Networking fundamentals.\n4. Docker and containers.\n5. CI/CD using GitHub Actions.\n6. AWS or Azure.\n7. Kubernetes and monitoring.\n\nA good beginner project is to containerise a web application and automate its build using GitHub Actions.';
    }

    // 10. Data analytics
    if (
      q.includes('data analyst') ||
      q.includes('data analytics') ||
      q.includes('data analysis') ||
      q.includes('डेटा एनाल')
    ) {
      return hindi
        ? 'Data Analyst बनने के लिए Excel, SQL, Statistics, Python और Power BI सीखें। शुरुआत में किसी छोटे dataset को साफ करें, उसका विश्लेषण करें और एक Dashboard बनाएं। अपने प्रोजेक्ट GitHub या Portfolio में रखें।'
        : 'To become a Data Analyst, focus on:\n\n1. Excel and spreadsheets.\n2. SQL and databases.\n3. Basic statistics.\n4. Python with Pandas.\n5. Data visualisation using Power BI or Tableau.\n6. Dashboard creation.\n7. Practical projects using real datasets.\n\nBuild a sales analysis or student performance dashboard for your portfolio.';
    }

    // 11. Career comparison: Cloud vs DevOps
    if (
      q.includes('cloud vs devops') ||
      q.includes('difference between cloud and devops') ||
      q.includes('cloud and devops') ||
      q.includes('क्लाउड और devops')
    ) {
      return hindi
        ? 'Cloud Engineering मुख्य रूप से Cloud Infrastructure, Virtual Machines, Storage, Networking और Cloud Services पर केंद्रित है। DevOps Automation, CI/CD, Deployment, Containers और Monitoring पर केंद्रित है। दोनों में Networking और Cloud की जानकारी उपयोगी है। शुरुआत Cloud Fundamentals से करें, फिर DevOps Tools सीखें।'
        : 'Cloud Engineering focuses on cloud infrastructure, virtual machines, storage, networking and cloud services.\n\nDevOps focuses on automation, CI/CD pipelines, deployment, containers and monitoring.\n\nBoth fields overlap. A practical path is to learn cloud fundamentals first and then add DevOps tools such as Git, Docker and GitHub Actions.';
    }

    // 12. Placement preparation
    if (
      q.includes('placement') ||
      q.includes('interview') ||
      q.includes('aptitude') ||
      q.includes('नौकरी') ||
      q.includes('प्लेसमेंट') ||
      q.includes('इंटरव्यू')
    ) {
      return hindi
        ? 'प्लेसमेंट की तैयारी के लिए यह योजना अपनाएं:\n\n1. रोज Aptitude और Logical Reasoning का अभ्यास करें।\n2. एक Programming Language चुनें।\n3. DSA के महत्वपूर्ण प्रश्न हल करें।\n4. DBMS, OS, Computer Networks और SQL पढ़ें।\n5. अपने दो अच्छे Projects समझने की तैयारी करें।\n6. Resume और HR Interview की तैयारी करें।\n7. नियमित Mock Tests दें।\n\nरोज थोड़ा अभ्यास करना एक साथ बहुत कुछ पढ़ने से बेहतर है।'
        : 'Here is a practical placement preparation plan:\n\n1. Practise aptitude and logical reasoning.\n2. Choose one programming language.\n3. Solve important DSA problems.\n4. Revise DBMS, Operating Systems, Computer Networks and SQL.\n5. Understand your projects thoroughly.\n6. Prepare your resume and HR interview answers.\n7. Take regular mock tests.\n\nConsistency matters more than studying everything at once.';
    }

    // 13. Resume
    if (
      q.includes('resume') ||
      q.includes('cv') ||
      q.includes('रिज्यूमे')
    ) {
      return hindi
        ? 'एक अच्छे Fresher Resume में ये चीजें होनी चाहिए: Contact Details, Career Objective, Education, Technical Skills, Projects, Certifications और Achievements। Resume एक या दो पेज का रखें। अपनी वास्तविक स्किल्स और प्रोजेक्ट्स ही लिखें।'
        : 'A good fresher resume should include:\n\n1. Contact details.\n2. Short professional summary.\n3. Education and academic details.\n4. Technical skills.\n5. Two or three relevant projects.\n6. Certifications and achievements.\n\nKeep it clear, honest and preferably one page. Be ready to explain every skill and project you mention.';
    }

    // 14. Vocational courses
    if (
      q.includes('vocational') ||
      q.includes('iti') ||
      q.includes('polytechnic') ||
      q.includes('course') ||
      q.includes('कोर्स') ||
      q.includes('व्यावसायिक') ||
      q.includes('आईटीआई')
    ) {
      return hindi
        ? 'आप कई व्यावसायिक क्षेत्रों में प्रशिक्षण ले सकते हैं:\n\n1. ITI Electrician और Fitter\n2. Solar PV Technician\n3. Automobile Technician\n4. Healthcare Assistant\n5. Computer and IT Support\n6. Polytechnic Diploma\n7. Digital Marketing\n\nकोर्स चुनने से पहले उसकी मान्यता, ट्रेनिंग की गुणवत्ता, फीस, प्रैक्टिकल अनुभव और रोजगार के अवसर जरूर जांचें।'
        : 'You can explore several vocational career paths:\n\n1. ITI Electrician and Fitter.\n2. Solar PV Technician.\n3. Automobile Technician.\n4. Healthcare Assistant.\n5. Computer and IT Support.\n6. Polytechnic Diploma programmes.\n7. Digital Marketing.\n\nBefore enrolling, check course recognition, fees, practical training, placement support and local job opportunities.';
    }

    // 15. Career selection
    if (
      q.includes('which career') ||
      q.includes('right career') ||
      q.includes('choose a career') ||
      q.includes('career for me') ||
      q.includes('करियर सही') ||
      q.includes('कौन सा करियर')
    ) {
      return hindi
        ? 'सही करियर चुनने के लिए अपनी रुचि, स्किल्स, शिक्षा और काम करने की पसंद को समझना जरूरी है। उदाहरण के लिए:\n\n• Coding पसंद है: Software या Web Development\n• Cloud और Infrastructure पसंद हैं: Cloud Engineering या DevOps\n• Data और Numbers पसंद हैं: Data Analytics\n• Creativity पसंद है: UI/UX या Graphic Design\n• Practical Technical Work पसंद है: Electrician या Solar Technician\n\nआप अपना Career Assessment पूरा करें ताकि हम आपकी रुचियों के आधार पर विकल्पों की तुलना कर सकें।'
        : 'Choosing the right career depends on your interests, current skills, education and preferred working style.\n\nHere are some examples:\n\n• Enjoy coding: Software or Web Development.\n• Like infrastructure: Cloud Engineering or DevOps.\n• Enjoy numbers and analysis: Data Analytics.\n• Like creativity: UI/UX or Graphic Design.\n• Prefer practical technical work: Electrician or Solar Technician.\n\nComplete your Career Assessment to explore options based on your interests. Remember, these are starting points, not fixed career decisions.';
    }

    // 16. Learning technical skills
    if (
      q.includes('technical skill') ||
      q.includes('improve my skill') ||
      q.includes('improve skills') ||
      q.includes('learn coding') ||
      q.includes('स्किल') ||
      q.includes('तकनीकी कौशल')
    ) {
      return hindi
        ? 'अपनी तकनीकी स्किल्स सुधारने के लिए:\n\n1. एक लक्ष्य चुनें।\n2. रोज 30–60 मिनट पढ़ें।\n3. केवल वीडियो न देखें, खुद कोड लिखें।\n4. छोटे Projects बनाएं।\n5. GitHub पर अपना काम रखें।\n6. गलतियों से सीखें और नियमित अभ्यास करें।\n\nएक समय में एक मुख्य स्किल पर ध्यान देना ज्यादा प्रभावी होता है।'
        : 'To improve your technical skills:\n\n1. Choose one clear learning goal.\n2. Study for 30–60 minutes regularly.\n3. Write code instead of only watching tutorials.\n4. Build small projects.\n5. Upload your work to GitHub.\n6. Review mistakes and practise problem-solving.\n\nFocus on one main skill at a time rather than trying to learn everything together.';
    }

    // 17. Salary and earning questions
    if (
      q.includes('salary') ||
      q.includes('package') ||
      q.includes('earning') ||
      q.includes('income') ||
      q.includes('वेतन') ||
      q.includes('सैलरी')
    ) {
      return hindi
        ? 'सैलरी आपके कौशल, अनुभव, शहर, कंपनी और नौकरी की जिम्मेदारियों पर निर्भर करती है। शुरुआत में सीखने, अच्छे प्रोजेक्ट बनाने और व्यावहारिक अनुभव प्राप्त करने पर ध्यान दें। किसी भी करियर की कमाई की गारंटी नहीं होती।'
        : 'Salary depends on your skills, experience, location, employer and job responsibilities. Instead of relying on a promised package, focus on building practical skills, projects and experience. No career guarantees a particular salary.';
    }

    // 18. Thanks and goodbye
    if (
      q.includes('bye') ||
      q.includes('goodbye') ||
      q.includes('अलविदा') ||
      q.includes('फिर मिलेंगे')
    ) {
      return hindi
        ? 'फिर मिलेंगे! 😊 सीखते रहें और अपने करियर के लक्ष्य की ओर बढ़ते रहें। शुभकामनाएं!'
        : 'Goodbye! 😊 Keep learning and moving towards your career goals. Best wishes!';
    }

    // 19. General fallback
    return hindi
      ? 'मैं आपके करियर और स्किल डेवलपमेंट में मदद कर सकता हूँ। आप Java, Python, Web Development, Cloud Computing, DevOps, Data Analytics, Resume, Interview और Vocational Courses के बारे में पूछ सकते हैं। अपना सवाल थोड़ा और स्पष्ट बताएं।'
      : 'I can help you with career planning and skill development. You can ask me about Java, Python, Web Development, Cloud Computing, DevOps, Data Analytics, resumes, interviews and vocational courses. Please share a little more detail about what you want to learn.';
  };

  const sendMessage = async (text?: string) => {
    const question = (text || message).trim();

    if (!question || loading) return;

    if (!token) {
      navigate('/login');
      return;
    }

    setMessages((previous) => [
      ...previous,
      { role: 'user', text: question },
    ]);

    setMessage('');
    setLoading(true);

    try {
      const answer = await getResponse(question);

      setMessages((previous) => [
        ...previous,
        { role: 'assistant', text: answer },
      ]);
    } catch {
      setMessages((previous) => [
        ...previous,
        {
          role: 'assistant',
          text:
            language === 'hi'
              ? 'माफ कीजिए, अभी उत्तर तैयार नहीं हो पाया। कृपया दोबारा प्रयास करें।'
              : 'Sorry, I could not prepare a response. Please try again.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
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

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-8">
        <div className="rounded-t-2xl bg-teal-800 p-6 text-white">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white/15 p-3">
                <Bot size={28} />
              </div>

              <div>
                <h2 className="text-xl font-bold">
                  AI Career Counsellor
                </h2>

                <p className="mt-1 text-sm text-teal-100">
                  Career guidance in English and Hindi
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-slate-800">
              <Languages size={17} />

              <select
                value={language}
                onChange={(e) =>
                  setLanguage(e.target.value as 'en' | 'hi')
                }
                className="bg-transparent text-sm font-semibold outline-none"
              >
                <option value="en">English</option>
                <option value="hi">हिन्दी</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex min-h-[450px] flex-1 flex-col gap-5 overflow-y-auto border-x bg-white p-5">
          {messages.map((item, index) => (
            <div
              key={index}
              className={`flex gap-3 ${
                item.role === 'user'
                  ? 'flex-row-reverse'
                  : 'flex-row'
              }`}
            >
              <div
                className={`h-fit rounded-full p-2 ${
                  item.role === 'user'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-teal-100 text-teal-700'
                }`}
              >
                {item.role === 'user' ? (
                  <User size={19} />
                ) : (
                  <Bot size={19} />
                )}
              </div>

              <div
                className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm leading-7 ${
                  item.role === 'user'
                    ? 'bg-teal-700 text-white'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {item.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="text-sm text-slate-500">
              {language === 'hi'
                ? 'उत्तर तैयार हो रहा है...'
                : 'Preparing your response...'}
            </div>
          )}
        </div>

        <div className="border-x bg-white px-5 pb-5">
          <div className="flex items-center gap-2">
            <Lightbulb size={17} className="text-amber-500" />

            <p className="text-sm font-semibold text-slate-700">
              {language === 'hi'
                ? 'आप ये सवाल पूछ सकते हैं'
                : 'Try asking'}
            </p>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {suggestions.map((item) => (
              <button
                key={item}
                onClick={() => sendMessage(item)}
                disabled={loading}
                className="rounded-full border px-3 py-2 text-xs text-slate-600 hover:border-teal-600 hover:text-teal-700 disabled:opacity-50"
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="flex gap-3 rounded-b-2xl border bg-white p-4"
        >
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={
              language === 'hi'
                ? 'अपना सवाल यहां लिखें...'
                : 'Ask your career question...'
            }
            className="min-w-0 flex-1 rounded-lg border px-4 py-3 outline-none focus:border-teal-600"
          />

          <button
            type="submit"
            disabled={!message.trim() || loading}
            className="rounded-lg bg-teal-700 px-5 py-3 text-white hover:bg-teal-800 disabled:opacity-50"
            aria-label="Send message"
          >
            <Send size={19} />
          </button>
        </form>

        <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-slate-400">
          <MessageCircle size={14} />
          Built-in rule-based guidance assistant. Not a substitute for
          professional career counselling.
        </p>
      </main>
    </div>
  );
}

export default CareerCounsellor;
