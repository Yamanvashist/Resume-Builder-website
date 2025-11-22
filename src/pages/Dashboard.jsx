import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Dashboard = () => {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [resumeTitle, setResumeTitle] = useState("");
  const [resumes, setResumes] = useState([]);

  // ===========================
  // FETCH ALL RESUMES ON LOAD
  // ===========================
  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:4000/api/resumes",
          { withCredentials: true }
        );

        setResumes(data.resumes); // backend full list
      } catch (err) {
        console.log(err);
      }
    };

    fetchResumes();
  }, []);

  // ===========================
  // CREATE RESUME
  // ===========================
  const handleCreate = async (e) => {
    e.preventDefault();

    if (!resumeTitle.trim()) return;

    try {
      const { data } = await axios.post(
        "http://localhost:4000/api/resumes",
        { title: resumeTitle },
        { withCredentials: true }
      );

      // Add saved resume to UI
      setResumes([...resumes, data.savedResume]);

      setResumeTitle("");
      setOpen(false);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className={`pt-28 px-6 max-w-6xl mx-auto relative h-screen`}>

      {/* Top Section */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-4xl font-bold bg-linear-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
            My Resumes
          </h1>
          <p className="text-gray-500 text-lg mt-1">
            Start building your professional resumes
          </p>
        </div>

        <button
          className="bg-linear-to-r from-purple-600 to-pink-500 text-white px-8 py-3 rounded-xl shadow-lg hover:scale-105 transition-all"
          onClick={() => setOpen(true)}
        >
          + Create New
        </button>
      </div>

      {resumes.length === 0 ? (
        <div className="w-full h-64 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center text-gray-500 text-lg">
          No resumes created yet...
        </div>
      ) : (
        <div className="space-y-4">
          {resumes.map((resume) => (
            <div
              key={resume._id}
              className="
                p-5 
                bg-white/10 
                backdrop-blur-xl 
                border border-white/20 
                rounded-2xl 
                shadow-lg 
                flex items-center justify-between
                transition-all duration-300 
                hover:bg-white/20 
                hover:scale-[1.02]
                hover:shadow-black/20
              "
            >
              <h2 className="text-lg font-semibold text-black tracking-wide transition">
                {resume.title}
              </h2>

              <div className="flex flex-row gap-6">
                <button
                  className="
                  px-4 py-2 
                  text-sm font-medium 
                  rounded-xl 
                  bg-linear-to-r from-pink-500 to-purple-600
                  text-white 
                  shadow-md 
                  transition-all duration-300
                  hover:scale-105
                  cursor-pointer
                  flex 
                  gap-3
                "
                  onClick={() => navigate(`/resume/${resume._id}`)}
                ><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pen" viewBox="0 0 16 16">
                    <path d="m13.498.795.149-.149a1.207 1.207 0 1 1 1.707 1.708l-.149.148a1.5 1.5 0 0 1-.059 2.059L4.854 14.854a.5.5 0 0 1-.233.131l-4 1a.5.5 0 0 1-.606-.606l1-4a.5.5 0 0 1 .131-.232l9.642-9.642a.5.5 0 0 0-.642.056L6.854 4.854a.5.5 0 1 1-.708-.708L9.44.854A1.5 1.5 0 0 1 11.5.796a1.5 1.5 0 0 1 1.998-.001m-.644.766a.5.5 0 0 0-.707 0L1.95 11.756l-.764 3.057 3.057-.764L14.44 3.854a.5.5 0 0 0 0-.708z" />
                  </svg>
                  Edit
                </button>
                <button
                  className="flex gap-3 items-center px-4 py-2 text-sm font-medium rounded-xl bg-red-500 text-white shadow-md hover:scale-105 transition-all cursor-pointer"
                  onClick={async () => {
                    const confirmDelete = window.confirm("Are You Sure You want to Kill this resume");
                    if (!confirmDelete) return; // user clicked cancel
                    try {
                      await axios.delete(`http://localhost:4000/api/resumes/${resume._id}`, { withCredentials: true });
                      setResumes(resumes.filter(r => r._id !== resume._id)); // remove from UI
                    } catch (err) {
                      console.log(err);
                    }
                  }}
                ><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash" viewBox="0 0 16 16">
                    <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" />
                    <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" />
                  </svg>
                  Delete
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black opacity-50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          ></div>

          <div className="relative bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md mx-4 z-10 flex flex-col items-center justify-center">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
            >
              ×
            </button>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
              Create Resume
            </h2>
            <p className="text-gray-400 mb-4">
              Give your resume a suitable title to get<br />started.
            </p>

            <form className="space-y-4 " onSubmit={handleCreate}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Resume Title
                </label>
                <input
                  value={resumeTitle}
                  onChange={(e) => setResumeTitle(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
                  placeholder="eg - John - Software Engineer"
                />
              </div>

              <button
                className="w-[350px] p-4 text-white bg-linear-to-r from-red-500 to-pink-500 rounded-2xl cursor-pointer"
                type="submit"
              >
                Create Resume
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;
