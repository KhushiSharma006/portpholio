import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, FolderOpen } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Drum Kit Web Application",
      duration: "June 2024 – July 2024",
      description:
        "An interactive Drum Kit web application that allows users to play different drum sounds by clicking buttons or pressing specific keys on the keyboard. Features smooth animations and responsive design.",
      skills: ["HTML", "CSS", "JavaScript"],
      gradient: "from-primary-light/30 via-transparent to-transparent",
    },
    {
      title: "Expense Tracker",
      duration: "August 2024 – September 2024",
      description:
        "A simple and efficient Expense Tracker web application to help users manage and track their daily expenses. Implemented functionalities to add, delete, and view transactions dynamically with data persistence.",
      skills: ["HTML", "CSS", "JavaScript"],
      gradient: "from-secondary/30 via-transparent to-transparent",
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 md:px-12 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 space-y-4 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 text-primary">
            <FolderOpen className="w-6 h-6" />
            <span className="text-sm font-semibold uppercase tracking-wider">Projects</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif">
            Things I've <span className="text-gradient">built</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Each project represents a learning journey and a step towards mastering my craft
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`group p-8 shadow-soft hover:shadow-hover transition-smooth border-border/50 overflow-hidden relative bg-gradient-to-br ${project.gradient} animate-fade-in-up`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-smooth" />

              <div className="relative z-10">
                {/* Project header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-accent flex items-center justify-center shadow-soft">
                    <FolderOpen className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex gap-2">
                    <a
                      href="#"
                      className="w-10 h-10 rounded-lg bg-card/50 flex items-center justify-center hover:bg-card transition-smooth hover:scale-110 border border-border/50"
                    >
                      <Github className="w-4 h-4 text-primary" />
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 rounded-lg bg-card/50 flex items-center justify-center hover:bg-card transition-smooth hover:scale-110 border border-border/50"
                    >
                      <ExternalLink className="w-4 h-4 text-primary" />
                    </a>
                  </div>
                </div>

                {/* Project content */}
                <h3 className="text-2xl font-bold mb-2 font-serif group-hover:text-gradient transition-smooth">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">{project.duration}</p>
                <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

                {/* Skills used */}
                <div className="flex flex-wrap gap-2">
                  {project.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium border border-primary/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA for more projects */}
        <div className="text-center mt-12 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <p className="text-muted-foreground mb-4">More exciting projects coming soon!</p>
          <Button
            variant="outline"
            className="border-2 border-primary/30 hover:border-primary hover:bg-primary/5 transition-smooth hover:scale-105 rounded-full"
          >
            View All on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
