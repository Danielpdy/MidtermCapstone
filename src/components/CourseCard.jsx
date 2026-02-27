import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Clock } from "lucide-react";

const colorMap = {
  primary: "border-primary/30 hover:border-primary/60",
  secondary: "border-secondary/30 hover:border-secondary/60",
  teal: "border-teal/30 hover:border-teal/60",
};

const iconBgMap = {
  primary: "bg-primary/10 text-primary",
  secondary: "bg-secondary/10 text-secondary",
  teal: "bg-teal/10 text-teal",
};

const CourseCard = ({ course, index }) => {
  const [expanded, setExpanded] = useState(false);
  const Icon = course.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <motion.div
        layout
        onClick={() => setExpanded(!expanded)}
        className={`glass rounded-2xl p-6 cursor-pointer transition-all duration-300 border-2 ${colorMap[course.color]} group`}
        whileHover={{ scale: 1.02, y: -4 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-xl ${iconBgMap[course.color]} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
            <Icon size={24} />
          </div>
          <span className="font-mono text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
            {course.code}
          </span>
        </div>

        <h3 className="font-display font-semibold text-lg mb-2 text-foreground">
          {course.name}
        </h3>

        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
          {course.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock size={14} />
            <span>{course.hours} Credit Hours</span>
          </div>

          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown size={18} className="text-muted-foreground" />
          </motion.div>
        </div>

        <div className="mt-3 h-1 rounded-full bg-muted overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 + index * 0.05 }}
            className={`h-full rounded-full ${
              course.color === "primary" ? "bg-primary" : course.color === "teal" ? "bg-teal" : "bg-secondary"
            }`}
          />
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="pt-4 mt-4 border-t border-border">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {course.details}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <span className={`text-xs font-mono px-2 py-1 rounded ${iconBgMap[course.color]}`}>
                    Level {course.level}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default CourseCard;
