import { useState, useEffect } from "react";
import { WeddingTheme } from "../types";

interface CountdownProps {
  theme?: WeddingTheme;
}

export default function Countdown({ theme = "minimalist" }: CountdownProps) {
  const targetDate = new Date("2026-08-30T18:00:00").getTime();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isOver: false,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isOver: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds, isOver: false });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const timeBlocks = [
    { label: "����", value: timeLeft.days, labelUz: "Kun" },
    { label: "�����", value: timeLeft.hours, labelUz: "Soat" },
    { label: "�����", value: timeLeft.minutes, labelUz: "Daqiqa" },
    { label: "������", value: timeLeft.seconds, labelUz: "Soniya" },
  ];

  // Dynamic styles based on theme
  const styles = {
    burgundy: {
      containerBg: "bg-white/80 backdrop-blur-md border border-wedding-gold/25 shadow-md",
      titleText: "text-wedding-burgundy",
      blockBg: "bg-wedding-wine/5 border border-wedding-wine/10",
      numText: "text-wedding-burgundy",
      labelText: "text-[#7c6352]"
    },
    emerald: {
      containerBg: "bg-[#052b21]/80 backdrop-blur-md border border-[#dfba82]/30 shadow-md",
      titleText: "text-[#dfba82]",
      blockBg: "bg-[#dfba82]/5 border border-[#dfba82]/15",
      numText: "text-white",
      labelText: "text-[#dfba82]"
    },
    minimalist: {
      containerBg: "bg-white/80 backdrop-blur-md border border-gray-200/80 shadow-md",
      titleText: "text-[#2d3a34]",
      blockBg: "bg-[#8a9a86]/10 border border-[#8a9a86]/20",
      numText: "text-[#3c4a42]",
      labelText: "text-[#5a6e63]"
    }
  };

  const current = styles[theme];

  return (
    <div id="countdown-container" className={`my-8 px-4 py-6 rounded-2xl max-w-md mx-auto transition-all duration-1000 ${current.containerBg}`}>
      <h3 className={`font-serif text-lg font-medium uppercase tracking-wider text-center mb-5 transition-colors duration-1000 ${current.titleText}`}>
        �� ������� ��������:
      </h3>
      
      {timeLeft.isOver ? (
        <div className={`text-center font-serif text-xl py-3 ${current.titleText}`}>
          ���� ���������� ���� ������! ??
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-sm mx-auto">
          {timeBlocks.map((block, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-1000 ${current.blockBg}`}
            >
              <span className={`font-serif text-2xl sm:text-3xl font-light transition-colors duration-1000 ${current.numText}`}>
                {String(block.value).padStart(2, "0")}
              </span>
              <span className={`font-sans text-[9px] sm:text-[10px] uppercase tracking-wider mt-1 text-center transition-colors duration-1000 ${current.labelText}`}>
                {block.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
