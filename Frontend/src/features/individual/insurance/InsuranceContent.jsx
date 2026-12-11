
import {
  ArrowRight,
  Calendar,
  Ellipsis,
  Eye,
  File,
  FileText,
  Search,
  Shield,
  ShieldCheck,
} from "lucide-react";

import product from "../../../assets/product.png";
import { useContext, useEffect, useState } from "react";
import { PolicyStatus } from "../../../utils/PolicyStatus";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../../context/AppContext";
import individualServices from "../../../services/individual.services";

const InsuranceContent = () => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const navigate = useNavigate();

  const { insurance, setInsurance } = useContext(AppContext);

  const insuranceList = Array.isArray(insurance) ? insurance : [];

  useEffect(() => {
    const getInsurance = async () => {
      try {
        const response = await individualServices.getInsuranceApi();

        setInsurance(
          Array.isArray(response.data.insurances)
            ? response.data.insurances
            : []
        );
      } catch (error) {
        console.log("Insurance Fetch Error:", error);
      }
    };

    getInsurance();
  }, [setInsurance]);

  const activeInsurance = insuranceList.filter(
    (values) => PolicyStatus(values).status === "Active"
  );

  const expiringInsurance = insuranceList.filter(
    (values) => PolicyStatus(values).status === "Expiring Soon"
  );

  const expiredInsurance = insuranceList.filter(
    (values) => PolicyStatus(values).status === "Expired"
  );

  const insuranceToShow = insuranceList.filter((values) => {
    const searchInsuranceFilter =
      values.insuranceProvider?.toLowerCase().includes(search) ||
      values.productId?.productName?.toLowerCase().includes(search);

    const statusInsuranceFilter =
      status === "all" ||
      PolicyStatus(values).status.toLowerCase() === status;

    return searchInsuranceFilter && statusInsuranceFilter;
  });

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const empty = (
    <div className="w-full max-w-full mx-auto col-span-full mt-5">
      <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#0B121D] px-6 py-16 text-center">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-72 bg-[#13AEA8]/10 blur-3xl rounded-full"></div>

        <div className="relative flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-[#123337] border border-[#1B5555] flex items-center justify-center mb-5 shadow-[0_0_35px_rgba(19,174,168,0.12)]">
            <File size={30} className="text-[#13AEA8]" />
          </div>

          <h1 className="text-3xl font-semibold text-white">
            No Insurance Policies Yet
          </h1>

          <p className="text-zinc-500 text-sm max-w-md mt-2 leading-6">
            Add your insurance policies and keep all your coverage details,
            expiry dates, and renewals organized in one place.
          </p>

          <button
            className="mt-7 inline-flex items-center gap-2 text-white bg-[#13AEA8] hover:bg-[#0fa39e] font-semibold px-5 py-2.5 rounded-lg cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(19,174,168,0.25)]"
            onClick={() => navigate("/individual/add-insurance")}
          >
            <File size={18} />
            Add Insurance
          </button>

          <p className="text-xs text-zinc-600 mt-4">
            PDF, JPG or PNG · Securely stored
          </p>
        </div>
      </div>
    </div>
  );

  const misMatchFilter = (
    <div className="w-full max-w-full mx-auto col-span-full mt-5 mb-5">
      <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#0B121D] px-6 py-16 text-center">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-72 bg-[#13AEA8]/10 blur-3xl rounded-full"></div>

        <div className="relative flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-[#123337] border border-[#1B5555] flex items-center justify-center mb-5">
            <File size={30} className="text-[#13AEA8]" />
          </div>

          <h1 className="text-3xl font-semibold text-white">
            No Insurance Policy Found
          </h1>

          <p className="text-zinc-500 text-sm mt-2">
            Try changing your search or status filter.
          </p>
        </div>
      </div>
    </div>
  );

  const cards = [
    {
      id: 1,
      title: "Total Policies",
      number: insuranceList.length,
      subTitle: "All insurance policies",
      icon: Shield,
      text: "text-[#00D9A1]",
      background: "bg-[#064C4C]",
    },
    {
      id: 2,
      title: "Active Policies",
      number: activeInsurance.length,
      subTitle: "Currently Active",
      icon: ShieldCheck,
      text: "text-[#0078FF]",
      background: "bg-[#073A70]",
    },
    {
      id: 3,
      title: "Expiring Soon",
      number: expiringInsurance.length,
      subTitle: "In next 30 days",
      icon: Calendar,
      text: "text-[#E07D00]",
      background: "bg-[#57370B]",
    },
    {
      id: 4,
      title: "Expired",
      number: expiredInsurance.length,
      subTitle: "Policies expired",
      icon: FileText,
      text: "text-[#F87171]",
      background: "bg-[#570b0b]",
    },
  ];

  const renderCompactPolicy = (value, type) => {
    const { daysLeft } = PolicyStatus(value);

    const isExpired = type === "expired";

    return (
      <div
        key={value._id}
        className="flex items-center gap-2 border border-zinc-800 bg-[#0E1722] rounded-lg p-2.5 min-w-0"
      >
        <div className="w-11 h-11 shrink-0 rounded-lg bg-[#1A222C] p-1">
          <img
            src={product}
            alt="Product"
            className="w-full h-full object-contain rounded-md"
          />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-white text-sm font-medium truncate">
            {value.productId?.productName ||
              value.insuranceProvider}
          </h3>

          <p className="text-zinc-400 text-xs truncate mt-1">
            {value.insuranceProvider}
          </p>

          <p className="text-zinc-500 text-xs mt-1">
            {formatDate(value.expiryDate)}
          </p>
        </div>

        <div className="text-right shrink-0">
          {isExpired ? (
            <>
              <span className="inline-block bg-[#570b0b] text-red-400 px-2 py-1 rounded-full text-xs">
                Expired
              </span>

              <p className="text-red-400 text-xs mt-2 whitespace-nowrap">
                {Math.abs(daysLeft)} days ago
              </p>
            </>
          ) : (
            <p className="text-[#E07D00] text-xs whitespace-nowrap">
              {daysLeft} days left
            </p>
          )}
        </div>

        <ArrowRight size={16} className="text-zinc-500 shrink-0" />
      </div>
    );
  };

  return (
    <div className="px-3 py-3">
      {insuranceList.length === 0 ? (
        empty
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {cards.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.id}
                  className="flex items-center min-h-28 border border-zinc-800 rounded-lg gap-2.5 py-3 px-4 bg-[#0B121D]"
                >
                  <Icon
                    className={`${value.background} ${value.text} p-1.5 h-10 w-10 rounded-lg shrink-0`}
                  />

                  <div className="flex flex-col justify-center gap-0.5 min-w-0">
                    <h3 className="text-zinc-400">{value.title}</h3>

                    <h1 className="text-3xl text-white font-bold">
                      {value.number}
                    </h1>

                    <h4 className="text-zinc-500 text-sm">
                      {value.subTitle}
                    </h4>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-5">

            {/* Active Coverage */}
            <div className="bg-[#0B121D] border border-zinc-800 rounded-xl overflow-hidden">
              <div className="p-4 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={20} className="text-[#13AEA8]" />

                  <h2 className="text-white font-semibold text-lg">
                    Active Coverage
                  </h2>
                </div>

                <p className="text-zinc-500 text-sm mt-1">
                  Your active insurance policies
                </p>
              </div>

              <div className="p-3 space-y-2">
                {activeInsurance.length === 0 ? (
                  <p className="text-zinc-500 text-sm text-center py-8">
                    No active insurance policies.
                  </p>
                ) : (
                  activeInsurance.map((value) => {
                    const { daysLeft } = PolicyStatus(value);

                    return (
                      <div
                        key={value._id}
                        className="border border-zinc-800 bg-[#0E1722] rounded-lg p-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 shrink-0 rounded-lg bg-[#1A222C] p-1.5">
                            <img
                              src={product}
                              alt="Product"
                              className="w-full h-full object-contain rounded-md"
                            />
                          </div>

                          <div className="flex-1 min-w-0">
                            <p className="text-[#13AEA8] text-sm truncate">
                              {value.productId?.productName ||
                                value.insuranceProvider}
                            </p>

                            <p className="text-zinc-500 text-xs mt-1">
                              Policy No. {value.policyNumber}
                            </p>
                          </div>

                          <div className="text-right shrink-0">
                            <span className="inline-block bg-[#063B2E] text-[#00D9A1] px-2.5 py-1 rounded-full text-xs whitespace-nowrap">
                              Active
                            </span>

                            <p className="text-[#00D9A1] text-xs mt-2 whitespace-nowrap">
                              {daysLeft} days left
                            </p>
                          </div>
                        </div>

                        <div className="flex justify-between items-center mt-3 pt-3 border-t border-zinc-800">
                          <div>
                            <p className="text-zinc-500 text-xs">
                              Coverage Amount
                            </p>
                            <p className="text-white text-sm mt-1">
                              ₹ {value.coverageAmount}
                            </p>
                          </div>

                          <div className="text-right">
                            <p className="text-zinc-500 text-xs">
                              Expires on
                            </p>
                            <p className="text-white text-sm mt-1">
                              {formatDate(value.expiryDate)}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Upcoming Renewals */}
            <div className="bg-[#0B121D] border border-zinc-800 rounded-xl overflow-hidden">
              <div className="px-4 py-4 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <Calendar size={20} className="text-[#13AEA8]" />

                  <h2 className="text-white font-semibold text-lg">
                    Upcoming Renewals
                  </h2>
                </div>

                <p className="text-zinc-500 text-sm mt-1">
                  Policies expiring soon
                </p>
              </div>

              <div className="p-3 space-y-2">
                {expiringInsurance.length === 0 ? (
                  <p className="text-zinc-500 text-sm text-center py-8">
                    No upcoming renewals.
                  </p>
                ) : (
                  expiringInsurance.map((value) =>
                    renderCompactPolicy(value, "expiring")
                  )
                )}
              </div>
            </div>

            {/* Expired Policies */}
            <div className="bg-[#0B121D] border border-zinc-800 rounded-xl overflow-hidden">
              <div className="px-4 py-4 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <Shield size={20} className="text-red-400" />

                  <h2 className="text-white font-semibold text-lg">
                    Expired Policies
                  </h2>
                </div>

                <p className="text-zinc-500 text-sm mt-1">
                  Your expired insurance policies
                </p>
              </div>

              <div className="p-3 space-y-2">
                {expiredInsurance.length === 0 ? (
                  <p className="text-zinc-500 text-sm text-center py-8">
                    No expired insurance policies.
                  </p>
                ) : (
                  expiredInsurance.map((value) =>
                    renderCompactPolicy(value, "expired")
                  )
                )}
              </div>
            </div>

          </div>

          {/* All Insurance Policies */}
          <div className="mt-5 bg-[#0B121D] border border-zinc-800 rounded-xl overflow-hidden">
            <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 p-3 border-b border-zinc-800">
              <h2 className="text-white text-lg font-semibold whitespace-nowrap">
                All Insurance Policies
              </h2>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 flex-1 justify-end">
                <div className="flex items-center gap-2 border border-zinc-800 bg-[#0D1521] px-3 py-2 rounded-lg w-full sm:w-72">
                  <Search size={18} className="text-zinc-500 shrink-0" />

                  <input
                    type="text"
                    placeholder="Search by product or provider..."
                    value={search}
                    onChange={(e) =>
                      setSearch(e.target.value.toLowerCase())
                    }
                    className="bg-transparent outline-none text-white placeholder:text-zinc-600 text-sm w-full"
                  />
                </div>

                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="border border-zinc-800 bg-[#0D1521] text-zinc-300 px-3 py-2 rounded-lg text-sm cursor-pointer outline-none w-full sm:w-36"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="expiring soon">Expiring Soon</option>
                  <option value="expired">Expired</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <div className="min-w-225">
                <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr_0.9fr_0.9fr_0.9fr_0.7fr] gap-2 px-3 py-3 bg-[#0C131D] border-b border-zinc-800 text-zinc-500 text-xs font-medium">
                  <p>PRODUCT</p>
                  <p>PROVIDER</p>
                  <p>POLICY NUMBER</p>
                  <p>COVERAGE AMOUNT</p>
                  <p>START DATE</p>
                  <p>EXPIRY DATE</p>
                  <p>STATUS</p>
                  <p className="text-center">ACTIONS</p>
                </div>

                {insuranceToShow.length === 0 ? (
                  misMatchFilter
                ) : (
                  insuranceToShow.map((value) => {
                    const { status } = PolicyStatus(value);

                    return (
                      <div
                        key={value._id}
                        className="grid grid-cols-[1.4fr_1fr_1fr_1fr_0.9fr_0.9fr_0.9fr_0.7fr] gap-2 items-center px-3 py-3 border-b border-zinc-800 hover:bg-[#0E1722] transition-colors"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="w-9 h-9 shrink-0 rounded-lg bg-[#1A222C] p-1 flex justify-center items-center">
                            <img
                              src={product}
                              alt="Product"
                              className="w-full h-full object-contain rounded-md"
                            />
                          </div>

                          <p className="text-white text-sm truncate">
                            {value.productId?.productName || "—"}
                          </p>
                        </div>

                        <p className="text-zinc-300 text-sm truncate">
                          {value.insuranceProvider || "—"}
                        </p>

                        <p className="text-zinc-400 text-sm truncate">
                          {value.policyNumber || "—"}
                        </p>

                        <p className="text-zinc-300 text-sm whitespace-nowrap">
                          ₹ {value.coverageAmount ?? "—"}
                        </p>

                        <p className="text-zinc-400 text-sm whitespace-nowrap">
                          {formatDate(value.startDate)}
                        </p>

                        <p className="text-zinc-300 text-sm whitespace-nowrap">
                          {formatDate(value.expiryDate)}
                        </p>

                        <div>
                          <span
                            className={`inline-block whitespace-nowrap px-2 py-1 rounded-full text-xs ${
                              status === "Active"
                                ? "bg-[#063B2E] text-[#00D9A1]"
                                : status === "Expiring Soon"
                                  ? "bg-[#57370B] text-[#E07D00]"
                                  : "bg-[#570b0b] text-[#e00000]"
                            }`}
                          >
                            {status}
                          </span>
                        </div>

                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            type="button"
                            className="border border-zinc-800 p-1.5 rounded-lg text-zinc-400 hover:text-white hover:border-zinc-600 cursor-pointer"
                          >
                            <Eye size={15} />
                          </button>

                          <button
                            type="button"
                            className="border border-zinc-800 p-1.5 rounded-lg text-zinc-400 hover:text-white hover:border-zinc-600 cursor-pointer"
                          >
                            <Ellipsis size={15} />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default InsuranceContent;
