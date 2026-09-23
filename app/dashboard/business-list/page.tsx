"use client";
import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs, doc, updateDoc } from "firebase/firestore";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Link from "next/link";
import bcrypt from "bcryptjs";
import { toast } from "sonner";

// ✅ Define TypeScript type for a business
type Business = {
  id: string;
  name: string;
  category: string;
  address: string;
  phone: string;
  username: string;
  password?: string;
  images?: string[];
};

export default function BusinessList() {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [editingBusiness, setEditingBusiness] = useState<Record<string, Partial<Business>>>({});

  useEffect(() => {
    const fetchBusinesses = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "stores"));
        const businessList: Business[] = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...(doc.data() as Omit<Business, "id">), // ✅ Ensure type safety
        }));
        setBusinesses(businessList);
      } catch (error) {
        console.error("Error fetching businesses:", error);
        toast.error("Failed to fetch businesses.");
      }
      setLoading(false);
    };

    fetchBusinesses();
  }, []);

  // ✅ Track field changes safely
  const handleInputChange = (id: string, field: keyof Business, value: string) => {
    setEditingBusiness(prev => ({
      ...prev,
      [id]: {
        ...(prev[id] || {}),
        [field]: value,
      },
    }));
  };

  // ✅ Check if update button should be enabled
  const isUpdated = (id: string): boolean => {
    return editingBusiness[id] && Object.keys(editingBusiness[id]).length > 0;
  };

  // ✅ Handle Update
  const handleUpdate = async (id: string) => {
    if (!isUpdated(id)) return;

    try {
      const businessRef = doc(db, "stores", id);
      const updatedData: Partial<Business> = { ...editingBusiness[id] };

      // ✅ Hash password if it's changed
      if (updatedData.password) {
        updatedData.password = await bcrypt.hash(updatedData.password, 10);
      }
      // ✅ Convert comma-separated image URLs into an array
      if (updatedData.images && typeof updatedData.images === "string") {
      updatedData.images = (updatedData.images as unknown as string)
        .split(",")
        .map((url) => url.trim())
        .filter(Boolean);
}

      await updateDoc(businessRef, updatedData);

      // ✅ Reflect changes in state
      setBusinesses(prev =>
        prev.map(b => (b.id === id ? { ...b, ...updatedData } : b))
      );

      // ✅ Reset changes
      setEditingBusiness(prev => {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      });

      toast.success("Business updated successfully!");
    } catch (error) {
      console.error("Error updating business:", error);
      toast.error("Failed to update business.");
    }
  };

  return (
    <div className="max-w-screen-lg mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold text-center">Manage Businesses</h1>

      <div className="flex justify-between mb-4">
        <Link href="/">
          <Button variant="outline">🏠 Home</Button>
        </Link>
        <Link href="/dashboard/add-business">
          <Button>➕ Add Business</Button>
        </Link>
      </div>

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Business Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Address</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Username</TableHead>
              <TableHead>Password</TableHead>
              <TableHead>Image URL(s)</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {businesses.map(business => (
              <TableRow key={business.id}>
                <TableCell>
                  <Input
                    defaultValue={business.name}
                    onChange={e => handleInputChange(business.id, "name", e.target.value)}
                  />
                </TableCell>
                <TableCell>
                  <Input
                    defaultValue={business.category}
                    onChange={e => handleInputChange(business.id, "category", e.target.value)}
                  />
                </TableCell>
                <TableCell>
                  <Input
                    defaultValue={business.address}
                    onChange={e => handleInputChange(business.id, "address", e.target.value)}
                  />
                </TableCell>
                <TableCell>
                  <Input
                    defaultValue={business.phone}
                    onChange={e => handleInputChange(business.id, "phone", e.target.value)}
                  />
                </TableCell>
                <TableCell>
                  <Input
                    defaultValue={business.username}
                    onChange={e => handleInputChange(business.id, "username", e.target.value)}
                  />
                </TableCell>
                <TableCell>
                  <Input
                    placeholder="Enter new password"
                    type="password"
                    onChange={e => handleInputChange(business.id, "password", e.target.value)}
                  />
                </TableCell>
                <TableCell>
                  <Input
                      defaultValue={business.images?.join(", ") || ""}
                      placeholder="https://example.com/photo.jpg"
                      onChange={e => handleInputChange(business.id, "images", e.target.value)}
                   />
                </TableCell>
                <TableCell>
                  <Button
                    onClick={() => handleUpdate(business.id)}
                    disabled={!isUpdated(business.id)}
                    className={!isUpdated(business.id) ? "opacity-50 cursor-not-allowed" : ""}
                  >
                    Update
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
