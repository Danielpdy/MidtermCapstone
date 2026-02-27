import { motion } from "framer-motion";
import { courses } from "@/data/courses";

const Timeline = () => {
  return (
    <section id="timeline" className="relative py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4">
            Learning <span className="text-gradient">Roadmap</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Follow the progression from introductory to advanced coursework.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5 bg-border" />

          {courses.map((course, i) => {
            const Icon = course.icon;
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`relative flex items-center mb-8 ${
                  isLeft ? "sm:flex-row" : "sm:flex-row-reverse"
                } flex-row`}
              >
                <div className={`flex-1 ${isLeft ? "sm:pr-12 sm:text-right" : "sm:pl-12"} pl-16 sm:pl-0`}>
                  <div className="glass rounded-xl p-4 inline-block">
                    <div className={`flex items-center gap-2 mb-1 ${isLeft ? "sm:justify-end" : ""}`}>
                      <span className="font-mono text-xs text-muted-foreground">{course.code}</span>
                    </div>
                    <h3 className="font-display font-semibold text-sm">{course.name}</h3>
                  </div>
                </div>

                <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 z-10">
                  <motion.div
                    whileInView={{ scale: [0, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      course.color === "primary"
                        ? "bg-primary text-primary-foreground"
                        : course.color === "teal"
                        ? "bg-teal text-teal-foreground"
                        : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    <Icon size={16} />
                  </motion.div>
                </div>

                <div className="flex-1 hidden sm:block" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
