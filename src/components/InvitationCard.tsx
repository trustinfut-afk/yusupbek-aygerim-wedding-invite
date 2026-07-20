import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import Countdown from "./Countdown";
import { WeddingTheme } from "../types";

interface InvitationCardProps {
  theme?: WeddingTheme;
}

// Custom crisp SVG Art Deco Corner Left
const ArtDecoCornerLeft = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Outer border lines */}
    <line x1="6" y1="6" x2="6" y2="110" stroke="currentColor" strokeWidth="1.5" />
    <line x1="6" y1="6" x2="110" y2="6" stroke="currentColor" strokeWidth="1.5" />
    
    {/* Inner decorative parallel lines */}
    <line x1="14" y1="14" x2="14" y2="80" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.7" />
    <line x1="14" y1="14" x2="80" y2="14" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.7" />
    
    <line x1="22" y1="22" x2="22" y2="50" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.5" />
    <line x1="22" y1="22" x2="50" y2="22" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.5" />

    {/* Classic Art Deco Diamond Star at the corner intersection */}
    <path
      d="M 6 6 L 10 14 L 14 6 L 22 10 L 14 14 L 14 22 L 10 14 L 6 22 L 6 14 L -2 10 Z"
      fill="currentColor"
    />
    
    {/* Extra elegant star spikes */}
    <line x1="10" y1="-5" x2="10" y2="25" stroke="currentColor" strokeWidth="0.75" />
    <line x1="-5" y1="10" x2="25" y2="10" stroke="currentColor" strokeWidth="0.75" />
    <line x1="6" y1="6" x2="30" y2="30" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.6" />
  </svg>
);

// Custom crisp SVG Art Deco Corner Right
const ArtDecoCornerRight = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Outer border lines */}
    <line x1="114" y1="6" x2="114" y2="110" stroke="currentColor" strokeWidth="1.5" />
    <line x1="114" y1="6" x2="10" y2="6" stroke="currentColor" strokeWidth="1.5" />
    
    {/* Inner decorative parallel lines */}
    <line x1="106" y1="14" x2="106" y2="80" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.7" />
    <line x1="106" y1="14" x2="40" y2="14" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.7" />
    
    <line x1="98" y1="22" x2="98" y2="50" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.5" />
    <line x1="98" y1="22" x2="70" y2="22" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.5" />

    {/* Classic Art Deco Diamond Star at the corner intersection */}
    <path
      d="M 114 6 L 110 14 L 106 6 L 98 10 L 106 14 L 106 22 L 110 14 L 114 22 L 114 14 L 122 10 Z"
      fill="currentColor"
    />
    
    {/* Extra elegant star spikes */}
    <line x1="110" y1="-5" x2="110" y2="25" stroke="currentColor" strokeWidth="0.75" />
    <line x1="95" y1="10" x2="125" y2="10" stroke="currentColor" strokeWidth="0.75" />
    <line x1="114" y1="6" x2="90" y2="30" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.6" />
  </svg>
);

export default function InvitationCard({ theme = "minimalist" }: InvitationCardProps) {
  // Translate sets for Russian only support
  const t = {
    joinUs: "����������",
    forWeddingOf: "�� ���� ���������",
    names: "������� & �������",
    month: "������",
    day: "�����������",
    year: "2026",
    time: "� 18:00",
    venue: "�������� ������л",
    venueAddress: "�. �������, ��. ��������-1, 1",
    hostsLabel: "������� ��������� � ����� �����������",
    inviteText: "���������� ��� ��������� � ���� ���� ���������, ��������� � ������������� ���� ����� �����. �� ����� ��������� ������ ��� �� ����� ���������!",
  };

  // Sage Green & Gold Theme (Always selected)
  const s = {
    wrapperBg: "bg-[#fcfcfa]",
    cardBg: "bg-white border border-[#c5a880]/15 shadow-xl",
    textCursive: "text-[#345c47]", // Beautiful forest/sage green cursive
    textSerifUppercase: "text-[#1d3527]", // Deep luxury forest green serif
    textAccents: "text-[#c5a880]", // Gold accents
    accentBorder: "border-[#c5a880]",
    accentDivider: "bg-[#c5a880]/30",
    cornerColor: "text-[#c5a880]", // Gold corners
    btnPrimary: "bg-[#345c47] hover:bg-[#254534] text-white",
    subtext: "text-[#5a7065]",
  };

  return (
    <div
      id="invitation-card-root"
      className={`relative min-h-screen ${s.wrapperBg} pb-24 pt-16 overflow-hidden px-4 sm:px-6 transition-colors duration-1000`}
    >
      {/* Main card structured precisely to copy the luxurious paper design invitation */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className={`max-w-lg mx-auto rounded-[32px] p-8 sm:p-12 ${s.cardBg} relative overflow-hidden transition-all duration-1000`}
      >
        {/* Elegant Gold Art-Deco Corners */}
        <ArtDecoCornerLeft className={`absolute top-5 left-5 w-20 h-20 sm:w-24 sm:h-24 ${s.cornerColor} transition-colors duration-1000`} />
        <ArtDecoCornerRight className={`absolute top-5 right-5 w-20 h-20 sm:w-24 sm:h-24 ${s.cornerColor} transition-colors duration-1000`} />

        {/* Outer Card content */}
        <div className="text-center mt-6">
          
          {/* Elegant "Join Us" header */}
          <p className={`font-serif italic font-light text-3xl sm:text-4xl ${s.textCursive} tracking-wide mb-1 transition-colors duration-1000`}>
            {t.joinUs}
          </p>

          {/* Block elegant wide spacing "FOR THE WEDDING OF" */}
          <p className={`font-display text-xs sm:text-[13px] tracking-[0.25em] ${s.textSerifUppercase} font-medium mb-8 transition-colors duration-1000`}>
            {t.forWeddingOf}
          </p>

          {/* Central Watercolor Couple Illustration */}
          <div className="relative w-48 sm:w-56 aspect-[3/4] mx-auto my-8 overflow-hidden rounded-2xl shadow-md border border-[#c5a880]/10 bg-white">
            <img
              src="/src/assets/images/wedding_couple_illustration_1784135170973.jpg"
              alt="Yusupbek & Aygerim Watercolor Portrait"
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Names block in gorgeous elegant serif italic */}
          <div className="my-8">
            <h1 className={`font-serif italic font-light text-4xl sm:text-5xl lg:text-6xl ${s.textCursive} tracking-wide leading-tight transition-colors duration-1000`}>
              ������� <span className={`font-serif not-italic font-normal ${s.textCursive} mx-2 text-3xl sm:text-4xl`}>&</span> �������
            </h1>
          </div>

          {/* Beautiful Invitation message and Hosts family block */}
          <div className="my-8 max-w-sm mx-auto px-4">
            <p className={`font-serif italic text-sm sm:text-base ${s.subtext} leading-relaxed transition-colors duration-1000 mb-5`}>
              {t.inviteText}
            </p>
            <div className={`inline-block border-t border-b ${s.accentBorder} py-2 px-6`}>
              <p className={`font-display text-[10px] sm:text-xs tracking-[0.2em] font-semibold uppercase ${s.textSerifUppercase} transition-colors duration-1000`}>
                {t.hostsLabel}
              </p>
            </div>
          </div>

          {/* Classic Calendar Block directly copying the layout in the image */}
          <div className="my-8 max-w-xs mx-auto">
            {/* Month Header */}
            <p className={`font-display text-xs tracking-[0.25em] uppercase font-semibold ${s.textSerifUppercase} mb-3 transition-colors duration-1000`}>
              {t.month}
            </p>

            {/* Horizontal Line Grid */}
            <div className={`border-t border-b ${s.accentBorder} py-3.5 flex items-center justify-between text-[11px] sm:text-xs tracking-[0.1em] font-semibold transition-colors duration-1000`}>
              {/* Day column */}
              <div className={`w-[40%] uppercase text-center ${s.textSerifUppercase} font-display transition-colors duration-1000`}>
                {t.day}
              </div>

              {/* Day Number column (Large 30) */}
              <div className={`w-[20%] border-l border-r ${s.accentBorder} text-center flex justify-center items-center px-1 transition-colors duration-1000`}>
                <span className={`font-serif text-3xl sm:text-4xl font-light leading-none ${s.textSerifUppercase} transition-colors duration-1000`}>
                  30
                </span>
              </div>

              {/* Time column */}
              <div className={`w-[40%] uppercase text-center ${s.textSerifUppercase} font-display transition-colors duration-1000`}>
                {t.time}
              </div>
            </div>

            {/* Centered Year below the Grid exactly like the invitation layout */}
            <p className={`font-display text-sm tracking-[0.3em] font-semibold ${s.textSerifUppercase} mt-3 transition-colors duration-1000`}>
              {t.year}
            </p>
          </div>

          {/* Venue text style */}
          <div className="my-8">
            <p className={`font-display text-xs tracking-[0.2em] text-wedding-gold font-semibold uppercase mb-2`}>
              ����� ����������
            </p>
            <h2 className={`font-display text-base sm:text-lg font-bold tracking-widest ${s.textSerifUppercase} transition-colors duration-1000 mb-1`}>
              {t.venue}
            </h2>
            <p className={`font-sans text-xs sm:text-sm ${s.subtext} mb-5 transition-colors duration-1000`}>
              {t.venueAddress}
            </p>
            
            {/* Elegant Yandex Map/Navigator Button */}
            <div className="flex justify-center">
              <a
                id="map-yandex"
                href="https://yandex.ru/maps/org/sapphire/125408687770?si=k9neyfwpmquhyanw60hk9v2wg8"
                target="_blank"
                rel="noopener noreferrer"
                className={`px-6 py-2.5 rounded-full font-sans font-medium text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${s.btnPrimary}`}
              >
                <MapPin className="w-4 h-4" />
                ������ ���������
              </a>
            </div>
          </div>

          {/* Elegant countdown timer */}
          <div className="mt-8 pb-4">
            <Countdown theme={theme} />
          </div>

        </div>
      </motion.div>
    </div>
  );
}
