"use client";

import React, { useState } from "react";
import {
  User,
  Mail,
  Shield,
  Bell,
  Clock,
  CreditCard,
  HelpCircle,
  FileText,
  LogOut,
  Plus,
  Save,
  Download,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/components/ui/button/Button";
import Input from "@/components/form/input/InputField";
import Switch from "@/components/form/switch/Switch";

type TabKey =
  | "profile"
  | "changeEmail"
  | "security"
  | "notifications"
  | "timeZone"
  | "billing"
  | "faq"
  | "gdpr"
  | "signout";

const navItems: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  { key: "profile", label: "Profile", icon: <User className="w-4 h-4" /> },
  { key: "changeEmail", label: "Change Email", icon: <Mail className="w-4 h-4" /> },
  { key: "security", label: "Security", icon: <Shield className="w-4 h-4" /> },
  { key: "notifications", label: "Notifications", icon: <Bell className="w-4 h-4" /> },
  { key: "timeZone", label: "Time Zone", icon: <Clock className="w-4 h-4" /> },
  { key: "billing", label: "Billing & Payments", icon: <CreditCard className="w-4 h-4" /> },
  { key: "faq", label: "FAQ", icon: <HelpCircle className="w-4 h-4" /> },
  { key: "gdpr", label: "Privacy & GDPR", icon: <FileText className="w-4 h-4" /> },
  { key: "signout", label: "Sign Out", icon: <LogOut className="w-4 h-4" /> },
];

export default function SettingsHub() {
  const [activeTab, setActiveTab] = useState<TabKey>("profile");

  return (
    <div className="flex flex-col lg:flex-row gap-8 transition-colors">
      {/* Sidebar */}
      <aside className="w-full lg:w-72 flex-shrink-0 rounded-2xl border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] backdrop-blur-md p-5 shadow-sm hover:shadow-md transition-all duration-300">
        {/* Profile preview */}
        <div className="mb-4 rounded-xl p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-white/[0.03] dark:to-transparent shadow-inner">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-white/70 dark:bg-white/10 border border-gray-100 dark:border-white/10">
              <User className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                Anis Hamidi
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">
                anis_dev • Developer
              </div>
            </div>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex flex-col gap-2">
          {navItems.map((item) => {
            const active = activeTab === item.key;
            return (
              <button
                key={item.key}
                onClick={() => setActiveTab(item.key)}
                className={`group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium w-full text-left transition-all duration-200 ${
                  active
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/[0.06]"
                }`}
              >
                <span
                  className={`flex items-center justify-center w-7 h-7 rounded-md transition-colors ${
                    active ? "bg-white/20" : "bg-transparent"
                  }`}
                >
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-gray-100 dark:border-white/10">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-gray-600 dark:text-gray-400">
                Account Status
              </div>
              <div className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                Active
              </div>
            </div>
            <Button size="sm" variant="outline" className="px-3 py-1.5">
              <Save className="w-4 h-4 mr-1" /> Save
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 rounded-2xl border border-gray-200 dark:border-white/10 bg-white/95 dark:bg-white/[0.04] p-6 shadow-sm min-h-[520px] transition-all duration-300 hover:shadow-md">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            {activeTab === "profile" && <ProfileTab />}
            {activeTab === "changeEmail" && <ChangeEmailTab />}
            {activeTab === "security" && <SecurityTab />}
            {activeTab === "notifications" && <NotificationTab />}
            {activeTab === "timeZone" && <TimeZoneTab />}
            {activeTab === "billing" && <BillingTab />}
            {activeTab === "faq" && <FaqTab />}
            {activeTab === "gdpr" && <GdprTab />}
            {activeTab === "signout" && <SignOutTab />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

/* -------------------------
   Individual tab components
   ------------------------- */

function ProfileTab() {
  const handleSave = () => console.log("Save profile to DB");

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
        Profile
      </h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
        Update your name, handle, and bio.
      </p>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input placeholder="Full Name" defaultValue="Anis Hamidi" />
        <Input placeholder="Username" defaultValue="anis_dev" />
        <Input placeholder="Company" />
        <Input placeholder="Role / Title" />
      </div>

      <textarea
        rows={4}
        defaultValue="Developer and creator of TailAdmin-based dashboards."
        className="w-full mt-4 rounded-lg border border-gray-300 dark:border-white/10 bg-white dark:bg-white/[0.05] p-3 text-sm text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
        placeholder="Bio"
      />

      <div className="mt-5 flex items-center justify-end gap-3">
        <Button variant="outline" size="sm">
          Cancel
        </Button>
        <Button onClick={handleSave} className="flex items-center gap-2 px-4 py-2.5">
          <Save className="w-4 h-4" /> Save changes
        </Button>
      </div>
    </div>
  );
}

function ChangeEmailTab() {
  const handleUpdateEmail = () => console.log("Update email in DB");

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
        Change Email
      </h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
        Update your contact email.
      </p>

      <div className="mt-5 max-w-md space-y-4">
        <Input placeholder="Current Email" defaultValue="anis@example.com" />
        <Input placeholder="New Email" />
        <Input placeholder="Confirm New Email" />
        <div className="flex items-center gap-3 justify-end">
          <Button variant="outline" size="sm">
            Cancel
          </Button>
          <Button onClick={handleUpdateEmail} className="flex items-center gap-2">
            <Save className="w-4 h-4" /> Update Email
          </Button>
        </div>
      </div>
    </div>
  );
}

function SecurityTab() {
  const [twoFA, setTwoFA] = useState(false);
  const handlePasswordUpdate = () => console.log("Update password in DB");

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
        Security
      </h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
        Manage passwords and authentication.
      </p>

      <div className="mt-5 max-w-md space-y-4">
        <Input type="password" placeholder="Current Password" />
        <Input type="password" placeholder="New Password" />
        <Input type="password" placeholder="Confirm New Password" />
        <Button onClick={handlePasswordUpdate} className="flex items-center gap-2">
          <Shield className="w-4 h-4" /> Update Password
        </Button>

        <div className="pt-4 border-t border-gray-100 dark:border-white/10">
          <Switch
            label="Enable Two-Factor Authentication"
            defaultChecked={twoFA}
            onChange={setTwoFA}
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            Adds an extra layer of security to your account.
          </p>
        </div>
      </div>
    </div>
  );
}

function NotificationTab() {
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(false);
  const [productNotif, setProductNotif] = useState(true);

  const handleSave = () => console.log("Save notifications to DB");

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
        Notifications
      </h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
        Choose what notifications you’d like to receive.
      </p>

      <div className="mt-5 max-w-md space-y-4">
        <Switch label="Email Notifications" defaultChecked={emailNotif} onChange={setEmailNotif} />
        <Switch label="SMS Notifications" defaultChecked={smsNotif} onChange={setSmsNotif} />
        <Switch label="Product Updates" defaultChecked={productNotif} onChange={setProductNotif} />

        <div className="flex items-center justify-end gap-3 mt-3">
          <Button variant="outline" size="sm">
            Reset
          </Button>
          <Button onClick={handleSave} className="flex items-center gap-2">
            <Save className="w-4 h-4" /> Save
          </Button>
        </div>
      </div>
    </div>
  );
}

function TimeZoneTab() {
  const handleSave = () => console.log("Save timezone to DB");

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Time Zone</h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
        Set your preferred timezone.
      </p>

      <div className="mt-5">
        <select className="w-full max-w-md rounded-lg border border-gray-300 dark:border-white/10 bg-white dark:bg-white/[0.05] text-gray-800 dark:text-gray-200 p-2 focus:ring-2 focus:ring-blue-500 outline-none">
          <option>UTC+1 — Central European Time</option>
          <option>UTC+0 — Greenwich Mean Time</option>
          <option>UTC-5 — Eastern Time (US)</option>
          <option>UTC+8 — Singapore Standard Time</option>
        </select>

        <div className="mt-4 flex items-center justify-end gap-3">
          <Button variant="outline" size="sm">Cancel</Button>
          <Button onClick={handleSave} className="flex items-center gap-2"><Save className="w-4 h-4" /> Save</Button>
        </div>
      </div>
    </div>
  );
}

function BillingTab() {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
        Billing & Payments
      </h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
        Manage your payment methods and subscription.
      </p>

      <div className="mt-5 space-y-6 max-w-2xl">
        <div className="rounded-xl border border-gray-100 dark:border-white/10 p-4 bg-white dark:bg-white/[0.05]">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                Payment method
              </div>
              <div className="font-medium">No payment methods added</div>
            </div>
            <Button className="flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add method
            </Button>
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 dark:border-white/10 p-4 bg-white dark:bg-white/[0.05]">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                Subscription
              </div>
              <div className="font-medium">Free Tier</div>
            </div>
            <div className="flex items-center gap-2">
              <Button size="sm">Upgrade</Button>
              <Button size="sm" variant="outline">
                Autopay
              </Button>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 dark:border-white/10 p-4 bg-white dark:bg-white/[0.05]">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                Invoices
              </div>
              <div className="font-medium">No invoices yet</div>
            </div>
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Download className="w-4 h-4" /> Export
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FaqTab() {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
        FAQ
      </h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
        Common questions and support info.
      </p>

      <div className="mt-5 space-y-4 max-w-2xl text-sm text-gray-700 dark:text-gray-300">
        <div>
          <div className="font-medium">How can I change my plan?</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            Go to Billing & Payments → Upgrade.
          </div>
        </div>
        <div>
          <div className="font-medium">Need help?</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            Contact{" "}
            <a
              href="mailto:support@tailadmin.dev"
              className="text-blue-600 dark:text-blue-400 underline"
            >
              support@tailadmin.dev
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function GdprTab() {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
        Privacy & GDPR
      </h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
        Manage your data rights and privacy.
      </p>

      <div className="mt-5 space-y-4 max-w-2xl text-sm text-gray-700 dark:text-gray-300">
        <p>
          We only collect the data necessary to operate and improve the
          service. You can request access, correction, or deletion of your data
          anytime.
        </p>
        <Button variant="outline" size="sm" className="flex items-center gap-2">
          <Download className="w-4 h-4" /> Download My Data
        </Button>
      </div>
    </div>
  );
}

function SignOutTab() {
  const handleSignOut = () => console.log("Sign out logic here");

  return (
    <div className="text-center py-12">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
        Ready to sign out?
      </h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
        You can always sign back in with your credentials.
      </p>
      <Button
        onClick={handleSignOut}
        className="bg-red-600 hover:bg-red-700 text-white px-5 py-2"
      >
        <LogOut className="w-4 h-4 mr-2" /> Sign Out
      </Button>
    </div>
  );
}
