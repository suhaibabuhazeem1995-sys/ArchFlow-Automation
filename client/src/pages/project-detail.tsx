import { useProject, useGenerateConcept } from "@/hooks/use-projects";
import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Building2, 
  MapPin, 
  Ruler, 
  ChevronLeft, 
  Sparkles, 
  Loader2, 
  Leaf, 
  Lightbulb, 
  Maximize, 
  Copy,
  Image as ImageIcon
} from "lucide-react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export default function ProjectDetail() {
  const [match, params] = useRoute("/projects/:id");
  const id = parseInt(params?.id || "0");
  
  const { data: project, isLoading, error } = useProject(id);
  const generate = useGenerateConcept();
  const { toast } = useToast();

  if (isLoading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Loader2 className="w-8 h-8 animate-spin text-accent" />
    </div>
  );

  if (error || !project) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <h2 className="text-2xl font-bold">Project not found</h2>
      <Button asChild><Link href="/dashboard">Return to Dashboard</Link></Button>
    </div>
  );

  const hasAIContent = !!project.conceptNarrative;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ description: "Copied to clipboard" });
  };

  return (
    <div className="space-y-8 pb-20">
      {/* Navigation & Header */}
      <div className="space-y-6">
        <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground flex items-center transition-colors">
          <ChevronLeft className="w-4 h-4 mr-1" /> Back to Portfolio
        </Link>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-border pb-8">
          <div>
            <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-accent/10 text-accent mb-3">
              {project.buildingType}
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              {project.name}
            </h1>
          </div>
          
          <div className="flex gap-4 text-sm text-muted-foreground bg-secondary/30 p-4 rounded-sm">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>{project.location}</span>
            </div>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center gap-2">
              <Ruler className="w-4 h-4" />
              <span>{project.totalArea}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Constraints & Input Data Summary */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6 bg-secondary/10 border-dashed border-border">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">Constraints</h3>
          <p className="text-foreground/80 leading-relaxed">{project.constraints || "No specific constraints defined."}</p>
        </Card>
        <Card className="p-6 bg-secondary/10 border-dashed border-border">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">Inspiration</h3>
          <p className="text-foreground/80 leading-relaxed">{project.inspiration || "No specific inspiration defined."}</p>
        </Card>
      </div>

      {/* Action Section */}
      {!hasAIContent && (
        <div className="flex flex-col items-center justify-center py-16 border border-border bg-card rounded-sm shadow-sm">
          <Sparkles className="w-12 h-12 text-accent mb-4" />
          <h2 className="font-display text-2xl font-bold mb-2">Ready to Generate</h2>
          <p className="text-muted-foreground max-w-md text-center mb-8">
            Our AI agents are ready to analyze your brief and generate a comprehensive architectural concept.
          </p>
          <Button 
            size="lg" 
            onClick={() => generate.mutate(id)}
            disabled={generate.isPending}
            className="bg-accent hover:bg-accent/90 text-white min-w-[200px] h-14 text-lg rounded-none shadow-xl shadow-accent/20"
          >
            {generate.isPending ? (
              <>
                <Loader2 className="mr-2 w-5 h-5 animate-spin" /> processing...
              </>
            ) : (
              "Generate Concept"
            )}
          </Button>
        </div>
      )}

      {/* Generated Content */}
      <AnimatePresence>
        {hasAIContent && (
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="h-px flex-1 bg-border" />
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-widest">AI Generated Response</span>
              <div className="h-px flex-1 bg-border" />
            </div>

            {/* Main Narrative & Philosophy */}
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="p-8 border-l-4 border-l-accent rounded-r-sm shadow-sm h-full">
                <div className="flex items-center gap-3 mb-6">
                  <Lightbulb className="w-6 h-6 text-accent" />
                  <h2 className="font-display text-2xl font-bold">Concept Narrative</h2>
                </div>
                <div className="prose prose-slate max-w-none text-foreground/90 leading-relaxed whitespace-pre-line">
                  {project.conceptNarrative}
                </div>
              </Card>

              <div className="space-y-8">
                <Card className="p-6 h-full">
                  <h3 className="font-display text-xl font-bold mb-4">Design Philosophy</h3>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {project.designPhilosophy}
                  </p>
                </Card>
              </div>
            </div>

            {/* Technical Details Grid */}
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4 text-foreground">
                  <Maximize className="w-5 h-5" />
                  <h3 className="font-display text-xl font-bold">Spatial Layout & Massing</h3>
                </div>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-semibold mb-2 text-accent">Layout Strategy</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
                      {project.spatialLayout}
                    </p>
                  </div>
                  <div className="w-full h-px bg-border" />
                  <div>
                    <h4 className="text-sm font-semibold mb-2 text-accent">Massing Approach</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
                      {project.massingStrategy}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-green-50/50 to-transparent dark:from-green-950/20">
                <div className="flex items-center gap-3 mb-4 text-green-700 dark:text-green-400">
                  <Leaf className="w-5 h-5" />
                  <h3 className="font-display text-xl font-bold">Sustainability Response</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                  {project.sustainabilityResponse}
                </p>
              </Card>
            </div>

            {/* Visual Prompts */}
            {project.imagePrompts && (
              <div className="bg-foreground text-background p-8 rounded-sm">
                <div className="flex items-center gap-3 mb-6">
                  <ImageIcon className="w-6 h-6 text-accent" />
                  <h2 className="font-display text-2xl font-bold">Visualization Prompts</h2>
                </div>
                <p className="text-background/70 mb-8 max-w-2xl">
                  Use these specialized prompts with Midjourney, DALL-E, or Stable Diffusion to visualize your architectural concept.
                </p>
                
                <div className="grid gap-4">
                  {project.imagePrompts.map((prompt, i) => (
                    <div key={i} className="bg-background/10 p-4 rounded-sm border border-white/10 flex gap-4 items-start group">
                      <div className="flex-1 font-mono text-sm text-background/90 leading-relaxed">
                        {prompt}
                      </div>
                      <Button 
                        size="icon" 
                        variant="ghost" 
                        onClick={() => copyToClipboard(prompt)}
                        className="text-background/50 hover:text-background hover:bg-white/10"
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
