import { Heart } from "lucide-react";
import { professionalName } from "@/lib/data";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
        <div className="flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-4 text-sm">
            <p>&copy; {currentYear} {professionalName}. All Rights Reserved.</p>
            <p className="flex items-center gap-1">
                Built with <Heart className="w-4 h-4 text-primary fill-current" /> using Next.js & Tailwind CSS.
            </p>
        </div>
      </div>
    </footer>
  );
}
