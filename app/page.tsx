"use client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("adminUser");
    router.push("/login");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-6">
      <Card className="w-full max-w-md text-center shadow-xl bg-white rounded-3xl p-6">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-gray-900">Welcome to Business Admin</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 text-lg">Manage your business, update details, and view appointments.</p>
          <div className="mt-6 space-y-3">
            <Link href="/dashboard/add-business">
              <Button variant="default" className="w-full">Add Business</Button>
            </Link>
            <Link href="/dashboard/business-list">
              <Button variant="outline" className="w-full my-2">View Businesses</Button>
            </Link>
            <Button variant="outline" onClick={handleLogout} className="w-full">
              Logout
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
