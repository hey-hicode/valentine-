'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export function Roses() {
    const [petals, setPetals] = useState<{ id: number; x: number; delay: number; duration: number; rotation: number }[]>([])

    useEffect(() => {
        const newPetals = Array.from({ length: 12 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            delay: Math.random() * 10,
            duration: Math.random() * 8 + 6,
            rotation: Math.random() * 360,
        }))
        setPetals(newPetals)
    }, [])

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {petals.map((petal) => (
                <motion.div
                    key={petal.id}
                    initial={{ y: '-10vh', x: `${petal.x}vw`, rotate: petal.rotation, opacity: 0 }}
                    animate={{
                        y: '110vh',
                        x: `${petal.x + (Math.random() * 20 - 10)}vw`,
                        rotate: petal.rotation + 360,
                        opacity: [0, 1, 1, 0],
                    }}
                    transition={{
                        duration: petal.duration,
                        repeat: Infinity,
                        delay: petal.delay,
                        ease: 'easeInOut',
                    }}
                    className="absolute w-6 h-6"
                >
                    <svg viewBox="0 0 24 24" fill="#E91E63" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                </motion.div>
            ))}
        </div>
    )
}
