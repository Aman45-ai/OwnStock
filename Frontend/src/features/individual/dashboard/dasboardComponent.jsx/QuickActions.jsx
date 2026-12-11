
import {
  ArrowRight,
  FileText,
  Plus,
  Shield,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    {
      id: 1,
      title: "Add New Product",
      subTitle: "Register a new product",
      icon: Plus,
      iconBg: "bg-[#064C4C]",
      iconColor: "text-[#00D9A1]",
      path: "/individual/new-product",
    },
    {
      id: 2,
      title: "Add Document",
      subTitle: "Upload bills, receipts etc.",
      icon: FileText,
      iconBg: "bg-[#3B1468]",
      iconColor: "text-[#9B5CFF]",
      path: "/individual/upload-document",
    },
    {
      id: 3,
      title: "Explore Insurance",
      subTitle: "Protect your products",
      icon: Shield,
      iconBg: "bg-[#073A70]",
      iconColor: "text-[#0078FF]",
      path: "/individual/add-insurance",
    },
  ];

  return (
    <div className="bg-[#0B121D] border border-zinc-800 rounded-xl p-4">
      <div className="pb-3 border-b border-zinc-800">
        <h2 className="text-white text-lg font-semibold">
          Quick Actions
        </h2>
      </div>

      <div className="pt-3 space-y-2">
        {actions.map((value) => {
          const Icon = value.icon;

          return (
            <button
              key={value.id}
              type="button"
              onClick={() => navigate(value.path)}
              className="flex items-center gap-3 w-full bg-[#111B28] border border-zinc-800 rounded-lg p-2.5 hover:border-zinc-600 hover:bg-[#151F2D] transition-all cursor-pointer text-left group"
            >
              <div
                className={`${value.iconBg} ${value.iconColor} p-2.5 rounded-lg shrink-0`}
              >
                <Icon size={22} />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-white text-sm font-medium">
                  {value.title}
                </h3>

                <p className="text-zinc-500 text-xs mt-0.5">
                  {value.subTitle}
                </p>
              </div>

              <ArrowRight
                size={19}
                className="text-zinc-500 group-hover:text-[#13AEA8] group-hover:translate-x-1 transition-all shrink-0"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuickActions;
