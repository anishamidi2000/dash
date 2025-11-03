import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ComponentCard from "@/components/common/ComponentCard";
import LiveCheckHub from "@/components/live-check/LiveCheckHub";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Live Check | TailAdmin Dashboard",
  description: "Verify emails in real time",
};

export default function LiveCheckPage() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Live Check" />
      <div className="space-y-6">
        <ComponentCard title="Verify Email in Real Time">
          <LiveCheckHub />
        </ComponentCard>
      </div>
    </div>
  );
}
