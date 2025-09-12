"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { ParkSmartIcon } from "../icons";

export default function Header() {
  const router = useRouter();

  return (
    <header className="flex items-center justify-between p-4 border-b border-white/10 bg-black/20 backdrop-blur-sm">
      <div className="flex items-center gap-4">
        <ParkSmartIcon className="h-10 w-10 text-primary-foreground" />
        <h1 className="text-2xl font-bold text-primary-foreground">ParkSmart</h1>
      </div>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => router.push("/login")}
        className="text-primary-foreground hover:bg-white/10 hover:text-white"
      >
        <LogOut className="mr-2 h-4 w-4" />
        Logout
      </Button>
    </header>
  );
}
