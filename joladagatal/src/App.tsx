import { useState } from "react";
import { surprises } from "./data/surprises";
import { Door } from "./components/Door";
import { toast, Toaster } from "sonner";
import confetti from "canvas-confetti";

function App() {
  const [opened, setOpened] = useState<number[]>([]);

  function openDoor(day: number) {
    if (opened.includes(day)) return;
    setOpened([...opened, day]);
    toast(surprises[day - 1]);
    if (day === 24) confetti({ particleCount: 200, spread: 90 });
  }

  return (
    <>
      <div className="grid">
        {surprises.map((surprise, i) => (
          <Door
            day={i + 1}
            surprise={surprise}
            isOpen={opened.includes(i + 1)}
            onOpen={() => openDoor(i + 1)}
          />
        ))}
      </div>
      <Toaster position="bottom-center" />
    </>
  );
}

export default App;
