import { useState } from "react";

const songs = [
  {
    id: 1,
    title: "Alamak",
    artist: "Rizky Febian & Adrian Khalif",
    url: "/songs/Rizky Febian & Adrian Khalif - Alamak.mp3",
    duration: "3.41",
  },
  {
    id: 2,
    title: "Tanpa Bicara",
    artist: "Rizwan Fadilah",
    url: "/songs/Rizwan Fadilah - Tanpa Bicara.mp3",
    duration: "3.49",
  },
  {
    id: 3,
    title: "Senja Sudut Kota",
    artist: "Samuel Cipta",
    url: "/songs/SAMUEL CIPTA - SENJA SUDUT KOTA.mp3",
    duration: "3.43",
  },
  {
    id: 4,
    title: "Terlukis Indah",
    artist: "Rizky Febian & Ziva Magnolya",
    url: "/songs/Rizky Febian & Ziva Magnolya - Terlukis Indah.mp3",
    duration: "4.12",
  },
];

export const useMusic = () => {
  const [allSongs, setAllSongs] = useState(songs);
  const [currentTrack, setCurrentTrack] = useState(songs[0]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);

  const handlePlaySong = (song, index) => {
    setCurrentTrack(song);
    setCurrentTrackIndex(index);
    setIsPlaying(false);
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => {
      const nextIndex = (prev + 1) % allSongs.length;
      setCurrentTrack(allSongs[nextIndex]);
      return nextIndex;
    });
    setIsPlaying(false);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => {
      const nextIndex = prev === 0 ? allSongs.length - 1 : prev - 1;
      setCurrentTrack(allSongs[nextIndex]);
      return nextIndex;
    });
    setIsPlaying(false);
  };

  const formatTime = (time) => {
    if (isNaN(time) || time === undefined) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds.toString().padStart(2, "0")}`; // Ensure two digits for seconds
  };

  const play = () => setIsPlaying(true);
  const pause = () => setIsPlaying(false);

  return {
    allSongs,
    handlePlaySong,
    currentTrackIndex,
    currentTrack,
    currentTime,
    setCurrentTime,
    formatTime,
    duration,
    setDuration,
    nextTrack,
    prevTrack,
    play,
    pause,
    isPlaying,
    volume,
    setVolume,
  };
};
