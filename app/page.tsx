import Timer from "@/components/Timer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-10 bg-[#0a0f1e] px-4 py-12">
      <h1 className="text-2xl font-bold text-white sm:text-3xl">
        Pomodoro Timer
      </h1>
      <Timer />
    </main>
  );
}
