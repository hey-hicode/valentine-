'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import Image from 'next/image'

const IMAGES = ['/tolu1.jpeg', '/tolu2.jpeg', '/tolu3.jpeg', '/tolu4.jpeg']

export function Balloons() {
    const [balloons, setBalloons] = useState<{ id: number; x: number; image: string; size: number; duration: number; delay: number }[]>([])

    useEffect(() => {
        const newBalloons = Array.from({ length: 12 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            image: IMAGES[i % IMAGES.length],
            size: Math.random() * 60 + 80,
            duration: Math.random() * 20 + 20,
            delay: Math.random() * -20,
        }))
        setBalloons(newBalloons)
    }, [])

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {balloons.map((balloon) => (
                <motion.div
                    key={balloon.id}
                    initial={{ y: '110vh', x: `${balloon.x}vw`, opacity: 0 }}
                    animate={{
                        y: '-30vh',
                        x: [`${balloon.x}vw`, `${balloon.x + (Math.random() * 20 - 10)}vw`, `${balloon.x}vw`],
                        opacity: [0, 0.7, 0.7, 0],
                        rotate: [0, 10, -10, 0],
                    }}
                    transition={{
                        y: { duration: balloon.duration, repeat: Infinity, ease: 'linear', delay: balloon.delay },
                        x: { duration: balloon.duration / 2, repeat: Infinity, ease: 'easeInOut', delay: balloon.delay },
                        opacity: { duration: balloon.duration, repeat: Infinity, ease: 'linear', delay: balloon.delay },
                        rotate: { duration: 5, repeat: Infinity, ease: 'easeInOut' }
                    }}
                    className="absolute"
                >
                    <div
                        className="relative p-1.5 bg-white shadow-xl border-2 border-white/50 overflow-hidden"
                        style={{
                            width: balloon.size,
                            height: balloon.size * 1.25,
                            borderRadius: '1rem',
                            transform: 'rotate(-2deg)'
                        }}
                    >
                        <Image
                            src={balloon.image}
                            alt="Memory Balloon"
                            fill
                            className="object-cover"
                        />
                    </div>
                    {/* Optional string */}
                    <div className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 w-[1px] h-[40px] bg-gradient-to-b from-white/30 to-transparent" />
                </motion.div>
            ))}
        </div>
    )
}
