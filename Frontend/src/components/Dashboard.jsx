import React from "react";
import { Users, Clock, UserX, Activity } from "lucide-react";
import DashboardHeader from "./DashboardHeader";
import StatCard from "./StateCard";
import ServiceTimeChart from "./ServiceCard";
import InfoCard from "./InfoCard";


function AdminDashboard() {
  return (
    <main className="min-h-screen bg-slate-50/50 p-4 md:p-8 lg:p-12">
      <div className="mx-auto max-w-7xl space-y-8">
        <DashboardHeader />

        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Tokens Served"
            value="289"
            subtitle="Today"
            icon={Users}
            trend="+ 12.5%"
            trendType="up"
            iconColor="bg-blue-50 text-blue-600"
          />

          <StatCard
            title="Average Wait Time"
            value="12.4 min"
            subtitle="ETA Accuracy: 94%"
            icon={Clock}
            trend="8.2%"
            trendType="up"
            iconColor="bg-sky-50 text-sky-600"
          />

          <StatCard
            title="No-Show Rate"
            value="4.2%"
            subtitle="12 of 289 tokens"
            icon={UserX}
            trend="+ 1.1%"
            trendType="down"
            iconColor="bg-indigo-50 text-indigo-600"
          />

          <StatCard
            title="Active Counters"
            value="6/8"
            subtitle="2 on break"
            icon={Activity}
            iconColor="bg-blue-50 text-blue-600"
          />
        </div>

        {/* Main Chart */}
        <ServiceTimeChart />

        {/* Info Grid */}
        <div className="grid gap-4 md:grid-cols-3">
          <InfoCard
            title="Peak Hours"
            items={[
              { label: "Morning (9-12)", value: "78 tokens" },
              { label: "Afternoon (12-3)", value: "132 tokens" },
              { label: "Evening (3-6)", value: "79 tokens" },
            ]}
          />

          <InfoCard
            title="Service Types"
            items={[
              { label: "General Inquiry", value: "145" },
              { label: "Documentation", value: "87" },
              { label: "Premium Service", value: "57" },
            ]}
          />

          <InfoCard
            title="Counter Status"
            items={[
              { label: "Active", value: "6", dotColor: "bg-emerald-500" },
              { label: "On Break", value: "2", dotColor: "bg-amber-400" },
              { label: "Offline", value: "0", dotColor: "bg-slate-300" },
            ]}
          />
        </div>
      </div>
    </main>
  );
}

export default AdminDashboard;
