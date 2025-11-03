import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ComponentCard from "@/components/common/ComponentCard";
import PricingHub from "@/components/pricing/PricingHub";

export default function PricingPage() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Pricing & Plans" />
      <div className="space-y-6">
        <ComponentCard title="Our Plans">
          <PricingHub />
        </ComponentCard>
      </div>
    </div>
  );
}
