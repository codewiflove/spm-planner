"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// SPM 2026 Date - using hypothetical date in 2026
const SPM_DATE = new Date("2026-12-01T00:00:00");

// Motivational quotes
const QUOTES = [
  " Setiap langkah kecil hari ini adalah kejayaan besar esok. 💪",
  " Tidak ada yang mustahil jika ada disiplin dan usaha! 🔥",
  " Fate menentukan siapa yang berusaha, bukan siapa yang duduk menunggu. ⚡",
  " Cuba lagi, gagal lagi, cuba lagi - sampai berjaya! 🎯",
  " SPM bukan akhir dunia, tapi token ke masa depan yang lebih cerah! 🌟",
  " Jangan bersedih kalauFail, belajar dari kesalahan dan teruskan! 📚",
  " Hari ini aku study, esok aku relax. Balance adalah kunci! ⚖️",
  " confidence anda = result anda. Stay confident! 💎",
  " Small progress is still progress. Jangan give up! 🚀",
  " Setiap buku yang anda baca mendekatkan anda kepada cita cita! 📖",
  " Stay focused and never give up. Anda boleh buat ini! 💪",
  " Trialexam bukan penghakiman akhir. Learn and improve! 📝",
  " Sleep early, wake up early, study happily! 🌅",
  " Anda lebih capable dari yang anda sangka! Believe in yourself! ⭐",
  " Masa itu emas. Jimat masa, maximum kan study! ⏰",
];

// Study schedules based on stream
const SCHEDULES = {
  sains: {
    title: "Jadual Auto (Sains Tulen)",
    days: [
      { day: "Isnin", subjects: ["Bahasa Melayu", "Sejarah"] },
      { day: "Selasa", subjects: ["Fizik", "Matematik Tambahan"] },
      { day: "Rabu", subjects: ["Kimia", "Bahasa Inggeris"] },
      { day: "Khamis", subjects: ["Biologi", "Matematik"] },
      { day: "Jumaat", subjects: ["Fizik / Kimia (Praktis)", "Revision"] },
      { day: "Sabtu", subjects: ["Trial Paper", "Weak Topics"] },
      { day: "Ahad", subjects: ["Rest & Relax", "Light Revision"] },
    ],
  },
  sastera: {
    title: "Jadual Auto (Sastera/Perniagaan)",
    days: [
      { day: "Isnin", subjects: ["Bahasa Melayu", "Sejarah"] },
      { day: "Selasa", subjects: ["Bahasa Inggeris", "Ekonomi Asas"] },
      { day: "Rabu", subjects: ["Pengajian Perniagaan", "Matematik"] },
      { day: "Khamis", subjects: ["Sains", "Geografi"] },
      { day: "Jumaat", subjects: ["Bahasa Arab / PV", "Revision"] },
      { day: "Sabtu", subjects: ["Trial Paper", "Essay Practice"] },
      { day: "Ahad", subjects: ["Rest & Relax", "Light Revision"] },
    ],
  },
};

function Countdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const diff = SPM_DATE.getTime() - now.getTime();
      
      if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { value: timeLeft.days, label: "Hari" },
    { value: timeLeft.hours, label: "Jam" },
    { value: timeLeft.minutes, label: "Minit" },
    { value: timeLeft.seconds, label: "Saat" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center mb-8"
    >
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-neon-pink">SPM 2026</h2>
      <div className="flex justify-center gap-2 md:gap-4 flex-wrap">
        {timeUnits.map((unit, index) => (
          <motion.div
            key={unit.label}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-[#12121a] border border-[#b400ff]/30 rounded-xl p-3 md:p-4 min-w-[70px] md:min-w-[90px] glow-purple"
          >
            <div className="text-2xl md:text-4xl font-black text-neon-cyan">
              {String(unit.value).padStart(2, "0")}
            </div>
            <div className="text-xs md:text-sm text-gray-400 mt-1">{unit.label}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function StreamSelector({ selected, onSelect }: { selected: string; onSelect: (stream: string) => void }) {
  const streams = [
    { id: "sains", label: "🔬 Sains Tulen", color: "neon-green" },
    { id: "sastera", label: "📚 Sastera/Perniagaan", color: "neon-cyan" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="mb-8"
    >
      <h3 className="text-lg font-semibold mb-4 text-center text-gray-300">Pilih Aliran Anda</h3>
      <div className="flex gap-3 justify-center flex-wrap">
        {streams.map((stream) => (
          <motion.button
            key={stream.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(stream.id)}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              selected === stream.id
                ? stream.color === "neon-green"
                  ? "bg-[#00ff88]/20 border-2 border-[#00ff88] text-neon-green glow-pink"
                  : "bg-[#00ffff]/20 border-2 border-[#00ffff] text-neon-cyan glow-cyan"
                : "bg-[#12121a] border border-gray-700 text-gray-400 hover:border-gray-500"
            }`}
          >
            {stream.label}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}

function Schedule({ stream }: { stream: string }) {
  const schedule = SCHEDULES[stream as keyof typeof SCHEDULES];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-[#12121a]/80 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-[#ff00ff]/20 mb-8"
    >
      <h3 className="text-xl font-bold mb-4 text-neon-pink flex items-center gap-2">
        📅 {schedule.title}
      </h3>
      <div className="grid gap-3">
        {schedule.days.map((day, index) => (
          <motion.div
            key={day.day}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + index * 0.05 }}
            className="flex flex-col md:flex-row md:items-center gap-2 p-3 rounded-xl bg-[#0a0a0f]/50 border border-gray-800"
          >
            <span className="font-bold text-neon-purple min-w-[80px]">{day.day}</span>
            <span className="text-gray-300 text-sm">{day.subjects.join(" + ")}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function Quote() {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    // Use date as seed for consistent daily quote
    const today = new Date();
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
    setQuote(QUOTES[dayOfYear % QUOTES.length]);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="text-center"
    >
      <div className="bg-gradient-to-r from-[#b400ff]/20 via-[#ff00ff]/20 to-[#00ffff]/20 rounded-2xl p-6 border border-[#ff00ff]/30"
      >
        <p className="text-lg md:text-xl font-medium text-gray-200 italic">&ldquo;{quote}&rdquo;</p>
        <p className="text-sm text-gray-500 mt-3">✨ Daily Motivation</p>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const [stream, setStream] = useState("sains");

  return (
    <div className="min-h-screen py-8 px-4 md:px-8 max-w-2xl mx-auto">
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-3xl md:text-5xl font-black mb-2 text-neon-cyan">
          SPM Planner ⏳
        </h1>
        <p className="text-gray-400 text-sm md:text-base">
          Countdown & Jadual Study Anda
        </p>
      </motion.header>

      <Countdown />
      <StreamSelector selected={stream} onSelect={setStream} />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={stream}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.3 }}
        >
          <Schedule stream={stream} />
        </motion.div>
      </AnimatePresence>

      <Quote />

      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-center mt-8 text-gray-500 text-xs"
      >
        <p>Made with ❤️ for SPM Students 2026</p>
        <p className="mt-1">codewiflove/spm-planner</p>
      </motion.footer>
    </div>
  );
}
