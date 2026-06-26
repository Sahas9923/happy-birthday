"use client";

import { useRef, useState } from "react";
import { Play, Pause } from "lucide-react";

export default function MusicPlayer() {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggleMusic = () => {
    if (playing) {
      audio.current.pause();
    } else {
      audio.current.play();
    }

    setPlaying(!playing);
  };

  return (
    <>
      <audio ref={audio} loop>
        <source src="/music/song.mp3" type="audio/mpeg" />
      </audio>

      <button
        onClick={toggleMusic}
        className="fixed bottom-8 right-8 bg-pink-500 text-white rounded-full p-5 shadow-xl hover:scale-110 duration-300 z-50"
      >
        {playing ? <Pause /> : <Play />}
      </button>
    </>
  );
}