import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Box, Layers, Zap } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-hidden architectural-grid">
      {/* Header */}
      <header className="fixed top-0 w-full border-b border-border/50 bg-background/80 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-foreground text-background flex items-center justify-center font-bold text-lg rounded-sm">
              A
            </div>
            <span className="font-display font-bold text-xl tracking-tight">ArchFlow</span>
          </div>
          <div className="flex items-center gap-4">
            <Button asChild variant="ghost" className="font-medium">
              <a href="/api/login">Log In</a>
            </Button>
            <Button asChild className="bg-accent hover:bg-accent/90 text-white rounded-none">
              <a href="/api/login">Get Started</a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.1] mb-2 text-primary">
              The AI Architect's <br/>
              <span className="text-accent">Digital Studio</span>
            </h1>
            <p className="text-xl font-medium text-muted-foreground mb-8">Done by: Arch. Suhaib Abuhazeem</p>
            <p className="text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed">
              Transform strict constraints into visionary concepts. 
              ArchFlow automates the preliminary design phase, generating narratives, 
              massing strategies, and visual prompts in seconds.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-foreground text-background hover:bg-primary/90 rounded-none h-14 px-8 text-lg">
                <a href="/api/login">Start Designing <ArrowRight className="ml-2 w-5 h-5"/></a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-none h-14 px-8 text-lg border-2">
                <a href="#features">Explore Features</a>
              </Button>
            </div>
          </motion.div>

          {/* Abstract Architectural Graphic */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="absolute inset-0 bg-accent/5 blur-3xl rounded-full -z-10" />
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                 {/* Unsplash: Minimalist concrete architecture */}
                 {/* https://images.unsplash.com/photo-1517581177697-0027ec45dfac?q=80&w=800&auto=format&fit=crop */}
                <img 
                  src="https://images.unsplash.com/photo-1517581177697-0027ec45dfac?q=80&w=800&auto=format&fit=crop" 
                  alt="Minimalist Architecture"
                  className="w-full h-64 object-cover grayscale hover:grayscale-0 transition-all duration-700 rounded-sm shadow-xl"
                />
                <div className="bg-card p-6 border border-border shadow-lg rounded-sm">
                  <div className="h-2 w-12 bg-accent mb-4" />
                  <h3 className="font-display font-bold text-lg mb-2">Massing Strategy</h3>
                  <p className="text-sm text-muted-foreground">Automated volume studies based on site constraints.</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-foreground p-6 text-background shadow-xl rounded-sm">
                  <Layers className="w-8 h-8 mb-4 text-accent" />
                  <h3 className="font-display font-bold text-lg mb-2">Spatial Layout</h3>
                  <p className="text-sm text-gray-400">Programmatic adjacency generation optimized for flow.</p>
                </div>
                 {/* Unsplash: Modern parametric facade */}
                 {/* https://images.unsplash.com/photo-1486718448742-163732cd1544?q=80&w=800&auto=format&fit=crop */}
                <img 
                  src="https://images.unsplash.com/photo-1486718448742-163732cd1544?q=80&w=800&auto=format&fit=crop" 
                  alt="Parametric Facade"
                  className="w-full h-64 object-cover grayscale hover:grayscale-0 transition-all duration-700 rounded-sm shadow-xl"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-secondary/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4">Design Intelligence</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our AI agents analyze your constraints to produce comprehensive architectural briefs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Box,
                title: "Concept Generation",
                description: "Input your site parameters and let our agents draft a cohesive narrative and design philosophy."
              },
              {
                icon: Layers,
                title: "Sustainability Analysis",
                description: "Receive automated environmental response strategies tailored to your specific location and climate."
              },
              {
                icon: Zap,
                title: "Visual Prompts",
                description: "Get detailed, style-specific Midjourney/DALL-E prompts to visualize your concept immediately."
              }
            ].map((feature, i) => (
              <div key={i} className="bg-background p-8 border border-border hover:border-accent transition-colors duration-300 group rounded-sm">
                <feature.icon className="w-10 h-10 mb-6 text-foreground group-hover:text-accent transition-colors" />
                <h3 className="font-display text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-foreground text-background flex items-center justify-center font-bold text-xs rounded-sm">
              A
            </div>
            <span className="font-display font-bold">ArchFlow</span>
          </div>
          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} ArchFlow AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
