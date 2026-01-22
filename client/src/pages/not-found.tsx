import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md mx-auto text-center border-none shadow-xl">
        <CardContent className="pt-12 pb-12">
          <div className="flex justify-center mb-6">
            <AlertCircle className="h-20 w-20 text-primary" />
          </div>
          <h1 className="text-6xl font-display font-bold text-primary mb-4">404</h1>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Page Not Found</h2>
          <p className="text-gray-500 mb-8">
            The page you're looking for doesn't exist or has been moved. 
            Maybe it was eaten?
          </p>

          <Link href="/">
            <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-12 uppercase tracking-wide">
              Return Home
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
