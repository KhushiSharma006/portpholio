import { Card } from "@/components/ui/card";
import { Code2, Database, GitBranch, Laptop } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: Code2,
      title: "Programming Languages",
      skills: ["C", "C++ (DSA)", "Python"],
      color: "from-primary-light/20",
      delay: "0s",
    },
    {
      icon: Laptop,
      title: "Web Development",
      skills: ["HTML", "CSS", "JavaScript"],
      color: "from-secondary/20",
      delay: "0.1s",
    },
    {
      icon: Database,
      title: "Database",
      skills: ["SQL", "Database Design"],
      color: "from-accent/20",
      delay: "0.2s",
    },
    {
      icon: GitBranch,
      title: "Version Control",
      skills: ["Git", "GitHub", "Collaboration"],
      color: "from-primary/20",
      delay: "0.3s",
    },
  ];

  const softSkills = [
    "Teamwork",
    "Problem Solving",
    "Communication",
    "Leadership",
    "Adaptability",
  ];

  return (
    <section id="skills" className="py-24 px-6 md:px-12 gradient-soft relative overflow-hidden">
      {/* Floating elements */}
      <div className="absolute top-20 right-10 w-32 h-32 rounded-full bg-primary/10 blur-2xl animate-float" />
      <div className="absolute bottom-20 left-10 w-40 h-40 rounded-full bg-accent/10 blur-2xl animate-float-slow" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16 space-y-4 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 text-primary">
            <Code2 className="w-6 h-6" />
            <span className="text-sm font-semibold uppercase tracking-wider">Core Skills</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif">
            What I <span className="text-gradient">bring to the table</span>
          </h2>
        </div>

        {/* Technical Skills */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card
                key={index}
                className={`p-6 shadow-soft hover:shadow-hover transition-smooth border-border/50 hover:-translate-y-2 bg-gradient-to-br ${category.color} to-transparent animate-fade-in-up`}
                style={{ animationDelay: category.delay }}
              >
                <div className="mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 shadow-soft">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-3">{category.title}</h3>
                </div>
                <ul className="space-y-2">
                  {category.skills.map((skill, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>

        {/* Soft Skills */}
        <div className="text-center animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <h3 className="text-2xl font-semibold mb-6 font-serif">
            Soft <span className="text-gradient">Skills</span>
          </h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {softSkills.map((skill, index) => (
              <span
                key={index}
                className="px-6 py-3 rounded-full bg-card shadow-soft hover:shadow-hover transition-smooth border border-border/50 text-sm font-medium hover:scale-105 hover:-translate-y-1 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
