import { Button } from "@/components/ui/button";
import { Home, Terminal } from "lucide-react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background text-foreground">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
        className="text-center px-4"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-cyan-500/10 border border-cyan-500/20 mb-6">
          <Terminal className="w-8 h-8 text-cyan-400" />
        </div>

        <h1 className="text-6xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          404
        </h1>

        <h2 className="text-xl font-semibold mb-4">Page Not Found</h2>

        <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <Button
          onClick={() => setLocation("/")}
          className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-6"
        >
          <Home className="w-4 h-4 mr-2" />
          Back Home
        </Button>
      </motion.div>
    </div>
  );
}
