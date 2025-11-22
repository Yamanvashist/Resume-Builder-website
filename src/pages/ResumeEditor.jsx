import { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const ResumeEditor = () => {
  const navigate = useNavigate()
  const {id}= useParams()

  // STEP 1 — Personal Info
  const [fullname, setFullname] = useState("");
  const [skillsType, setSkillsType] = useState("");
  const [summary, setSummary] = useState("");

  // STEP 2 — Education
  const [instituteName, setInstituteName] = useState("");
  const [degree, setDegree] = useState("");
  const [eduStart, setEduStart] = useState("");
  const [eduEnd, setEduEnd] = useState("");

  const [companyName, setCompanyName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [startYearExp, setStartYearExp] = useState("");
  const [endYearExp, setEndYearExp] = useState("");

  // Progress + Step
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(0);
  const [showThemeModal, setShowThemeModal] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState("gradient");


  // Load resume data //get
   useEffect(() => {
    const fetchResume = async () => {
      try {
        const { data } = await axios.get(`http://localhost:4000/api/resumes/${id}`,{withCredentials : true});

        const r = data.resume.data;

        setFullname(r.fullname || "");
        setSkillsType(r.skillsType || "");
        setDegree(r.degree || "");
        setSummary(r.summary ||  "")

        setInstituteName(r.education?.instituteName || "");
        setDegree(r.education?.degree || "");
        setEduStart(r.education?.startYear || "");
        setEduEnd(r.education?.endYear || "");

        setCompanyName(r.experience?.companyName || "");
        setJobTitle(r.experience?.jobTitle || "");
        setJobDesc(r.experience?.jobDesc || "");
        setStartYearExp(r.experience?.startYear || "");
        setEndYearExp(r.experience?.endYear || "");
      } catch (err) {
        console.log(err);
      }
    };

    fetchResume();
  }, [id]);

  useEffect(() => {
    const fields = [
      fullname,
      skillsType,
      summary,
      instituteName,
      degree,
      eduStart,
      eduEnd,
      companyName,
      jobTitle,
      jobDesc,
      startYearExp,
      endYearExp,
    ];

    const filled = fields.filter(x => x.trim() !== "").length;
    setProgress((filled / fields.length) * 100);

  }, [
    fullname, skillsType, summary,
    instituteName, degree, eduStart, eduEnd,
    companyName, jobTitle, jobDesc,
    startYearExp, endYearExp
  ]);

  const handleSave = async () => {
    try {
      await axios.put(`http://localhost:4000/api/resumes/${id}`, {
        data : {
        fullname,
        skillsType,
        degree,
        summary,
        education: {
          instituteName,
          degree,
          startYear: eduStart,
          endYear: eduEnd,
        },
        experience: {
          companyName,
          jobTitle,
          jobDesc,
          startYear: startYearExp,
          endYear: endYearExp,
        }}
      },{withCredentials : true})
      navigate("/dashboard")
    } catch (err) {
      console.log(err)
    }
  }

  const themes = [
    {
      id: "gradient",
      name: "Purple Gradient",
      preview: "from-indigo-600 via-purple-600 to-pink-600"
    },
    {
      id: "blue",
      name: "Ocean Blue",
      preview: "from-blue-600 via-cyan-600 to-teal-600"
    },
    {
      id: "green",
      name: "Forest Green",
      preview: "from-emerald-600 via-green-600 to-teal-600"
    },
    {
      id: "orange",
      name: "Sunset Orange",
      preview: "from-orange-600 via-red-600 to-pink-600"
    },
    {
      id: "dark",
      name: "Professional Dark",
      preview: "from-gray-800 via-gray-900 to-black"
    },
    {
      id: "royal",
      name: "Royal Purple",
      preview: "from-purple-800 via-purple-600 to-indigo-800"
    }
  ];

  const getThemeClasses = () => {
    const themeMap = {
      gradient: "from-indigo-600 via-purple-600 to-pink-600",
      blue: "from-blue-600 via-cyan-600 to-teal-600",
      green: "from-emerald-600 via-green-600 to-teal-600",
      orange: "from-orange-600 via-red-600 to-pink-600",
      dark: "from-gray-800 via-gray-900 to-black",
      royal: "from-purple-800 via-purple-600 to-indigo-800"
    };
    return themeMap[selectedTheme] || themeMap.gradient;
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50 py-8 px-4 pt-25">
      <div className="max-w-7xl mx-auto">
        
        {/* Theme Selection Modal */}
        {showThemeModal && (
          <div 
            className="fixed inset-0 bg-black/20 bg-opacity-50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowThemeModal(false)}
          >
            <div 
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 transform transition-all"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Choose Your Theme</h2>
                <button 
                  onClick={() => setShowThemeModal(false)}
                  className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all cursor-pointer "
                >
                  <span className="text-gray-600 text-xl">×</span>
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {themes.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => {
                      setSelectedTheme(theme.id);
                      setShowThemeModal(false);
                    }}
                    className={`p-4 rounded-xl border-2 transition-all hover:scale-105 ${
                      selectedTheme === theme.id 
                        ? 'border-purple-500 shadow-lg ring-4 ring-purple-100' 
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <div className={`w-full h-24 rounded-lg bg-linear-to-r ${theme.preview} mb-3 shadow-md`}></div>
                    <p className="font-semibold text-gray-900">{theme.name}</p>
                    {selectedTheme === theme.id && (
                      <p className="text-xs text-purple-600 mt-1">✓ Selected</p>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-4xl font-bold bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Edit Resume
            </h1>
            <p className="text-gray-600 mt-1">Build your professional resume</p>
          </div>
          
          <button 
            onClick={() => setShowThemeModal(true)}
            className="px-6 py-3 rounded-xl text-white font-semibold bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer">
            Change Theme
          </button>
        </div>

        {/* Progress Bar */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 shadow-lg mb-6 border border-white/50">
          <div className="flex justify-between items-center mb-3">
            <p className="font-semibold text-gray-800">Resume Completion</p>
            <span className="text-sm font-bold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
              {Math.floor(progress)}%
            </span>
          </div>
          
          <div className="relative w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-linear-to-r from-purple-600 via-pink-500 to-indigo-600 h-full rounded-full transition-all duration-500 ease-out relative"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg animate-pulse"></div>
            </div>
          </div>

          {/* Step Pills */}
          <div className="flex gap-2 mt-4 flex-wrap">
            <div className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${step === 0 ? 'bg-linear-to-r from-purple-600 to-indigo-600 text-white shadow-md' : 'bg-gray-100 text-gray-600'}`}>
              1. Personal Info
            </div>
            <div className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${step === 1 ? 'bg-linear-to-r from-purple-600 to-indigo-600 text-white shadow-md' : 'bg-gray-100 text-gray-600'}`}>
              2. Education
            </div>
            <div className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${step === 2 ? 'bg-linear-to-r from-purple-600 to-indigo-600 text-white shadow-md' : 'bg-gray-100 text-gray-600'}`}>
              3. Experience
            </div>
          </div>
        </div>

        {/* Main Content - Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* LEFT SIDE - Form Section */}
          <div className="flex flex-col">
            
            {/* STEP 1 — Personal Info */}
            {step === 0 && (
              <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-8 border border-white/50">
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg">
                      1
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">Personal Information</h2>
                  </div>
                  <p className="text-sm text-gray-600 ml-13">Tell us about yourself</p>
                </div>

                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* FULL NAME */}
                    <label className="flex flex-col gap-2">
                      <span className="text-sm font-semibold text-gray-700">Full Name</span>
                      <input
                        value={fullname}
                        onChange={(e) => setFullname(e.target.value)}
                        placeholder="John Doe"
                        className="px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100 transition-all outline-none"
                      />
                    </label>

                    {/* SKILLS TYPE */}
                    <label className="flex flex-col gap-2">
                      <span className="text-sm font-semibold text-gray-700">Professional Title</span>
                      <input
                        value={skillsType}
                        onChange={(e) => setSkillsType(e.target.value)}
                        placeholder="Full Stack Developer"
                        className="px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100 transition-all outline-none"
                      />
                    </label>
                  </div>

                  {/* SUMMARY */}
                  <label className="flex flex-col gap-2">
                    <span className="text-sm font-semibold text-gray-700">Professional Summary</span>
                    <textarea
                      rows={5}
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      placeholder="Write a compelling professional summary highlighting your key achievements, skills, and career goals..."
                      className="px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 resize-none focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100 transition-all outline-none"
                    ></textarea>
                  </label>
                </div>

                <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                  <button onClick={handleSave} className="px-6 py-3 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 font-medium shadow-sm hover:shadow transition-all">
                    Save & Exit
                  </button>
                  <button onClick={() => setStep(1)} className="px-8 py-3 rounded-xl bg-linear-to-r from-purple-600 to-pink-500 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all">
                    Next →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2 — Education */}
            {step === 1 && (
              <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-8 border border-white/50">
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-linear-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold shadow-lg">
                      2
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">Education Details</h2>
                  </div>
                  <p className="text-sm text-gray-600 ml-13">Add your educational background</p>
                </div>

                <div className="space-y-5">
                  <label className="flex flex-col gap-2">
                    <span className="text-sm font-semibold text-gray-700">Institute Name</span>
                    <input
                      value={instituteName}
                      onChange={(e) => setInstituteName(e.target.value)}
                      placeholder="Delhi University"
                      className="px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100 transition-all outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="text-sm font-semibold text-gray-700">Degree</span>
                    <input
                      value={degree}
                      onChange={(e) => setDegree(e.target.value)}
                      placeholder="B.Com (Hons)"
                      className="px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100 transition-all outline-none"
                    />
                  </label>

                  <div className="grid grid-cols-2 gap-4">
                    <label className="flex flex-col gap-2">
                      <span className="text-sm font-semibold text-gray-700">Start Year</span>
                      <input
                        type="number"
                        value={eduStart}
                        onChange={(e) => setEduStart(e.target.value)}
                        placeholder="2023"
                        className="px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100 transition-all outline-none"
                      />
                    </label>

                    <label className="flex flex-col gap-2">
                      <span className="text-sm font-semibold text-gray-700">End Year</span>
                      <input
                        type="number"
                        value={eduEnd}
                        onChange={(e) => setEduEnd(e.target.value)}
                        placeholder="2026"
                        className="px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100 transition-all outline-none"
                      />
                    </label>
                  </div>
                </div>

                <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                  <button onClick={() => setStep(0)} className="px-6 py-3 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 font-medium shadow-sm hover:shadow transition-all">
                    ← Back
                  </button>
                  <button onClick={() => setStep(2)} className="px-8 py-3 rounded-xl bg-linear-to-r from-pink-500 to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all">
                    Next →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3 — Experience */}
            {step === 2 && (
              <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-8 border border-white/50">
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-linear-to-br from-pink-500 to-red-600 flex items-center justify-center text-white font-bold shadow-lg">
                      3
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">Work Experience</h2>
                  </div>
                  <p className="text-sm text-gray-600 ml-13">Share your professional journey</p>
                </div>

                <div className="space-y-5">
                  <label className="flex flex-col gap-2">
                    <span className="text-sm font-semibold text-gray-700">Company Name</span>
                    <input
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Google, Infosys, etc."
                      className="px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100 transition-all outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="text-sm font-semibold text-gray-700">Job Title</span>
                    <input
                      value={jobTitle}
                      onChange={(e) => setJobTitle(e.target.value)}
                      placeholder="Frontend Developer"
                      className="px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100 transition-all outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="text-sm font-semibold text-gray-700">Job Description</span>
                    <textarea
                      rows={4}
                      value={jobDesc}
                      onChange={(e) => setJobDesc(e.target.value)}
                      placeholder="Describe your role, key achievements, technologies used, and impact made..."
                      className="px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 resize-none focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100 transition-all outline-none"
                    ></textarea>
                  </label>

                  <div className="grid grid-cols-2 gap-4">
                    <label className="flex flex-col gap-2">
                      <span className="text-sm font-semibold text-gray-700">Start Year</span>
                      <input
                        type="number"
                        value={startYearExp}
                        onChange={(e) => setStartYearExp(e.target.value)}
                        placeholder="2021"
                        className="px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100 transition-all outline-none"
                      />
                    </label>

                    <label className="flex flex-col gap-2">
                      <span className="text-sm font-semibold text-gray-700">End Year</span>
                      <input
                        type="number"
                        value={endYearExp}
                        onChange={(e) => setEndYearExp(e.target.value)}
                        placeholder="2023"
                        className="px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100 transition-all outline-none"
                      />
                    </label>
                  </div>
                </div>

                <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                  <button onClick={() => setStep(1)} className="px-6 py-3 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 font-medium shadow-sm hover:shadow transition-all">
                    ← Back
                  </button>
                  <button onClick={handleSave} className="px-8 py-3 rounded-xl bg-linear-to-r from-green-500 to-emerald-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all">
                    ✓ Save & Finish
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* RIGHT SIDE - Preview Section */}
          <div className="lg:sticky lg:top-8 h-fit">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
              
              {/* Header with Gradient */}
              <div className={`bg-linear-to-r ${getThemeClasses()} px-8 py-10 text-white relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                
                <div className="relative z-10">
                  <h1 className="text-4xl font-bold mb-2 drop-shadow-lg">
                    {fullname || "Your Name"}
                  </h1>
                  <p className="text-xl font-light opacity-95">
                    {skillsType || "Your Professional Title"}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                
                {/* Summary */}
                {summary && (
                  <div className="mb-8">
                    <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <div className="w-1 h-6 bg-linear-to-b from-indigo-500 to-purple-600 rounded-full"></div>
                      About Me
                    </h3>
                    <p className="text-gray-700 leading-relaxed pl-4">
                      {summary}
                    </p>
                  </div>
                )}

                {/* Education */}
                <div className="mb-8">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <div className="w-1 h-6 bg-linear-to-b from-purple-500 to-pink-600 rounded-full"></div>
                    Education
                  </h3>
                  
                  <div className="pl-4 border-l-2 border-purple-200 ml-1">
                    <div className="pb-4">
                      <p className="font-semibold text-gray-900 text-base mb-1">
                        {degree || "Your Degree"}
                      </p>
                      <p className="text-gray-600 text-sm mb-2">
                        {instituteName || "Institute Name"}
                      </p>
                      <span className="inline-block text-xs font-medium text-purple-700 bg-purple-50 px-3 py-1 rounded-full">
                        {eduStart || "----"} - {eduEnd || "----"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Experience */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <div className="w-1 h-6 bg-linear-to-b from-pink-500 to-red-600 rounded-full"></div>
                    Experience
                  </h3>
                  
                  <div className="pl-4 border-l-2 border-pink-200 ml-1">
                    <div>
                      <p className="font-semibold text-gray-900 text-base mb-1">
                        {jobTitle || "Job Title"}
                      </p>
                      <p className="text-gray-600 text-sm mb-2">
                        {companyName || "Company Name"}
                      </p>
                      <span className="inline-block text-xs font-medium text-pink-700 bg-pink-50 px-3 py-1 rounded-full mb-3">
                        {startYearExp || "----"} - {endYearExp || "----"}
                      </span>
                      {jobDesc && (
                        <p className="text-gray-700 text-sm leading-relaxed mt-2">
                          {jobDesc}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ResumeEditor;