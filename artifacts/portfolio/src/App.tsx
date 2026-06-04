import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import CursorTrail from "@/components/CursorTrail";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {/* Force dark mode for this specific theme */}
        <main className="dark min-h-screen text-foreground selection:bg-primary/30 selection:text-primary-foreground" style={{ cursor: 'none' }}>
          <CursorTrail />
          <Home />
        </main>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
