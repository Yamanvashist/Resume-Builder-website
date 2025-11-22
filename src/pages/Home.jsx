import { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Zap, Star } from 'lucide-react';
import {Link} from "react-router-dom"

const Home = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({
                x: (e.clientX / window.innerWidth) * 20 - 10,
                y: (e.clientY / window.innerHeight) * 20 - 10
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <>
            <main className="relative w-full min-h-screen flex flex-col justify-center items-center text-center px-6 py-20 overflow-hidden bg-linear-to-br from-slate-950 via-purple-950 to-slate-900">

                {/* Animated background elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div
                        className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"
                        style={{
                            transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
                        }}
                    />
                    <div
                        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-700"
                        style={{
                            transform: `translate(${-mousePosition.x}px, ${-mousePosition.y}px)`
                        }}
                    />
                    <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
                </div>

                {/* Floating icons */}
                <div className="absolute inset-0 pointer-events-none">
                    <Sparkles className="absolute top-20 left-20 text-purple-400/40 w-8 h-8 animate-pulse" />
                    <Zap className="absolute top-40 right-32 text-pink-400/40 w-10 h-10 animate-pulse delay-500" />
                    <Star className="absolute bottom-32 left-40 text-blue-400/40 w-6 h-6 animate-pulse delay-1000" />
                    <Sparkles className="absolute bottom-20 right-20 text-purple-400/40 w-7 h-7 animate-pulse delay-300" />
                </div>

                {/* Content */}
                <div className="relative z-10 flex flex-col items-center gap-8 max-w-6xl">

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-5 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full backdrop-blur-sm animate-fade-in">
                        <Sparkles className="w-4 h-4 text-purple-400" />
                        <span className="text-purple-300 text-sm font-medium">AI-Powered Resume Builder</span>
                    </div>

                    {/* Main heading */}
                    <h1 className="text-7xl md:text-8xl font-black leading-[1.1] tracking-tight">
                        <span className="inline-block bg-linear-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient bg-size-[200%_auto]">
                            Create a Clean,
                        </span>
                        <br />
                        <span className="inline-block bg-linear-to-r from-pink-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient bg-size-[200%_auto] animation-delay-500">
                            Modern Resume
                        </span>
                        <br />
                        <span className="inline-block bg-linear-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient bg-size-[200%_auto] animation-delay-1000">
                            in Minutes
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <p className="text-slate-300 text-2xl max-w-3xl leading-relaxed font-light">
                        Build your resume effortlessly — fast, polished, and made for your future.
                        <br />
                        <span className="text-purple-400 font-medium">No stress, no chaos… just pure productivity vibes.</span>
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-5 mt-6">
                        <Link to="/dashboard">
                        <button className="group relative px-10 py-5 bg-linear-to-r from-purple-600 via-pink-600 to-purple-600 bg-size-[200%_auto] text-white text-xl font-bold rounded-2xl shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 hover:scale-105 transition-all duration-300 flex items-center gap-3 animate-gradient overflow-hidden">
                            <div className="absolute inset-0 bg-linear-to-r from-purple-400/0 via-white/20 to-purple-400/0 translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                            <Zap className="w-6 h-6 relative z-10" />
                            <span className="relative z-10">Create Resume</span>
                            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300 relative z-10" />
                        </button>
                        </Link>

                        <button className="group px-10 py-5 bg-white/5 backdrop-blur-sm border-2 border-white/10 text-white text-xl font-semibold rounded-2xl hover:bg-white/10 hover:border-white/20 hover:scale-105 transition-all duration-300 flex items-center gap-3">
                            <span>About Us</span>
                            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
                        </button>
                    </div>

                    {/* Stats or features */}
                    <div className="flex flex-wrap justify-center gap-8 mt-12 text-slate-400">
                        <div className="flex flex-col items-center gap-2">
                            <span className="text-4xl font-bold text-purple-400">100K+</span>
                            <span className="text-sm">Resumes Created</span>
                        </div>
                        <div className="w-px h-16 bg-slate-700" />
                        <div className="flex flex-col items-center gap-2">
                            <span className="text-4xl font-bold text-pink-400">4.9★</span>
                            <span className="text-sm">User Rating</span>
                        </div>
                        <div className="w-px h-16 bg-slate-700" />
                        <div className="flex flex-col items-center gap-2">
                            <span className="text-4xl font-bold text-blue-400">5 Min</span>
                            <span className="text-sm">Avg. Build Time</span>
                        </div>
                    </div>
                </div>

                <style>{`
                @keyframes gradient {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                
                .animate-gradient {
                    animation: gradient 3s ease infinite;
                }
                
                .animation-delay-500 {
                    animation-delay: 0.5s;
                }
                
                .animation-delay-1000 {
                    animation-delay: 1s;
                }
                
                .delay-300 {
                    animation-delay: 0.3s;
                }
                
                .delay-500 {
                    animation-delay: 0.5s;
                }
                
                .delay-700 {
                    animation-delay: 0.7s;
                }
                
                .delay-1000 {
                    animation-delay: 1s;
                }
                
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                
                .animate-fade-in {
                    animation: fade-in 0.6s ease-out;
                }
            `}</style>
            </main>

            <section className='relative w-full min-h-screen flex flex-col justify-center items-center text-center gap-16 px-6 py-20 overflow-hidden bg-linear-to-br from-slate-950 via-purple-950 to-slate-900 '>
                <div className='flex flex-col gap-4'>
                    <h1 className='text-6xl text-pink-400 font-bold'>Built for Your Success</h1>
                    <p className='text-gray-500 text-bold font-sans text-2xl'>We've crafted the ultimate resume-building experience with cutting-edge <br /> features

                    </p>
                </div>
                <div className="grid grid-cols-3 gap-8">

                    {/* Card 1 */}
                    <div className="flex flex-col items-center text-center bg-white p-12 rounded-2xl shadow-lg shadow-black hover:shadow-md hover:scale-105 transition-all">

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="42"
                            height="42"
                            fill="url(#grad)"
                            viewBox="0 0 16 16"
                        >
                            <defs>
                                <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                                    <stop offset="0%" stopColor="#a855f7" />
                                    <stop offset="100%" stopColor="#ec4899" />
                                </linearGradient>
                            </defs>
                            <path d="m.334 0 4.358 4.359h7.15v7.15l4.358 4.358V0zM.2 9.72l4.487-4.488v6.281h6.28L6.48 16H.2z" />
                        </svg>

                        <h1 className="text-2xl font-bold text-black mt-4">Lightning Fast</h1>

                        <p className="text-gray-500 text-lg mt-2">
                            Create a professional resume in <br /> under 5 minutes.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="flex flex-col items-center text-center bg-white p-8 rounded-2xl shadow-lg shadow-black hover:shadow-md hover:scale-105 transition-all">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="42"
                            height="42"
                            fill="url(#grad)"
                            viewBox="0 0 16 16"
                        >
                            <defs>
                                <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                                    <stop offset="0%" stopColor="#a855f7" />
                                    <stop offset="100%" stopColor="#ec4899" />
                                </linearGradient>
                            </defs>
                            <path d="m.334 0 4.358 4.359h7.15v7.15l4.358 4.358V0zM.2 9.72l4.487-4.488v6.281h6.28L6.48 16H.2z" />
                        </svg>
                        <h1 className="text-2xl font-bold text-black mt-4">Smart Templates</h1>
                        <p className="text-gray-500 text-lg mt-2">
                            Choose from modern,friendly templates <br /> that make your resume stand out instantly.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="flex flex-col items-center text-center bg-white p-8 rounded-2xl shadow-lg shadow-black hover:shadow-md transition-all hover:scale-105">
                         <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="42"
                            height="42"
                            fill="url(#grad)"
                            viewBox="0 0 16 16"
                        >
                            <defs>
                                <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                                    <stop offset="0%" stopColor="#a855f7" />
                                    <stop offset="100%" stopColor="#ec4899" />
                                </linearGradient>
                            </defs>
                            <path d="m.334 0 4.358 4.359h7.15v7.15l4.358 4.358V0zM.2 9.72l4.487-4.488v6.281h6.28L6.48 16H.2z" />
                        </svg>
                        <h1 className="text-2xl font-bold text-black mt-4">Auto Formatting</h1>
                        <p className="text-gray-500 text-lg mt-2">
                            No need to fix spacing or alignment — <br />everything stays perfectly structured automatically.
                        </p>
                    </div>

                </div>



            </section>

        </>


    );
};

export default Home;