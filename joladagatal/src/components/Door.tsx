import { disableInstantTransitions } from "motion/react";
import { div } from "motion/react-client";
import { motion } from "framer-motion";
import { Gift } from "lucide-react";

type DoorProps = {
  day: number;
  surprise: string;
  isOpen: boolean;
  onOpen: (day: number) => void;
};

export function Door({ day, surprise, isOpen, onOpen }: DoorProps) {
  return (
    <div className="cell">
      <div className="inside">
        {day} - {surprise}
      </div>
      <motion.button
        aria-label={`${day}. desember`}
        className="door"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{ transformOrigin: "left" }}
        animate={{ rotateY: isOpen ? -110 : 0 }}
        transition={{ duration: 0.6 }}
        onClick={() => onOpen(day)}
      >
        {day} <Gift size={18} />
      </motion.button>
    </div>
  );
}
