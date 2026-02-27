import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Filter } from "lucide-react";
import { courses } from "@/data/courses";
import CourseCard from "./CourseCard";

const levels = [
  { label: "All", value: 0 },
  { label: "100", value: 100 },
  { label: "200", value: 200 },
  { label: "300", value: 300 },
  { label: "400", value: 400 },
];

const CourseGrid = () => {
  const [search, setSearch] = useState("");
  const [activeLevel, setActiveLevel] = useState(0);

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      const matchSearch =
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.code.toLowerCase().includes(search.toLowerCase()) ||
        c.description.toLowerCase().includes(search.toLowerCase());
      const matchLevel = activeLevel === 0 || c.level === activeLevel;
      return matchSearch && matchLevel;
    });
  }, [search, activeLevel]);

  return (
    <section id="courses" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4">
            Course <span className="text-gradient">Catalog</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Every course I worked through over three years — click any card to see what it actually covered.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-4 mb-10 max-w-2xl mx-auto"
        >
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all bg-transparent"
            />
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl glass">
            <Filter size={16} className="text-muted-foreground ml-2 mr-1" />
            {levels.map((l) => (
              <button
                key={l.value}
                onClick={() => setActiveLevel(l.value)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                  activeLevel === l.value
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course, i) => (
            <CourseCard key={course.id} course={course} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-muted-foreground mt-12 text-lg"
          >
            No courses found. Try adjusting your search or filters.
          </motion.p>
        )}
      </div>
    </section>
  );
};

export default CourseGrid;
