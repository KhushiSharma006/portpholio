import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, Sparkles } from "lucide-react";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden gradient-soft">
      {/* Floating decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-primary/20 blur-xl animate-float" />
      <div className="absolute bottom-32 right-20 w-32 h-32 rounded-full bg-secondary/20 blur-xl animate-float-slow" />
      <div className="absolute top-1/2 right-10 w-24 h-24 rounded-full bg-accent/20 blur-xl animate-float" style={{ animationDelay: "2s" }} />
      
      <div className="container mx-auto px-6 md:px-12 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
          {/* Greeting with sparkle */}
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-card shadow-soft border border-border/50">
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            <span className="text-sm font-medium text-muted-foreground">Hello there! Welcome to my world ✨</span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-serif leading-tight">
            I'm <span className="text-gradient">Khushi Sharma</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A passionate Computer Science student crafting beautiful digital experiences
            and solving real-world problems with code
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center items-center pt-6">
            <Button 
              size="lg" 
              className="gradient-primary text-white shadow-hover hover:shadow-glow transition-smooth hover:scale-105 px-8 py-6 text-lg rounded-full"
              onClick={() => scrollToSection("projects")}
            >
              View My Work
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 border-primary/30 hover:border-primary hover:bg-primary/5 transition-smooth hover:scale-105 px-8 py-6 text-lg rounded-full"
              onClick={() => scrollToSection("contact")}
            >
              Let's Connect
            </Button>
          </div>

          {/* Social links */}
          <div className="flex gap-4 justify-center pt-8">
            <a 
              href="mailto:khushisharma.ks656@gmail.com"
              className="w-12 h-12 rounded-full bg-card shadow-soft flex items-center justify-center hover:shadow-hover transition-smooth hover:scale-110 hover:-translate-y-1 border border-border/50"
            >
              <Mail className="w-5 h-5 text-primary" />
            </a>
            <a 
              href="https://github.com/KhushiSharma006"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-card shadow-soft flex items-center justify-center hover:shadow-hover transition-smooth hover:scale-110 hover:-translate-y-1 border border-border/50"
            >
              <Github className="w-5 h-5 text-primary" />
            </a>
            <a 
              href="https://www.linkedin.com/in/khushi-sharma-1757252a8"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-card shadow-soft flex items-center justify-center hover:shadow-hover transition-smooth hover:scale-110 hover:-translate-y-1 border border-border/50"
            >
              <Linkedin className="w-5 h-5 text-primary" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 rounded-full bg-primary animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
