import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  const [email, setEmail] = useState('');
  const [timeLeft, setTimeLeft] = useState({
    days: 39,
    hours: 7,
    minutes: 28,
    seconds: 19
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const avatars = [
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
  ];

  return (
    <section className="flex flex-col items-center justify-center min-h-screen px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center max-w-2xl mx-auto text-center"
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-12"
        >
          <div className="w-20 h-20 bg-[#1a1a1a] flex items-center justify-center shadow-lg">
            
          </div>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-4 text-[#1a1a1a]"
        >
          Get early access
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-10 text-[#666] max-w-lg"
        >
          Getting things ready
        </motion.p>

        {/* Email Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="w-full max-w-xl mb-8"
        >
          <div className="relative flex items-center bg-white rounded-full shadow-sm border border-[#e5e5e5] overflow-hidden">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 px-8 py-4 bg-transparent text-[#1a1a1a] placeholder:text-[#999] outline-none"
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-[#1a1a1a] text-white rounded-full m-1 transition-all duration-300 hover:bg-[#333]"
            >
              Join waitlist
            </motion.button>
          </div>
        </motion.div>

        {/* Avatars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex items-center gap-3 mb-16"
        >
          <div className="flex -space-x-3">
            {avatars.map((avatar, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                className="relative"
              >
                <ImageWithFallback
                  src={avatar}
                  alt={`User ${index + 1}`}
                  className="w-12 h-12 rounded-full border-4 border-[#f5f5f3] object-cover"
                />
              </motion.div>
            ))}
          </div>
          <span className="text-[#666]">Join +5,000 others on the waitlist</span>
        </motion.div>

        {/* Countdown Timer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex items-center gap-4"
        >
          <TimerUnit value={timeLeft.days} label="DAYS" delay={0.9} />
          <Separator delay={1.0} />
          <TimerUnit value={timeLeft.hours} label="HOURS" delay={1.1} />
          <Separator delay={1.2} />
          <TimerUnit value={timeLeft.minutes} label="MINUTES" delay={1.3} />
          <Separator delay={1.4} />
          <TimerUnit value={timeLeft.seconds} label="SECONDS" delay={1.5} />
        </motion.div>
      </motion.div>
    </section>
  );
}

function TimerUnit({ value, label, delay }: { value: number; label: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col items-center"
    >
      <motion.div
        key={value}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-2xl px-6 py-4 shadow-sm border border-[#e5e5e5] min-w-[100px] text-center"
      >
        <div className="text-4xl text-[#1a1a1a] tabular-nums">
          {value.toString().padStart(2, '0')}
        </div>
      </motion.div>
      <div className="text-xs text-[#999] mt-2 tracking-wider">{label}</div>
    </motion.div>
  );
}

function Separator({ delay }: { delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay }}
      className="text-3xl text-[#999] mb-8"
    >
      :
    </motion.div>
  );
}
