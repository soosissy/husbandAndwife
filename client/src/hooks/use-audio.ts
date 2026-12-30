import { create } from "zustand";
import boo1 from "@assets/boo1_1776099986352.mp3";
import boo2 from "@assets/boo2_1776099986352.mp3";
import boo3 from "@assets/boo3_1776099986351.mp3";
import cheer1 from "@assets/cheer1_1776099986354.mp3";
import cheer2 from "@assets/cheer2_1776099986353.mp3";
import cheer3 from "@assets/cheer3_1776099986353.mp3";

interface AudioState {
  isPlaying: boolean;
  volume: number;
  currentTrack: string | null;
  toggleMusic: () => void;
  setVolume: (v: number) => void;
  playSfx: (type: "click" | "transition" | "cheer" | "boo") => void;
  setTrack: (track: string | null) => void;
}

const tracks: Record<string, string> = {
  setup: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  playing: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  victory: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  "Pet Slave": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
  "Chastity Slave":
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
  "Fucktoy Sex Slave":
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
  "Sissy Slave":
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
  "Pain & Discipline Slave":
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3",
  "Humiliation Slave":
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3",
  "Role Reversal":
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
  "Body Worship Slave":
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
};

const sfx: Record<string, string | string[]> = {
  click: "/audio/click.mp3",
  transition: "/audio/transition.mp3",
  cheer: [cheer1, cheer2, cheer3],
  boo: [boo1, boo2, boo3],
};

export const useAudio = create<AudioState>((set, get) => {
  let currentAudio: HTMLAudioElement | null = null;
  let nextAudio: HTMLAudioElement | null = null;

  const fadeOut = (audio: HTMLAudioElement, duration = 2000) => {
    const startVolume = audio.volume;
    const interval = 50;
    const steps = duration / interval;
    const stepAmount = startVolume / steps;

    const timer = setInterval(() => {
      if (audio.volume > stepAmount) {
        audio.volume -= stepAmount;
      } else {
        audio.volume = 0;
        audio.pause();
        clearInterval(timer);
      }
    }, interval);
  };

  const fadeIn = (
    audio: HTMLAudioElement,
    targetVolume: number,
    duration = 2000,
  ) => {
    audio.volume = 0;
    audio.play().catch((e) => console.error("Playback failed", e));
    const interval = 50;
    const steps = duration / interval;
    const stepAmount = targetVolume / steps;

    const timer = setInterval(() => {
      if (audio.volume < targetVolume - stepAmount) {
        audio.volume += stepAmount;
      } else {
        audio.volume = targetVolume;
        clearInterval(timer);
      }
    }, interval);
  };

  return {
    isPlaying: false,
    volume: 0.3,
    currentTrack: null,
    toggleMusic: () => {
      const { isPlaying } = get();
      if (currentAudio) {
        if (isPlaying) {
          currentAudio.pause();
          set({ isPlaying: false });
        } else {
          currentAudio.play().catch((e) => console.error("Playback failed", e));
          set({ isPlaying: true });
        }
      } else {
        const { currentTrack, volume } = get();
        if (currentTrack && tracks[currentTrack]) {
          currentAudio = new Audio(tracks[currentTrack]);
          currentAudio.loop = true;
          currentAudio.volume = volume;
          currentAudio.play().catch((e) => console.error("Playback failed", e));
          set({ isPlaying: true });
        }
      }
    },
    setVolume: (v) => {
      if (currentAudio) currentAudio.volume = v;
      if (nextAudio) nextAudio.volume = v;
      set({ volume: v });
    },
    playSfx: (type) => {
      const sound = sfx[type];
      const url = Array.isArray(sound)
        ? sound[Math.floor(Math.random() * sound.length)]
        : sound;
      const effect = new Audio(url);
      effect.volume = Math.min(1, get().volume * 1.5);
      effect.play().catch(() => {});
    },
    setTrack: (track) => {
      const { volume, currentTrack: activeTrack, isPlaying } = get();
      if (track === activeTrack) return;

      const trackUrl = track ? tracks[track] : null;

      if (currentAudio && isPlaying) {
        fadeOut(currentAudio);
      }

      if (trackUrl) {
        nextAudio = new Audio(trackUrl);
        nextAudio.loop = true;
        if (isPlaying || !currentAudio) {
          fadeIn(nextAudio, volume);
          set({ isPlaying: true });
        } else {
          nextAudio.volume = volume;
        }
        currentAudio = nextAudio;
        nextAudio = null;
      } else {
        currentAudio = null;
      }

      set({ currentTrack: track });
    },
  };
});
