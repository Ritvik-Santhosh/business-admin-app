"use client";
import { useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc, doc, updateDoc, getDoc, setDoc } from "firebase/firestore";
import { useForm, useFieldArray } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import Link from "next/link";
import bcrypt from "bcryptjs"; 

type BusinessFormData = {
  name: string;
  category: string;
  address: string;
  phone: string;
  email: string;
  password: string;
  lat: string;
  lng: string;
  images: { url: string }[];
  services: { name: string; price: string }[];
  rules: { text: string }[];
  time_slots: { text: string }[];
};

export default function AddBusinessPage() {
  const { register, handleSubmit, reset, control } = useForm<BusinessFormData>();

const { fields: imageFields, append: appendImage, remove: removeImage } = useFieldArray({
  control,
  name: "images",
});

const { fields: serviceFields, append: appendService, remove: removeService } = useFieldArray({
  control,
  name: "services",
});
const { fields: ruleFields, append: appendRule, remove: removeRule } = useFieldArray({
  control,
  name: "rules",
});
const { fields: slotFields, append: appendSlot, remove: removeSlot } = useFieldArray({
  control,
  name: "time_slots",
});
const [loading, setLoading] = useState(false);
  const onSubmit = async (data: BusinessFormData) => {
    setLoading(true);
    try {

      const storeId = data.email.toLowerCase();
      const businessRef = doc(db, "stores", storeId);
      const businessSnap = await getDoc(businessRef);

      const hashedPassword = await bcrypt.hash(data.password, 10);

      const businessData = {
  name: data.name,
  category: data.category,
  address: data.address,
  phone: data.phone,
  email: data.email.toLowerCase(),
  password: hashedPassword, 
  
  images: data.images?.map((img) => img.url).filter(Boolean) || [],
  rules: data.rules?.map((r) => r.text).filter(Boolean) || [],
  services: data.services?.filter((s) => s.name && s.price) || [],
  time_slots: data.time_slots?.map((s) => s.text).filter(Boolean) || [],
  coordinates: {
    lat: parseFloat(data.lat),
    lng: parseFloat(data.lng),
  },
};

      if (businessSnap.exists()) {
  await updateDoc(businessRef, businessData); // leaves existing appointments alone
  toast.success("Business updated successfully!");
} else {
  await setDoc(businessRef, { ...businessData, appointments: [] }); // new business starts with none
  toast.success("Business added successfully!");
}

      reset();
    } catch (error) {
      console.error("Error adding business:", error);
      toast.error("Failed to add business.");
    }
    setLoading(false);
  };

  return (
    
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-6">
        
      <Card className="w-full max-w-lg shadow-2xl rounded-3xl bg-white p-8">
      <div className="flex justify-between mb-4">
            <Link href="/">
                <Button variant="outline">🏠 Home</Button>
            </Link>
          </div>
        <CardHeader>
          <CardTitle className="text-center text-3xl font-bold text-gray-900">Add / Update Business</CardTitle>        
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <Label className="text-lg font-medium">Business Name</Label>
              <Input {...register("name", { required: true })} placeholder="Enter business name" className="border border-gray-300 p-3 text-lg" />
            </div>
            
              
            <div>
              <Label className="text-lg font-medium">Category</Label>
              <Input {...register("category", { required: true })} placeholder="Enter category" className="border border-gray-300 p-3 text-lg" />
            </div>
            <div>
              <Label className="text-lg font-medium">Address</Label>
              <Input {...register("address", { required: true })} placeholder="Enter address" className="border border-gray-300 p-3 text-lg" />
            </div>
            <div>
              <Label className="text-lg font-medium">Latitude</Label>
              <Input {...register("lat", { required: true })} placeholder="e.g. 40.7128" className="border border-gray-300 p-3 text-lg" />
            </div>
            <div>
              <Label className="text-lg font-medium">Longitude</Label>
              <Input {...register("lng", { required: true })} placeholder="e.g. -74.0060" className="border border-gray-300 p-3 text-lg" />
              </div>
            <div>
              <Label className="text-lg font-medium">Phone</Label>
              <Input {...register("phone", { required: true })} placeholder="Enter phone number" className="border border-gray-300 p-3 text-lg" />
            </div>
            <div>
              <Label className="text-lg font-medium">Email</Label>
              <Input {...register("email", { required: true })} placeholder="Enter Email" className="border border-gray-300 p-3 text-lg" />
            </div>
            <div>
              <Label className="text-lg font-medium">Password</Label>
              <Input {...register("password", { required: true })} type="password" placeholder="Enter password" className="border border-gray-300 p-3 text-lg" />
            </div>
            {/* Images */}
<div>
  <Label className="text-lg font-medium">Images (URLs)</Label>
  {imageFields.map((field, index) => (
    <div key={field.id} className="flex gap-2 mt-2">
      <Input {...register(`images.${index}.url` as const)} placeholder="https://example.com/photo.jpg" className="border border-gray-300 p-3 text-lg" />
      <Button type="button" variant="outline" onClick={() => removeImage(index)}>Remove</Button>
    </div>
  ))}
  <Button type="button" variant="outline" className="mt-2" onClick={() => appendImage({ url: "" })}>
    + Add Image
  </Button>
</div>

{/* Services */}
<div>
  <Label className="text-lg font-medium">Services</Label>
  {serviceFields.map((field, index) => (
    <div key={field.id} className="flex gap-2 mt-2">
      <Input {...register(`services.${index}.name` as const)} placeholder="Service name" className="border border-gray-300 p-3 text-lg" />
      <Input {...register(`services.${index}.price` as const)} placeholder="Price" className="border border-gray-300 p-3 text-lg" />
      <Button type="button" variant="outline" onClick={() => removeService(index)}>Remove</Button>
    </div>
  ))}
  {/* Time Slots */}
  <div>
    <Label className="text-lg font-medium">Available Time Slots</Label>
    {slotFields.map((field, index) => (
  <div key={field.id} className="flex gap-2 mt-2">
      <Input {...register(`time_slots.${index}.text` as const)} placeholder="e.g. 9:00 AM" className="border border-gray-300 p-3 text-lg" />
      <Button type="button" variant="outline" onClick={() => removeSlot(index)}>Remove</Button>
  </div>
  ))}
  <Button type="button" variant="outline" className="mt-2" onClick={() => appendSlot({ text: "" })}>
    + Add Time Slot
  </Button>
</div>
  {/* Rules */}
<div>
  <Label className="text-lg font-medium">Shop Rules</Label>
  {ruleFields.map((field, index) => (
    <div key={field.id} className="flex gap-2 mt-2">
      <Input {...register(`rules.${index}.text` as const)} placeholder="e.g. No pets allowed" className="border border-gray-300 p-3 text-lg" />
      <Button type="button" variant="outline" onClick={() => removeRule(index)}>Remove</Button>
    </div>
  ))}
  <Button type="button" variant="outline" className="mt-2" onClick={() => appendRule({ text: "" })}>
    + Add Rule
  </Button>
</div>
  <Button type="button" variant="outline" className="mt-2" onClick={() => appendService({ name: "", price: "" })}>
    + Add Service
  </Button>
</div>
            <Button type="submit" variant="default" disabled={loading} className="w-full py-3 font-medium">
              {loading ? "Saving..." : "Save Business"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
