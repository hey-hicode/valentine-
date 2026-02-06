'use client'

import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export function ProposalSection() {
    const [showResponse, setShowResponse] = useState(false);
    const [showVideo, setShowVideo] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    const handleAnswer = (answer: string) => {
        setShowResponse(true);
        // Show video after a brief celebration delay
        setTimeout(() => {
            setShowVideo(true);
        }, 2000);
    };

    useEffect(() => {
        if (showVideo && videoRef.current) {
            videoRef.current.play();
        }
    }, [showVideo]);

    return (
        <section className="relative  w-full  py-32 px-6 bg-gradient-to-b from-purple-50 via-pink-100 to-rose-100 overflow-hidden">
            {/* Animated background elements - Optimized for performance and SSR safety */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {Array.from({ length: 8 }).map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-rose-300/30"
                        style={{
                            left: `${10 + Math.random() * 80}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -100],
                            opacity: [0, 0.4, 0],
                            scale: [0.8, 1.2, 0.8],
                        }}
                        transition={{
                            duration: 10 + Math.random() * 10,
                            repeat: Infinity,
                            ease: "linear",
                            delay: Math.random() * -10,
                        }}
                    >
                        <Heart size={20 + Math.random() * 40} fill="currentColor" />
                    </motion.div>
                ))}
            </div>


            <div className="relative z-10 mx-auto max-w-6xl   text-center">
                {!showResponse ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        {/* Glowing card - Optimized without expensive boxShadow animation */}
                        <motion.div
                            className="backdrop-blur-2xl bg-white/70 rounded-[3rem] p-12 md:p-16 shadow-2xl border-4 border-white/80 relative overflow-hidden"
                            animate={{
                                opacity: [0.95, 1, 0.95],
                            }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-tr from-pink-300/10 to-rose-300/10 pointer-events-none" />
                            {/* Sparkles decoration */}

                            <motion.div
                                className="absolute bottom-8 left-8"
                                animate={{ rotate: -360 }}
                                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                            >
                                <Sparkles className="text-yellow-400" size={40} />
                            </motion.div>

                            <motion.p
                                className="text-2xl md:text-3xl mb-6 text-rose-700"
                                style={{ fontFamily: "'Inter', sans-serif" }}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                            >
                                So here's my question…
                            </motion.p>

                            <motion.h2
                                className="text-5xl md:text-7xl  mb-12 text-rose-900 font-medium font-dancing leading-tight "
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.5, duration: 0.6 }}
                            >
                                Will You Be My Valentine? 💖
                            </motion.h2>

                            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                                <motion.button
                                    onClick={() => handleAnswer("yes")}
                                    className="relative group px-12 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full text-base font-bold shadow-2xl hover:shadow-pink-500/60 transition-all font-sans"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.8 }}
                                >
                                    <span className="flex items-center gap-2">
                                        YES 💕
                                    </span>
                                    <motion.div
                                        className="absolute inset-0 rounded-full bg-pink-300/70 blur-2xl -z-10"
                                        animate={{
                                            scale: [1, 1.2, 1],
                                            opacity: [0.5, 0.8, 0.5]
                                        }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    />
                                </motion.button>

                                <motion.button
                                    onClick={() => handleAnswer("always")}
                                    className="relative group px-12 py-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full text-base font-bold shadow-2xl hover:shadow-rose-500/60 transition-all font-sans"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    initial={{ opacity: 0, x: 30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 1 }}
                                >
                                    <span className="flex items-center gap-2">
                                        ALWAYS YES 😍
                                    </span>
                                    <motion.div
                                        className="absolute inset-0 rounded-full bg-rose-300/70 blur-2xl -z-10"
                                        animate={{
                                            scale: [1, 1.2, 1],
                                            opacity: [0.5, 0.8, 0.5]
                                        }}
                                        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                                    />
                                </motion.button>
                            </div>
                        </motion.div>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        className="w-full"
                    >
                        {!showVideo ? (
                            <motion.div
                                className="backdrop-blur-2xl bg-white/70 rounded-[3rem] p-12 md:p-16 shadow-2xl border-4 border-white/80"
                                animate={{
                                    rotate: [0, 5, -5, 0],
                                }}
                                transition={{ duration: 0.5 }}
                            >
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 0.5, type: "spring", bounce: 0.5 }}
                                >
                                    <Heart className="mx-auto mb-6 fill-rose-500 text-rose-500" size={100} />
                                </motion.div>

                                <motion.h2
                                    className="text-5xl md:text-7xl mb-6 text-rose-900 font-dancing"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                >
                                    You've Made Me The Happiest! 🎉
                                </motion.h2>

                                <motion.p
                                    className="text-xl md:text-2xl text-rose-700 mb-6 font-sans"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                >
                                    I promise to cherish every moment with you, today and always. ❤️
                                </motion.p>

                                <motion.p
                                    className="text-lg text-rose-600 font-sans"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.7 }}
                                >
                                    I have something special to show you...
                                </motion.p>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8 }}
                                className="w-full max-w-5xl mx-auto"
                            >
                                {/* Video Container */}
                                <motion.div
                                    className="backdrop-blur-2xl bg-white/70 rounded-3xl p-6 md:p-8 shadow-2xl border-4 border-white/80"
                                    initial={{ scale: 0.8 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 0.5, type: "spring" }}
                                >
                                    <motion.h3
                                        className="text-3xl md:text-5xl mb-6 text-rose-900 text-center font-dancing"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.3 }}
                                    >
                                        A Special Message For You 💕
                                    </motion.h3>

                                    {/* Video Player */}
                                    <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-black">
                                        <video
                                            ref={videoRef}
                                            className="w-full aspect-video"
                                            controls
                                            playsInline
                                        >
                                            {/* Replace this URL with your own video URL */}
                                            <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
                                            Your browser does not support the video tag.
                                        </video>
                                    </div>

                                    {/* Caption below video */}
                                    <motion.p
                                        className="text-center text-rose-700 mt-6 text-lg md:text-xl font-sans"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.6 }}
                                    >
                                        Every frame, every second... all my love for you ❤️
                                    </motion.p>
                                </motion.div>

                                {/* Decorative hearts around video */}
                                <motion.div
                                    className="flex justify-center gap-4 mt-8"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 1 }}
                                >
                                    {[...Array(5)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            animate={{
                                                y: [0, -10, 0],
                                                scale: [1, 1.2, 1],
                                            }}
                                            transition={{
                                                duration: 2,
                                                repeat: Infinity,
                                                delay: i * 0.2,
                                            }}
                                        >
                                            <Heart className="fill-pink-400 text-pink-400" size={24 + i * 4} />
                                        </motion.div>
                                    ))}
                                </motion.div>
                            </motion.div>
                        )}
                    </motion.div>
                )}
            </div>
        </section>
    );
}
