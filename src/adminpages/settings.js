import { useState } from "react";

const TABS = [
  { key: "general", label: "General" },
  { key: "payment", label: "Payment" },
  { key: "shipping", label: "Shipping" },
  { key: "tax", label: "Tax" },
  { key: "notifications", label: "Notifications" },
  { key: "team", label: "Team & Roles" },
  { key: "security", label: "Security" },
];

const ROLE_OPTIONS = ["Admin", "Manager", "Support"];

const initialTeam = [
  { id: 1, name: "Ali Raza", email: "ali@futuraresearch.com", role: "Admin" },
  { id: 2, name: "Nora Fields", email: "nora@futuraresearch.com", role: "Manager" },
  { id: 3, name: "Theo Park", email: "theo@futuraresearch.com", role: "Support" },
];

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`w-11 h-6 rounded-full flex items-center px-0.5 transition-colors ${
        checked ? "bg-teal-500 justify-end" : "bg-gray-300 justify-start"
      }`}
    >
      <span className="w-5 h-5 rounded-full bg-white shadow" />
    </button>
  );
}

function SettingsCard({ title, description, children }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
      <h2 className="text-gray-800 font-semibold text-base mb-1">{title}</h2>
      {description && <p className="text-gray-400 text-xs mb-6">{description}</p>}
      {!description && <div className="mb-4" />}
      {children}
    </div>
  );
}

export default function Settings() {
  const [activeTab, setActiveTab] = useState("general");
  const [saved, setSaved] = useState(false);

  const [general, setGeneral] = useState({
    storeName: "Futura Bio Labs",
    storeEmail: "support@futuraresearch.com",
    storePhone: "512-555-0100",
    currency: "USD",
    timezone: "America/Chicago",
  });

  const [payment, setPayment] = useState({
    stripePublishable: "pk_live_51...",
    stripeSecret: "sk_live_51...",
    showSecret: false,
    methods: { card: true, crypto: true, paypal: false },
  });

  const [shipping, setShipping] = useState({
    flatRate: "8.50",
    freeThreshold: "150",
    zones: ["United States", "Canada"],
  });
  const [newZone, setNewZone] = useState("");

  const [tax, setTax] = useState({
    rate: "8.25",
    inclusive: false,
    taxId: "74-1234567",
  });

  const [notifications, setNotifications] = useState({
    orderConfirmation: true,
    lowStockAlert: true,
    newCustomerSignup: false,
    weeklySummary: true,
  });

  const [team, setTeam] = useState(initialTeam);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("Support");

  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    twoFactor: false,
    sessionTimeout: "30",
  });

  const flashSaved = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleGeneralSubmit = (e) => {
    e.preventDefault();
    flashSaved();
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    flashSaved();
  };

  const toggleMethod = (method) => {
    setPayment((prev) => ({
      ...prev,
      methods: { ...prev.methods, [method]: !prev.methods[method] },
    }));
  };

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    flashSaved();
  };

  const addZone = () => {
    if (!newZone.trim()) return;
    setShipping((prev) => ({ ...prev, zones: [...prev.zones, newZone.trim()] }));
    setNewZone("");
  };

  const removeZone = (zone) => {
    setShipping((prev) => ({
      ...prev,
      zones: prev.zones.filter((z) => z !== zone),
    }));
  };

  const handleTaxSubmit = (e) => {
    e.preventDefault();
    flashSaved();
  };

  const toggleNotification = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
    flashSaved();
  };

  const updateRole = (memberId, role) => {
    setTeam((prev) =>
      prev.map((m) => (m.id === memberId ? { ...m, role } : m))
    );
  };

  const removeMember = (memberId) => {
    setTeam((prev) => prev.filter((m) => m.id !== memberId));
  };

  const inviteMember = (e) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    setTeam((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: inviteEmail.split("@")[0],
        email: inviteEmail.trim(),
        role: inviteRole,
      },
    ]);
    setInviteEmail("");
    setInviteRole("Support");
  };

  const handleSecuritySubmit = (e) => {
    e.preventDefault();
    setSecurity((prev) => ({
      ...prev,
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    }));
    flashSaved();
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-800 font-semibold text-2xl">Settings</h1>
          <p className="text-gray-500 text-sm mt-1">
            Configure your store, payments, and team
          </p>
        </div>

        {saved && (
          <span className="flex items-center gap-2 bg-teal-50 text-teal-600 text-sm font-medium px-4 py-2 rounded-md">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Saved
          </span>
        )}
      </div>

      <div className="grid lg:grid-cols-[220px_1fr] gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-2 flex lg:flex-col overflow-x-auto lg:overflow-visible">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-shrink-0 text-left px-4 py-3 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === tab.key
                  ? "bg-teal-50 text-teal-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-teal-600"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div>
          {activeTab === "general" && (
            <form onSubmit={handleGeneralSubmit}>
              <SettingsCard title="Store Information" description="Basic details about your store">
                <div className="flex flex-col gap-5">
                  <div>
                    <label className="block text-gray-600 text-sm font-medium mb-2">
                      Store Name
                    </label>
                    <input
                      type="text"
                      value={general.storeName}
                      onChange={(e) => setGeneral({ ...general, storeName: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-300 rounded-md px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-teal-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-600 text-sm font-medium mb-2">
                        Support Email
                      </label>
                      <input
                        type="email"
                        value={general.storeEmail}
                        onChange={(e) => setGeneral({ ...general, storeEmail: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-300 rounded-md px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-teal-500"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-600 text-sm font-medium mb-2">
                        Support Phone
                      </label>
                      <input
                        type="text"
                        value={general.storePhone}
                        onChange={(e) => setGeneral({ ...general, storePhone: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-300 rounded-md px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-teal-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-600 text-sm font-medium mb-2">
                        Currency
                      </label>
                      <select
                        value={general.currency}
                        onChange={(e) => setGeneral({ ...general, currency: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-300 rounded-md px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-teal-500"
                      >
                        <option value="USD">USD ($)</option>
                        <option value="EUR">EUR (€)</option>
                        <option value="GBP">GBP (£)</option>
                        <option value="CAD">CAD ($)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-600 text-sm font-medium mb-2">
                        Timezone
                      </label>
                      <select
                        value={general.timezone}
                        onChange={(e) => setGeneral({ ...general, timezone: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-300 rounded-md px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-teal-500"
                      >
                        <option value="America/Chicago">Central Time</option>
                        <option value="America/New_York">Eastern Time</option>
                        <option value="America/Denver">Mountain Time</option>
                        <option value="America/Los_Angeles">Pacific Time</option>
                      </select>
                    </div>
                  </div>
                </div>
              </SettingsCard>

              <button
                type="submit"
                className="bg-teal-500 hover:bg-teal-600 text-white font-semibold text-sm rounded-md px-6 py-2.5 transition-colors"
              >
                Save Changes
              </button>
            </form>
          )}

          {activeTab === "payment" && (
            <form onSubmit={handlePaymentSubmit}>
              <SettingsCard title="Stripe Configuration" description="API keys used to process card payments">
                <div className="flex flex-col gap-5">
                  <div>
                    <label className="block text-gray-600 text-sm font-medium mb-2">
                      Publishable Key
                    </label>
                    <input
                      type="text"
                      value={payment.stripePublishable}
                      onChange={(e) => setPayment({ ...payment, stripePublishable: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-300 rounded-md px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-600 text-sm font-medium mb-2">
                      Secret Key
                    </label>
                    <div className="relative">
                      <input
                        type={payment.showSecret ? "text" : "password"}
                        value={payment.stripeSecret}
                        onChange={(e) => setPayment({ ...payment, stripeSecret: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-300 rounded-md px-4 py-2.5 pr-16 text-sm text-gray-800 focus:outline-none focus:border-teal-500"
                      />
                      <button
                        type="button"
                        onClick={() => setPayment({ ...payment, showSecret: !payment.showSecret })}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-teal-600 hover:text-teal-700"
                      >
                        {payment.showSecret ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>
                </div>
              </SettingsCard>

              <SettingsCard title="Accepted Payment Methods" description="Toggle which methods customers can use at checkout">
                <div className="flex flex-col gap-4">
                  {[
                    { key: "card", label: "Credit / Debit Card" },
                    { key: "crypto", label: "Cryptocurrency" },
                    { key: "paypal", label: "PayPal" },
                  ].map((method) => (
                    <div key={method.key} className="flex items-center justify-between">
                      <span className="text-gray-700 text-sm">{method.label}</span>
                      <Toggle
                        checked={payment.methods[method.key]}
                        onChange={() => toggleMethod(method.key)}
                      />
                    </div>
                  ))}
                </div>
              </SettingsCard>

              <button
                type="submit"
                className="bg-teal-500 hover:bg-teal-600 text-white font-semibold text-sm rounded-md px-6 py-2.5 transition-colors"
              >
                Save Changes
              </button>
            </form>
          )}

          {activeTab === "shipping" && (
            <form onSubmit={handleShippingSubmit}>
              <SettingsCard title="Shipping Rates" description="Set flat rate and free shipping threshold">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-600 text-sm font-medium mb-2">
                      Flat Rate ($)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={shipping.flatRate}
                      onChange={(e) => setShipping({ ...shipping, flatRate: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-300 rounded-md px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-600 text-sm font-medium mb-2">
                      Free Shipping Threshold ($)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={shipping.freeThreshold}
                      onChange={(e) => setShipping({ ...shipping, freeThreshold: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-300 rounded-md px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-teal-500"
                    />
                  </div>
                </div>
              </SettingsCard>

              <SettingsCard title="Shipping Zones" description="Regions you currently ship to">
                <div className="flex flex-wrap gap-2 mb-4">
                  {shipping.zones.map((zone) => (
                    <span
                      key={zone}
                      className="flex items-center gap-2 text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full"
                    >
                      {zone}
                      <button
                        type="button"
                        onClick={() => removeZone(zone)}
                        className="text-gray-400 hover:text-red-500"
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                        </svg>
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={newZone}
                    onChange={(e) => setNewZone(e.target.value)}
                    placeholder="Add a shipping zone..."
                    className="flex-1 bg-gray-50 border border-gray-300 rounded-md px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-teal-500"
                  />
                  <button
                    type="button"
                    onClick={addZone}
                    className="bg-teal-500 hover:bg-teal-600 text-white font-medium text-sm rounded-md px-5 py-2.5 transition-colors"
                  >
                    Add
                  </button>
                </div>
              </SettingsCard>

              <button
                type="submit"
                className="bg-teal-500 hover:bg-teal-600 text-white font-semibold text-sm rounded-md px-6 py-2.5 transition-colors"
              >
                Save Changes
              </button>
            </form>
          )}

          {activeTab === "tax" && (
            <form onSubmit={handleTaxSubmit}>
              <SettingsCard title="Tax Configuration" description="Applied at checkout based on your rules">
                <div className="flex flex-col gap-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-600 text-sm font-medium mb-2">
                        Tax Rate (%)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={tax.rate}
                        onChange={(e) => setTax({ ...tax, rate: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-300 rounded-md px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-teal-500"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-600 text-sm font-medium mb-2">
                        Tax ID
                      </label>
                      <input
                        type="text"
                        value={tax.taxId}
                        onChange={(e) => setTax({ ...tax, taxId: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-300 rounded-md px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-teal-500"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-700 text-sm">Prices Include Tax</p>
                      <p className="text-gray-400 text-xs mt-0.5">
                        Display product prices as tax-inclusive
                      </p>
                    </div>
                    <Toggle
                      checked={tax.inclusive}
                      onChange={(val) => setTax({ ...tax, inclusive: val })}
                    />
                  </div>
                </div>
              </SettingsCard>

              <button
                type="submit"
                className="bg-teal-500 hover:bg-teal-600 text-white font-semibold text-sm rounded-md px-6 py-2.5 transition-colors"
              >
                Save Changes
              </button>
            </form>
          )}

          {activeTab === "notifications" && (
            <SettingsCard title="Notification Preferences" description="Choose which emails are sent automatically">
              <div className="flex flex-col gap-4">
                {[
                  { key: "orderConfirmation", label: "Order Confirmation", desc: "Send customers a receipt when they check out" },
                  { key: "lowStockAlert", label: "Low Stock Alert", desc: "Notify admins when inventory falls below threshold" },
                  { key: "newCustomerSignup", label: "New Customer Signup", desc: "Notify admins when a new account is created" },
                  { key: "weeklySummary", label: "Weekly Summary", desc: "Send a weekly performance digest" },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between border-b border-gray-100 last:border-0 pb-4 last:pb-0">
                    <div>
                      <p className="text-gray-700 text-sm font-medium">{item.label}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{item.desc}</p>
                    </div>
                    <Toggle
                      checked={notifications[item.key]}
                      onChange={() => toggleNotification(item.key)}
                    />
                  </div>
                ))}
              </div>
            </SettingsCard>
          )}

          {activeTab === "team" && (
            <>
              <SettingsCard title="Team Members" description="Manage staff access and permissions">
                <div className="border border-gray-200 rounded-lg divide-y divide-gray-100">
                  {team.map((member) => (
                    <div key={member.id} className="flex items-center justify-between px-4 py-3">
                      <div>
                        <p className="text-gray-800 text-sm font-medium">{member.name}</p>
                        <p className="text-gray-400 text-xs">{member.email}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <select
                          value={member.role}
                          onChange={(e) => updateRole(member.id, e.target.value)}
                          className="bg-gray-50 border border-gray-300 rounded-md px-3 py-1.5 text-xs text-gray-700 focus:outline-none focus:border-teal-500"
                        >
                          {ROLE_OPTIONS.map((role) => (
                            <option key={role} value={role}>
                              {role}
                            </option>
                          ))}
                        </select>
                        <button
                          onClick={() => removeMember(member.id)}
                          className="text-red-500 hover:text-red-600 font-medium text-xs"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                  {team.length === 0 && (
                    <p className="px-4 py-6 text-center text-gray-400 text-sm">
                      No team members yet.
                    </p>
                  )}
                </div>
              </SettingsCard>

              <SettingsCard title="Invite Team Member" description="Send an invite to grant admin access">
                <form onSubmit={inviteMember} className="flex flex-col md:flex-row gap-3">
                  <input
                    type="email"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="colleague@email.com"
                    required
                    className="flex-1 bg-gray-50 border border-gray-300 rounded-md px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-teal-500"
                  />
                  <select
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value)}
                    className="bg-gray-50 border border-gray-300 rounded-md px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-teal-500"
                  >
                    {ROLE_OPTIONS.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="bg-teal-500 hover:bg-teal-600 text-white font-medium text-sm rounded-md px-5 py-2.5 transition-colors whitespace-nowrap"
                  >
                    Send Invite
                  </button>
                </form>
              </SettingsCard>
            </>
          )}

          {activeTab === "security" && (
            <form onSubmit={handleSecuritySubmit}>
              <SettingsCard title="Change Password" description="Use a strong, unique password">
                <div className="flex flex-col gap-5">
                  <div>
                    <label className="block text-gray-600 text-sm font-medium mb-2">
                      Current Password
                    </label>
                    <input
                      type="password"
                      value={security.currentPassword}
                      onChange={(e) => setSecurity({ ...security, currentPassword: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-300 rounded-md px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-teal-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-600 text-sm font-medium mb-2">
                        New Password
                      </label>
                      <input
                        type="password"
                        value={security.newPassword}
                        onChange={(e) => setSecurity({ ...security, newPassword: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-300 rounded-md px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-teal-500"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-600 text-sm font-medium mb-2">
                        Confirm Password
                      </label>
                      <input
                        type="password"
                        value={security.confirmPassword}
                        onChange={(e) => setSecurity({ ...security, confirmPassword: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-300 rounded-md px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-teal-500"
                      />
                    </div>
                  </div>
                </div>
              </SettingsCard>

              <SettingsCard title="Two-Factor Authentication" description="Add an extra layer of security to your account">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-700 text-sm">Enable 2FA</p>
                    <p className="text-gray-400 text-xs mt-0.5">
                      Require a verification code at login
                    </p>
                  </div>
                  <Toggle
                    checked={security.twoFactor}
                    onChange={(val) => setSecurity({ ...security, twoFactor: val })}
                  />
                </div>
              </SettingsCard>

              <SettingsCard title="Session Timeout" description="Automatically log out after a period of inactivity">
                <select
                  value={security.sessionTimeout}
                  onChange={(e) => setSecurity({ ...security, sessionTimeout: e.target.value })}
                  className="w-full md:w-64 bg-gray-50 border border-gray-300 rounded-md px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-teal-500"
                >
                  <option value="15">15 minutes</option>
                  <option value="30">30 minutes</option>
                  <option value="60">1 hour</option>
                  <option value="240">4 hours</option>
                </select>
              </SettingsCard>

              <button
                type="submit"
                className="bg-teal-500 hover:bg-teal-600 text-white font-semibold text-sm rounded-md px-6 py-2.5 transition-colors"
              >
                Save Changes
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}