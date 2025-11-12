import { Dumbbell, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 w-full bg-card/80 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <Dumbbell className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight font-headline text-foreground">
            FitGenius
          </h1>
        </div>
        <div className="flex items-center gap-4">
           <span className="hidden sm:inline text-sm font-medium text-muted-foreground">Alex Doe</span>
           <Avatar>
            <AvatarImage src="https://picsum.photos/seed/user/100/100" alt="User avatar" />
            <AvatarFallback>
              <User />
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
