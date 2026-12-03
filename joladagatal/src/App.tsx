import { surprises } from "./data/surprises";
import { Door } from "./components/Door";
import { toast, Toaster } from "sonner";
import confetti from "canvas-confetti";
import { useLocalStorage } from "./hooks/useLocalStorage";

function App() {
  const [opened, setOpened] = useLocalStorage<number[]>("opened-doors", []);

  function isUnlocked(day: number): boolean {
    const date = new Date();
    const currentMonth = date.getMonth();
    const currentDay = date.getDate();
    console.log("month:", currentMonth);
    console.log("day:", currentDay);
    return currentMonth === 11 && day <= currentDay;
  }

  function openDoor(day: number) {
    if (opened.includes(day)) return;
    if (isUnlocked(day)) {
      setOpened([...opened, day]);
      toast(surprises[day - 1]);
      if (day === 24) confetti({ particleCount: 200, spread: 90 });
    } else {
      toast.error("Þolinmæði!...");
    }
  }

  return (
    <>
      <h1>{opened.length} af 24 hólfum opnuð!</h1>
      <div className="grid">
        {surprises.map((surprise, i) => (
          <Door
            day={i + 1}
            surprise={surprise}
            isOpen={opened.includes(i + 1)}
            isLocked={!isUnlocked(i + 1)}
            onOpen={() => openDoor(i + 1)}
          />
        ))}
      </div>
      <Toaster position="bottom-center" />
    </>
  );
}

export default App;
