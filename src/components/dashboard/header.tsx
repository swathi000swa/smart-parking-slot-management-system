
"use client";

import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Home, LogOut, Star } from "lucide-react";
import { ParkSmartIcon } from "../icons";
import Link from "next/link";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();

  const isReviewsPage = pathname === '/reviews';

  return (
    <header className="flex items-center justify-between p-4 border-b border-white/10 bg-black/20 backdrop-blur-sm">
      <div className="flex items-center gap-4">
        <Link href="/dashboard" className="flex items-center gap-4" target="_blank" rel="noopener noreferrer">
          <ParkSmartIcon className="h-10 w-10 text-primary-foreground" />
          <h1 className="text-2xl font-bold text-primary-foreground">ParkSmart</h1>
        </Link>
      </div>
      <div className="flex items-center gap-2">
        {isReviewsPage ? (
          <Link href="/dashboard" target="_blank" rel="noopener noreferrer">
            <Button variant="ghost" className="text-primary-foreground hover:bg-white/10 hover:text-white">
              <Home className="mr-2 h-4 w-4" />
              Home
            </Button>
          </Link>
        ) : (
          <Link href="/reviews" target="_blank" rel="noopener noreferrer">
            <Button variant="ghost" className="text-primary-foreground hover:bg-white/10 hover:text-white">
              <Star className="mr-2 h-4 w-4" />
              Reviews
            </Button>
          </Link>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push("/login")}
          className="text-primary-foreground hover:bg-white/10 hover:text-white"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>
    </header>
  );
}
