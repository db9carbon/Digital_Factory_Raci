import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[hsl(var(--navy))] text-white font-sans">
      <Header />
      <div className="flex items-center justify-center min-h-[80vh]">
        <Card className="w-full max-w-md bg-white/5 border-white/10 text-white">
          <CardContent className="pt-6">
            <div className="flex mb-4 gap-2">
              <AlertCircle className="h-8 w-8 text-amber-500" />
              <h1 className="text-2xl font-bold">404 Page Not Found</h1>
            </div>

            <p className="mt-4 text-sm text-white/60">
              The page you requested does not exist.
            </p>
            
            <Link href="/">
              <button className="mt-6 w-full py-2 bg-amber-500 text-black font-bold rounded hover:bg-amber-400 transition-colors">
                Return to Overview
              </button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
