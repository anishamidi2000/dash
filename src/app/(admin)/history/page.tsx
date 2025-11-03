import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ComponentCard from "@/components/common/ComponentCard";
import VerificationHistoryTable from "@/components/history/VerificationHistoryTable";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Verification History | TailAdmin - Next.js Dashboard Template",
  description: "List of previous email verification runs",
};

export default function VerificationHistoryPage() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Verification History" />
      <div className="space-y-6">
        <ComponentCard title="Past Verifications">
          <VerificationHistoryTable />
        </ComponentCard>
      </div>
    </div>
  );
}
