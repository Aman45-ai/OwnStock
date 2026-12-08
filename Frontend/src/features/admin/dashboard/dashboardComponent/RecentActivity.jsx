
import React from "react";
import {
  UserPlus,
  PackagePlus,
  ShoppingBag,
  ShieldCheck,
} from "lucide-react";

const RecentActivity = () => {
  const activities = [
    {
      title: "New shopkeeper registered",
      description: "Rahul Sharma created an account",
      time: "10 minutes ago",
      icon: UserPlus,
      color: "#8B9CF7",
    },
    {
      title: "New product added",
      description: "A shopkeeper added a new inventory item",
      time: "35 minutes ago",
      icon: PackagePlus,
      color: "#C4B5FD",
    },
    {
      title: "New sale recorded",
      description: "A new transaction was recorded",
      time: "1 hour ago",
      icon: ShoppingBag,
      color: "#A5B4FC",
    },
    {
      title: "Admin security check",
      description: "Platform security check completed",
      time: "3 hours ago",
      icon: ShieldCheck,
      color: "#8B9CF7",
    },
  ];

  return (
    <section className="mt-8 bg-[#1B1E27] border border-[#292D3A] rounded-2xl p-5">
      <h2 className="text-lg font-semibold text-white mb-5">
        Recent Activity
      </h2>

      <div className="space-y-5">
        {activities.map((activity, index) => {
          const Icon = activity.icon;

          return (
            <div key={index} className="flex items-start gap-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${activity.color}20` }}
              >
                <Icon size={19} style={{ color: activity.color }} />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white">
                  {activity.title}
                </p>
                <p className="text-xs text-[#8B91A3] mt-1">
                  {activity.description}
                </p>
              </div>

              <span className="text-xs text-[#747B90] whitespace-nowrap">
                {activity.time}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default RecentActivity;
