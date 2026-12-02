import { useState, type SubmitEvent } from "react";
import type { Goal } from "./types";
import "./App.css";
import { GoalItem } from "./components/GoalItem";
import { Plus, Target } from "lucide-react";
import { Toaster, toast } from "sonner";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "motion/react";

function App() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [text, setText] = useState("");

  function addGoal(e: SubmitEvent) {
    e.preventDefault();
    if (text.trim() === "") return;

    setGoals([...goals, { id: crypto.randomUUID(), text: text, done: false }]);
    toast.success(`Nýtt markmið ${text}`);
    setText("");
  }

  function toggleGoal(id: string) {
    const next = goals.map((goal) =>
      goal.id === id ? { ...goal, done: !goal.done } : goal,
    );
    if (next.every((g) => g.done)) {
      confetti();
      toast("Öllum markmiðum náð!");
    }
    setGoals(next);
  }

  function removeGoal(id: string) {
    setGoals(goals.filter((goal) => goal.id !== id));
    toast("Markmiði eytt");
  }

  return (
    <main className="app">
      <h1>
        <Target size={32} />
        Markmiðalisti
      </h1>

      <form onSubmit={addGoal}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Nýtt markmið..."
        />
        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus size={18} />
        </motion.button>
      </form>

      <ul>
        <AnimatePresence>
          {goals.map((goal) => (
            <GoalItem
              key={goal.id}
              goal={goal}
              onToggle={toggleGoal}
              onRemove={removeGoal}
            />
          ))}
        </AnimatePresence>
      </ul>
      <Toaster position="bottom-center" />
    </main>
  );
}

export default App;
