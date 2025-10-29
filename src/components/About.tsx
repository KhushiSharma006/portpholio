import { Card } from "@/components/ui/card";
import { Heart, Sparkles, BookOpen } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 space-y-4 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 text-primary">
            <Heart className="w-6 h-6" />
            <span className="text-sm font-semibold uppercase tracking-wider">About Me</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif">
            Nice to <span className="text-gradient">meet you!</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Text Content */}
          <div className="space-y-6 animate-slide-in-right">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Hi! I'm Khushi, a 3rd year Computer Science Engineering student at 
              <span className="font-semibold text-foreground"> Babu Banarasi Das University, Lucknow</span>. 
              I'm passionate about building scalable and efficient software systems and aspire to contribute 
              to innovative projects in a collaborative work environment.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              I love creating beautiful, functional web experiences that solve real-world problems. 
              From interactive web applications to creative coding projects, I'm always eager to learn, 
              collaborate, and build something meaningful.
            </p>

            <div className="pt-4 space-y-3">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">Always Learning</h4>
                  <p className="text-sm text-muted-foreground">
                    Currently exploring advanced DSA and expanding my full-stack development skills
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">Multilingual</h4>
                  <p className="text-sm text-muted-foreground">
                    Fluent in English, Hindi, and learning Japanese 🇯🇵
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <Card className="p-6 shadow-soft hover:shadow-hover transition-smooth border-border/50 hover:-translate-y-2 bg-gradient-to-br from-primary-light/20 to-transparent">
              <div className="text-4xl font-bold text-gradient mb-2">89.8%</div>
              <div className="text-sm text-muted-foreground">Class XII Score</div>
            </Card>
            <Card className="p-6 shadow-soft hover:shadow-hover transition-smooth border-border/50 hover:-translate-y-2 bg-gradient-to-br from-secondary/20 to-transparent">
              <div className="text-4xl font-bold text-gradient mb-2">2027</div>
              <div className="text-sm text-muted-foreground">Expected Graduation</div>
            </Card>
            <Card className="p-6 shadow-soft hover:shadow-hover transition-smooth border-border/50 hover:-translate-y-2 bg-gradient-to-br from-accent/20 to-transparent">
              <div className="text-4xl font-bold text-gradient mb-2">10+</div>
              <div className="text-sm text-muted-foreground">Skills Mastered</div>
            </Card>
            <Card className="p-6 shadow-soft hover:shadow-hover transition-smooth border-border/50 hover:-translate-y-2 bg-gradient-to-br from-primary/20 to-transparent">
              <div className="text-4xl font-bold text-gradient mb-2">2+</div>
              <div className="text-sm text-muted-foreground">Projects Built</div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
