import { useState, useEffect, useRef } from "react";
import { Music, Volume2, VolumeX } from "lucide-react";

interface MusicPlayerProps {
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

export default function MusicPlayer({ isPlaying, setIsPlaying }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    // Initialize audio with Ed Sheeran - Perfect
    audioRef.current = new Audio("https://archive.org/download/ed-sheeran-perfect_202102/Ed%20Sheeran%20-%20Perfect.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.4;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.play().catch((err) => {
        console.log("Auto-play blocked or audio error:", err);
        setIsPlaying(false);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, setIsPlaying]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div id="music-player-container" className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-black/40 backdrop-blur-md border border-white/10 px-3 py-2 rounded-full shadow-lg">
      <button
        id="btn-toggle-music"
        onClick={togglePlay}
        className="flex items-center justify-center text-wedding-gold hover:text-white transition-colors duration-300"
        title={isPlaying ? "�����" : "������ ������"}
      >
        <Music className={`w-5 h-5 ${isPlaying ? "animate-spin" : ""}`} style={{ animationDuration: "6s" }} />
      </button>

      {isPlaying && (
        <>
          <div className="flex gap-1 items-end h-3 w-6 px-1">
            <span className="w-1 bg-wedding-gold animate-bounce" style={{ animationDuration: "1s", animationDelay: "0.1s" }} />
            <span className="w-1 bg-wedding-gold animate-bounce h-2" style={{ animationDuration: "0.8s", animationDelay: "0.3s" }} />
            <span className="w-1 bg-wedding-gold animate-bounce" style={{ animationDuration: "1.2s", animationDelay: "0s" }} />
          </div>

          <button
            id="btn-toggle-mute"
            onClick={toggleMute}
            className="text-wedding-gold hover:text-white transition-colors duration-300 ml-1"
            title={isMuted ? "�������� ����" : "��������� ����"}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </>
      )}
    </div>
  );
}
