import { useProjects, useDeleteProject } from "@/hooks/use-projects";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Plus, ArrowRight, Trash2, MapPin, Ruler } from "lucide-react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function Dashboard() {
  const { data: projects, isLoading } = useProjects();
  const deleteProject = useDeleteProject();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-64 bg-muted rounded-sm border border-border" />
        ))}
      </div>
    );
  }

  if (!projects || projects.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
          <Plus className="w-10 h-10 text-muted-foreground" />
        </div>
        <h2 className="font-display text-3xl font-bold mb-3">Your portfolio is empty</h2>
        <p className="text-muted-foreground max-w-md mb-8">
          Start your first architectural study by defining a new project brief.
        </p>
        <Button asChild size="lg" className="rounded-none bg-foreground hover:bg-accent">
          <Link href="/projects/new">
            Create Project <Plus className="ml-2 w-4 h-4" />
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border pb-6">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Project Portfolio</h1>
          <p className="text-muted-foreground mt-1">Manage and access your architectural concepts.</p>
        </div>
        <Button asChild className="rounded-none bg-foreground hover:bg-accent">
          <Link href="/projects/new">
            <Plus className="mr-2 w-4 h-4" /> New Concept
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group bg-card border border-border hover:border-accent hover:shadow-lg transition-all duration-300 rounded-sm overflow-hidden flex flex-col"
          >
            <div className="p-6 flex-1">
              <div className="flex justify-between items-start mb-4">
                <span className="inline-block px-2 py-1 text-xs font-semibold uppercase tracking-wider bg-secondary text-secondary-foreground rounded-sm">
                  {project.buildingType}
                </span>
                <span className="text-xs text-muted-foreground font-mono">
                  {project.createdAt && format(new Date(project.createdAt), 'MMM d, yyyy')}
                </span>
              </div>
              
              <Link href={`/projects/${project.id}`} className="block">
                <h3 className="font-display text-xl font-bold mb-2 group-hover:text-accent transition-colors line-clamp-1">
                  {project.name}
                </h3>
              </Link>
              
              <div className="space-y-2 mt-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span className="line-clamp-1">{project.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Ruler className="w-4 h-4" />
                  <span>{project.totalArea}</span>
                </div>
              </div>

              {project.conceptNarrative && (
                <div className="mt-6 pt-4 border-t border-border/50">
                  <p className="text-xs text-muted-foreground line-clamp-2 italic">
                    "{project.conceptNarrative}"
                  </p>
                </div>
              )}
            </div>

            <div className="bg-muted/30 p-4 border-t border-border flex justify-between items-center">
              <Link 
                href={`/projects/${project.id}`} 
                className="text-sm font-medium flex items-center hover:text-accent transition-colors"
              >
                View Details <ArrowRight className="ml-1 w-4 h-4" />
              </Link>

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Archive Project?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete the project and all generated data.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction 
                      onClick={() => deleteProject.mutate(project.id)}
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    >
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
