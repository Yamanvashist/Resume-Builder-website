import { useState } from "react";

const Dashboard = () => {

    const [open,setOpen] = useState(false)
    const [blur,setBlur] = useState("")

    const handleDiv = ()=>{
        setOpen(!open)
        if (open){
            setBlur("blur-2xl")
        }else {
            setBlur("")
        }
    }

  return (
    <div className={`pt-28 px-6 max-w-6xl mx-auto relative h-screen ${blur}`}>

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

        <button className="bg-linear-to-r from-purple-600 to-pink-500 text-white px-8 py-3 rounded-xl shadow-lg hover:scale-105 transition-all" onClick={handleDiv}>
          + Create New
        </button>
      </div>

      {/* Empty State */}
      <div className="w-full h-64 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center text-gray-500 text-lg">
        No resumes created yet...
      </div>

      {!open && (
          <div className="absolute top-1/3 left-1/3 r w-96 h-72 bg-black rounded-2xl ">
            <h1>Create Resume</h1>
            
          </div>       
      )}

    </div>
  );
};

export default Dashboard;
