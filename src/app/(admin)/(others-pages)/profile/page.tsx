import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ComponentCard from "@/components/common/ComponentCard";
import SettingsHub from "@/components/settings/SettingsHub";

export const metadata = {
  title: "Settings & Profile | TailAdmin - Next.js Dashboard Template",
  description: "Manage profile, security, billing and advanced settings",
};

export default function ProfilePage() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Settings & Profile" />
      <div className="space-y-6">
        <ComponentCard title="Settings & Account">
          <SettingsHub />
        </ComponentCard>
      </div>
    </div>
  );
}
