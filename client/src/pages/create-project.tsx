import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertProjectSchema, type InsertProject } from "@shared/schema";
import { useCreateProject } from "@/hooks/use-projects";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription
} from "@/components/ui/form";
import { Loader2, ChevronLeft } from "lucide-react";
import { Link } from "wouter";
import { Card } from "@/components/ui/card";

export default function CreateProject() {
  const [, setLocation] = useLocation();
  const createProject = useCreateProject();

  const form = useForm<InsertProject>({
    resolver: zodResolver(insertProjectSchema),
    defaultValues: {
      name: "",
      buildingType: "",
      location: "",
      totalArea: "",
      constraints: "",
      inspiration: "",
    },
  });

  async function onSubmit(data: InsertProject) {
    try {
      const project = await createProject.mutateAsync(data);
      setLocation(`/projects/${project.id}`);
    } catch (error) {
      // handled by mutation hook
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-20">
      <div className="space-y-2">
        <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground flex items-center mb-4 transition-colors">
          <ChevronLeft className="w-4 h-4 mr-1" /> Back to Portfolio
        </Link>
        <h1 className="font-display text-4xl font-bold tracking-tight">New Project Brief</h1>
        <p className="text-muted-foreground text-lg">
          Define the parameters for your architectural concept. The more specific the inputs, 
          the more refined the AI generation will be.
        </p>
      </div>

      <Card className="p-8 shadow-lg border-border/60 rounded-sm">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Nordic Retreat House" {...field} className="h-12 text-lg bg-background" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="buildingType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Building Type</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Residential, Museum" {...field} className="bg-background" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="totalArea"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Total Area</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. 250 sqm" {...field} className="bg-background" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Site Location & Context</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Cliffside, Oslo Fjord, South Facing" {...field} className="bg-background" />
                  </FormControl>
                  <FormDescription>Include climate, orientation, and topography details.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="constraints"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Constraints & Requirements</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="e.g. Max height 8m, strict noise regulations, accessible roof..." 
                      className="min-h-[100px] bg-background resize-none" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="inspiration"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Design Inspiration & Philosophy</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="e.g. Minimalism, raw concrete, connection to nature, Peter Zumthor..." 
                      className="min-h-[100px] bg-background resize-none" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="pt-4 flex items-center justify-end gap-4">
              <Button asChild variant="outline" className="rounded-none h-12 px-6">
                <Link href="/dashboard">Cancel</Link>
              </Button>
              <Button 
                type="submit" 
                disabled={createProject.isPending}
                className="bg-foreground text-background hover:bg-accent rounded-none h-12 px-8 text-base font-medium min-w-[160px]"
              >
                {createProject.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Initializing...
                  </>
                ) : (
                  "Create Brief"
                )}
              </Button>
            </div>
          </form>
        </Form>
      </Card>
    </div>
  );
}
