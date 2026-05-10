"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export default function Home() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);

  async function togglePlay() {
    const audio = audioRef.current;

    if (!audio) return;

    try {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        await audio.play();
        setIsPlaying(true);
      }
    } catch (error) {
      console.error("Erro ao tocar áudio:", error);
      alert("Não foi possível tocar o áudio. Verifique o arquivo.");
    }
  }

  function handleVolumeChange(event: React.ChangeEvent<HTMLInputElement>) {
    const newVolume = Number(event.target.value);
    setVolume(newVolume);

    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-zinc-950 text-white p-6">
      <div className="w-full max-w-md bg-zinc-900 rounded-2xl shadow-lg p-6 text-center">
        <Image
          src="/capa.jpg"
          alt="Capa do álbum da música A Cor de Marte"
          width={300}
          height={300}
          className="mx-auto mb-6 rounded-2xl shadow-md object-cover"
        />

        <h1 className="text-3xl font-bold mb-2">Player de Áudio</h1>

        <p className="text-zinc-400 mb-1">ANAVITÓRIA</p>

        <p className="text-pink-400 font-semibold mb-6">
          A Cor de Marte
        </p>

        <audio
          ref={audioRef}
          src="/anavitoria.mp3"
          onEnded={() => setIsPlaying(false)}
        />

        <button
          onClick={togglePlay}
          className="w-full bg-pink-500 hover:bg-pink-600 transition rounded-xl py-3 font-semibold mb-6"
        >
          {isPlaying ? "Pausar" : "Tocar"}
        </button>

        <div className="text-left">
          <label className="block mb-2 font-medium">
            Volume: {Math.round(volume * 100)}%
          </label>

          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
            className="w-full"
          />
        </div>
      </div>
    </main>
  );
}