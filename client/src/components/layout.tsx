import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { 
  LogOut, 
  LayoutGrid, 
  Plus, 
  Menu,
  X
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // If we are on the landing page and not logged in, render without app shell
  if (location === "/" && !user) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-accent/20">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link href={user ? "/dashboard" : "/"} className="flex items-center gap-2 group">
                <div className="w-8 h-8 bg-foreground text-background flex items-center justify-center font-bold text-lg rounded-sm group-hover:bg-accent transition-colors">
                  A
                </div>
                <span className="font-display font-bold text-xl tracking-tight text-foreground">
                  ArchFlow
                </span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {user ? (
                <>
                  <Link href="/dashboard" className={cn(
                    "text-sm font-medium transition-colors hover:text-accent",
                    location === "/dashboard" ? "text-accent" : "text-muted-foreground"
                  )}>
                    Projects
                  </Link>
                  <Link href="/projects/new" className={cn(
                    "text-sm font-medium transition-colors hover:text-accent",
                    location === "/projects/new" ? "text-accent" : "text-muted-foreground"
                  )}>
                    New Concept
                  </Link>
                  <div className="h-4 w-px bg-border mx-2" />
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground">
                      {user.firstName || user.email}
                    </span>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => logout()}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </Button>
                  </div>
                </>
              ) : (
                <Button asChild variant="default" className="bg-foreground text-background hover:bg-accent">
                  <a href="/api/login">Sign In</a>
                </Button>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-foreground p-2"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-b border-border bg-background">
            <div className="px-4 pt-2 pb-6 space-y-4">
              {user ? (
                <>
                  <Link href="/dashboard" className="block text-base font-medium py-2 text-foreground" onClick={() => setIsMobileMenuOpen(false)}>
                    Dashboard
                  </Link>
                  <Link href="/projects/new" className="block text-base font-medium py-2 text-foreground" onClick={() => setIsMobileMenuOpen(false)}>
                    New Project
                  </Link>
                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        {user.email}
                      </span>
                      <Button variant="ghost" size="sm" onClick={() => logout()}>
                        Sign Out
                      </Button>
                    </div>
                  </div>
                </>
              ) : (
                <Button asChild className="w-full justify-center">
                  <a href="/api/login">Sign In</a>
                </Button>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-[calc(100vh-4rem)]">
        {children}
      </main>
    </div>
  );
}
