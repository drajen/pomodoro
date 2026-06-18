"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Mode = "work" | "shortBreak" | "longBreak";

const DURATIONS: Record<Mode, number> = {
  work: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

const MODE_LABEL: Record<Mode, string> = {
  work: "Focus",
  shortBreak: "Short Break",
  longBreak: "Long Break",
};

const POMODOROS_BEFORE_LONG_BREAK = 4;

function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;
}

function playBeep() {
  const AudioContextClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext })
      .webkitAudioContext;
  const ctx = new AudioContextClass();

  const playTone = (startTime: number, frequency: number) => {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.3, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.25);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(startTime);
    oscillator.stop(startTime + 0.3);
  };

  const now = ctx.currentTime;
  playTone(now, 880);
  playTone(now + 0.35, 880);
  playTone(now + 0.7, 1100);

  setTimeout(() => ctx.close(), 1200);
}

function nextMode(current: Mode, pomodorosCompleted: number): Mode {
  if (current !== "work") return "work";
  const isLongBreakDue = pomodorosCompleted % POMODOROS_BEFORE_LONG_BREAK === 0;
  return isLongBreakDue ? "longBreak" : "shortBreak";
}

export default function Timer() {
  const [mode, setMode] = useState<Mode>("work");
  const [secondsLeft, setSecondsLeft] = useState(DURATIONS.work);
  const [isRunning, setIsRunning] = useState(false);
  const [pomodorosCompleted, setPomodorosCompleted] = useState(0);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const handleTimerEnd = useCallback(() => {
    playBeep();

    setMode((currentMode) => {
      setPomodorosCompleted((currentCount) => {
        const updatedCount =
          currentMode === "work" ? currentCount + 1 : currentCount;

        const upcomingMode = nextMode(currentMode, updatedCount);
        setSecondsLeft(DURATIONS[upcomingMode]);
        setMode(upcomingMode);

        return updatedCount;
      });
      return currentMode;
    });
  }, []);

  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          handleTimerEnd();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, handleTimerEnd]);

  const toggleRunning = () => setIsRunning((prev) => !prev);

  const reset = () => {
    setIsRunning(false);
    setSecondsLeft(DURATIONS[mode]);
  };

  const totalDuration = DURATIONS[mode];
  const progress = (totalDuration - secondsLeft) / totalDuration;

  const radius = 110;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  const isWork = mode === "work";
  const ringColorClass = isWork ? "stroke-blue-500" : "stroke-emerald-500";
  const accentTextClass = isWork ? "text-blue-400" : "text-emerald-400";
  const buttonColorClass = isWork
    ? "bg-blue-500 hover:bg-blue-400"
    : "bg-emerald-500 hover:bg-emerald-400";

  return (
    <div className="flex flex-col items-center gap-8 px-4 text-center">
      <p
        className={`text-sm font-semibold uppercase tracking-[0.2em] ${accentTextClass}`}
      >
        {MODE_LABEL[mode]}
      </p>

      <div className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
        <svg
          className="h-full w-full -rotate-90"
          viewBox="0 0 240 240"
        >
          <circle
            cx="120"
            cy="120"
            r={radius}
            fill="none"
            strokeWidth="10"
            className="stroke-white/10"
          />
          <circle
            cx="120"
            cy="120"
            r={radius}
            fill="none"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className={`transition-all duration-1000 ease-linear ${ringColorClass}`}
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="text-5xl font-bold tabular-nums sm:text-6xl">
            {formatTime(secondsLeft)}
          </span>
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={toggleRunning}
          className={`rounded-full px-8 py-3 text-sm font-semibold text-[#0a0f1e] transition-colors sm:text-base ${buttonColorClass}`}
        >
          {isRunning ? "Pause" : "Start"}
        </button>
        <button
          onClick={reset}
          className="rounded-full border border-white/20 px-8 py-3 text-sm font-semibold text-white/80 transition-colors hover:bg-white/10 sm:text-base"
        >
          Reset
        </button>
      </div>

      <p className="text-sm text-white/50">
        Pomodoros completed:{" "}
        <span className="font-semibold text-white/80">
          {pomodorosCompleted}
        </span>
      </p>
    </div>
  );
}
