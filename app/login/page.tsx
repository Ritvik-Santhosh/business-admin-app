"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import bcrypt from "bcryptjs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // If user is already logged in, redirect to dashboard
    if (localStorage.getItem("adminUser")) {
      router.push("/");
    }
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const adminRef = doc(db, "users", "admin"); // Fetch admin document
      const adminSnap = await getDoc(adminRef);

      if (!adminSnap.exists()) {
        toast.error("Admin account not found.");
        setLoading(false);
        return;
      }

      const adminData = adminSnap.data();
      const isValidPassword = await bcrypt.compare(credentials.password, adminData.password);

      if (credentials.username === adminData.username && isValidPassword) {
        localStorage.setItem("adminUser", JSON.stringify(adminData)); // Save login session
        toast.success("Login successful!");
        router.push("/"); // Redirect to dashboard
      } else {
        toast.error("Invalid username or password.");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Failed to log in.");
    }

    setLoading(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-6">
      <Card className="w-full max-w-md shadow-xl rounded-3xl bg-white p-8">
        <CardHeader>
          <CardTitle className="text-center text-3xl font-bold text-gray-900">Admin Login</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <Label className="text-lg font-medium">Username</Label>
              <Input
                type="text"
                required
                placeholder="Enter username"
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                className="rounded-lg border border-gray-300 p-3 text-lg"
              />
            </div>
            <div>
              <Label className="text-lg font-medium">Password</Label>
              <Input
                type="password"
                required
                placeholder="Enter password"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                className="rounded-lg border border-gray-300 p-3 text-lg"
              />
            </div>
            <Button
              type="submit"
              variant="default"
              disabled={loading}
              className="w-full"
            >
              {loading ? "Logging in..." : "Login"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
