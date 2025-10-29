import { Card } from "@/components/ui/card";
import { Award, Trophy, Star } from "lucide-react";

const Achievements = () => {
  return (
    <section id="achievements" className="py-24 px-6 md:px-12 gradient-soft relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 left-20 w-24 h-24 rounded-full bg-accent/10 blur-2xl animate-float" />
      <div className="absolute bottom-10 right-20 w-32 h-32 rounded-full bg-secondary/10 blur-2xl animate-float-slow" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16 space-y-4 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 text-primary">
            <Trophy className="w-6 h-6" />
            <span className="text-sm font-semibold uppercase tracking-wider">Achievements</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif">
            Proud <span className="text-gradient">moments</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Achievement */}
          <Card className="md:col-span-2 p-8 shadow-soft hover:shadow-hover transition-smooth border-border/50 bg-gradient-to-br from-primary-light/20 to-transparent animate-fade-in-up group">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-soft flex-shrink-0 group-hover:scale-110 transition-smooth">
                <Award className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-3 font-serif">Government Scholarship</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Awarded a prestigious government scholarship for outstanding academic performance 
                  in B.Tech 1st and 3rd year. This recognition reflects dedication, consistent hard work, 
                  and excellence in academics.
                </p>
                <div className="flex items-center gap-2 text-sm text-primary font-medium">
                  <Star className="w-4 h-4 fill-current" />
                  <span>Academic Excellence Award</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Education Highlights */}
          <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <Card className="p-6 shadow-soft hover:shadow-hover transition-smooth border-border/50 bg-gradient-to-br from-secondary/20 to-transparent hover:-translate-y-2">
              <div className="text-3xl font-bold text-gradient mb-2">89.83%</div>
              <div className="text-sm text-muted-foreground mb-1">Class X (2021)</div>
              <div className="text-xs text-primary font-medium">UP Board</div>
            </Card>
            <Card className="p-6 shadow-soft hover:shadow-hover transition-smooth border-border/50 bg-gradient-to-br from-accent/20 to-transparent hover:-translate-y-2">
              <div className="text-3xl font-bold text-gradient mb-2">89.80%</div>
              <div className="text-sm text-muted-foreground mb-1">Class XII (2023)</div>
              <div className="text-xs text-primary font-medium">UP Board</div>
            </Card>
          </div>
        </div>

        {/* Additional info */}
        <div className="mt-12 text-center animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <p className="text-muted-foreground italic">
            "Excellence is not a destination; it is a continuous journey that never ends." 
          </p>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
