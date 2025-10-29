import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone, Send, Heart } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 space-y-4 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 text-primary">
            <Heart className="w-6 h-6" />
            <span className="text-sm font-semibold uppercase tracking-wider">Get in Touch</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif">
            Let's create something <span className="text-gradient">amazing</span> together
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I'm always open to new opportunities, collaborations, and conversations. 
            Feel free to reach out!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Contact Info Cards */}
          <div className="space-y-4 animate-slide-in-right">
            <Card className="p-6 shadow-soft hover:shadow-hover transition-smooth border-border/50 bg-gradient-to-br from-primary-light/20 to-transparent group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-soft flex-shrink-0 group-hover:scale-110 transition-smooth">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Email</h3>
                  <a 
                    href="mailto:khushisharma.ks656@gmail.com"
                    className="text-muted-foreground hover:text-primary transition-smooth"
                  >
                    khushisharma.ks656@gmail.com
                  </a>
                </div>
              </div>
            </Card>

            <Card className="p-6 shadow-soft hover:shadow-hover transition-smooth border-border/50 bg-gradient-to-br from-secondary/20 to-transparent group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-accent flex items-center justify-center shadow-soft flex-shrink-0 group-hover:scale-110 transition-smooth">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Phone</h3>
                  <a 
                    href="tel:+918795053575"
                    className="text-muted-foreground hover:text-primary transition-smooth"
                  >
                    +91 8795053575
                  </a>
                </div>
              </div>
            </Card>

            <Card className="p-6 shadow-soft hover:shadow-hover transition-smooth border-border/50 bg-gradient-to-br from-accent/20 to-transparent group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shadow-soft flex-shrink-0 group-hover:scale-110 transition-smooth">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Location</h3>
                  <p className="text-muted-foreground">
                    Lucknow, Uttar Pradesh, India
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* CTA Card */}
          <Card className="p-8 shadow-soft border-border/50 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 flex flex-col justify-center items-center text-center space-y-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <div className="w-20 h-20 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-hover">
              <Send className="w-10 h-10 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-3 font-serif">Ready to collaborate?</h3>
              <p className="text-muted-foreground mb-6">
                Whether it's a project, opportunity, or just a friendly chat about tech, 
                I'd love to hear from you!
              </p>
            </div>
            <Button 
              size="lg"
              className="gradient-primary text-white shadow-hover hover:shadow-glow transition-smooth hover:scale-105 w-full rounded-full"
              onClick={() => window.location.href = 'mailto:khushisharma.ks656@gmail.com'}
            >
              <Mail className="w-4 h-4 mr-2" />
              Send me an email
            </Button>
          </Card>
        </div>

        {/* Footer note */}
        <div className="text-center mt-16 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <p className="text-muted-foreground">
            Built with <span className="text-primary">❤</span> by Khushi Sharma
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
