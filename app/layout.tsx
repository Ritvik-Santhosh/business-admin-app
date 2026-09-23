"use client";
import "@/app/globals.css"; // ✅ Ensure Tailwind is applied
import { Toaster } from "sonner";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const adminUser = localStorage.getItem("adminUser");
    const isLoginPage = pathname === "/login";

    if (!adminUser && !isLoginPage) {
      setIsAuthenticated(false);
      router.replace("/login"); // Prevents back button issues
    } else {
      setIsAuthenticated(true);
    }
  }, [router, pathname]);

  return (
    <html lang="en">
      <body className="bg-gray-50">
        <Toaster position="top-right" richColors closeButton />
        
        {/* Always return HTML and BODY, only hide content while checking auth */}
        {isAuthenticated === null ? (
          <div className="flex items-center justify-center min-h-screen text-gray-500 text-xl">
            🔄 Checking authentication...
          </div>
        ) : isAuthenticated === false && pathname !== "/login" ? null : (
          children
        )}
      </body>
    </html>
  );
}
