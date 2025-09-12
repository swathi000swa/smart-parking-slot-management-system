
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Car, CreditCard, Lock, Mail, ShieldCheck, UserCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Role } from "@/lib/types";
import { ParkSmartIcon } from "../icons";

export default function LoginForm() {
  const router = useRouter();
  const [role, setRole] = useState<Role>("user");

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Mock login, directly redirecting to dashboard with role
    router.push(`/dashboard?role=${role}`);
  };

  return (
    <Card className="w-full max-w-md animate-fade-in-up shadow-2xl">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4">
          <ParkSmartIcon className="h-16 w-16" />
        </div>
        <CardTitle className="text-3xl font-bold">Welcome to ParkSmart</CardTitle>
        <CardDescription>
          Your smart parking solution. Please sign in.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs
          defaultValue="user"
          className="w-full"
          onValueChange={(value) => setRole(value as Role)}
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="user">
              <Car className="mr-2 h-4 w-4" /> User
            </TabsTrigger>
            <TabsTrigger value="admin">
              <UserCog className="mr-2 h-4 w-4" /> Admin
            </TabsTrigger>
          </TabsList>
          <TabsContent value="user">
            <form onSubmit={handleLogin} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="user-email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="user-email" type="email" placeholder="user@example.com" required className="pl-10" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="user-password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="user-password" type="password" required className="pl-10" />
                </div>
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                Sign In as User
              </Button>
            </form>
          </TabsContent>
          <TabsContent value="admin">
            <form onSubmit={handleLogin} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="admin-email">Admin Email</Label>
                 <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="admin-email" type="email" placeholder="admin@parksmart.io" required className="pl-10" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="admin-password">Admin Password</Label>
                 <div className="relative">
                  <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="admin-password" type="password" required className="pl-10" />
                </div>
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                Sign In as Admin
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
