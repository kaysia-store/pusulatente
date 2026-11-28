import { ServiceForm } from "@/components/admin/service-form";

export default function YeniHizmetPage() {
  return (
    <div>
      <h1 className="mb-8 font-serif text-4xl">Yeni hizmet</h1>
      <ServiceForm images={[]} />
    </div>
  );
}
