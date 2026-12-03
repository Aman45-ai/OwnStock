import { Link } from "react-router-dom";

const LogoIcon = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className}>
    <path
      d="M24 4L6 14v20l18 10 18-10V14L24 4z"
      stroke="#14e0c8"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path
      d="M6 14l18 10 18-10M24 24v20"
      stroke="#14e0c8"
      strokeWidth="3"
      strokeLinejoin="round"
    />
  </svg>
);

const ShieldIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5l8-3z"
      fill="#14e0c8"
      fillOpacity="0.2"
      stroke="#14e0c8"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M8.5 12l2.5 2.5 4.5-5"
      stroke="#14e0c8"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const LockIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="5" y="11" width="14" height="10" rx="2" fill="#14e0c8" />
    <path
      d="M8 11V8a4 4 0 118 0v3"
      stroke="#14e0c8"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const CheckCircle = () => (
  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal-400/20 ring-1 ring-teal-400/60">
    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none">
      <path
        d="M5 12l5 5 9-10"
        stroke="#14e0c8"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
);

const ArrowRight = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M5 12h14M13 6l6 6-6 6"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Navbar = () => {
  return (
    <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
      <div className="flex items-center gap-3">
        <LogoIcon />
        <span className="text-3xl font-semibold tracking-tight text-white">
          Own<span className="text-teal-300">Stock</span>
        </span>
      </div>

      <div className="hidden items-center gap-2 rounded-full border border-teal-500/40 bg-teal-950/30 px-5 py-2.5 text-sm text-gray-100 sm:flex">
        <ShieldIcon className="h-4 w-4" />
        Secure · Trusted
      </div>
    </header>
  );
};

const StatCard = ({ icon, value, label, accent = "text-teal-300" }) => (
  <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-4 text-center backdrop-blur">
    <div className={`mb-1 flex justify-center ${accent}`}>{icon}</div>
    <p className="text-xl font-bold text-white">{value}</p>
    <p className="text-[10px] text-gray-400">{label}</p>
  </div>
);

const DashboardMockup = () => {
  const sidebar = [
    "Home",
    "Products",
    "Reminders",
    "Documents",
    "Insurance",
    "Settings",
  ];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

  return (
    <div className="relative w-full max-w-160 transform-[perspective(1400px)_rotateY(-10deg)_rotateX(4deg)_rotateZ(-3deg)]">
      <div className="rounded-3xl border border-teal-400/30 bg-[#06161a]/90 p-4 shadow-[0_0_80px_rgba(20,224,200,0.25)]">
        <div className="flex gap-4">
          <aside className="hidden w-32 shrink-0 flex-col gap-2 sm:flex">
            <div className="mb-3 flex justify-center">
              <LogoIcon className="h-8 w-8" />
            </div>
            {sidebar.map((item, i) => (
              <div
                key={item}
                className={`rounded-lg px-3 py-2 text-[11px] ${
                  i === 0
                    ? "bg-teal-400/15 text-teal-300 ring-1 ring-teal-400/30"
                    : "text-gray-400"
                }`}
              >
                {item}
              </div>
            ))}
          </aside>

          <div className="flex-1">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">Dashboard</h3>
                <p className="text-[11px] text-teal-300">Welcome back, Aman!</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-400/20 text-sm font-semibold text-teal-200 ring-2 ring-teal-400/40">
                A
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2">
              <StatCard
                icon={<LogoIcon className="h-6 w-6" />}
                value="12"
                label="Total Products"
              />
              <StatCard
                icon={<ShieldIcon className="h-6 w-6" />}
                value="10"
                label="Under Warranty"
              />
              <StatCard
                accent="text-orange-400"
                icon={
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
                    <path
                      d="M6 17V11a6 6 0 1112 0v6l2 2H4l2-2zM10 21a2 2 0 004 0"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                }
                value="2"
                label="Expiring Soon"
              />
              <StatCard
                icon={<span className="text-xl font-bold leading-6">₹</span>}
                value="₹1.2L"
                label="Total Value"
              />
            </div>

            <div className="relative mt-4 rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs font-medium text-gray-200">
                Your Assets Overview
              </p>
              <span className="absolute right-6 top-3 rounded-md bg-teal-400 px-2 py-0.5 text-[10px] font-semibold text-[#04201f]">
                +12% ↗
              </span>
              <svg viewBox="0 0 400 120" className="mt-2 h-28 w-full">
                <defs>
                  <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#14e0c8" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#14e0c8" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 85 C30 40 55 40 80 70 C105 95 130 70 160 60 C190 45 215 35 240 60 C265 85 290 50 320 40 C350 30 375 35 400 45 L400 120 L0 120 Z"
                  fill="url(#areaFill)"
                />
                <path
                  d="M0 85 C30 40 55 40 80 70 C105 95 130 70 160 60 C190 45 215 35 240 60 C265 85 290 50 320 40 C350 30 375 35 400 45"
                  fill="none"
                  stroke="#14e0c8"
                  strokeWidth="2.5"
                />
                <circle cx="320" cy="40" r="4" fill="#14e0c8" />
              </svg>
              <div className="flex justify-between px-1 text-[10px] text-gray-500">
                {months.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const PhoneMockup = () => {
  const items = ["Track Warranty", "Store Documents", "Get Reminders"];
  return (
    <div className="absolute -bottom-10 right-0 w-44 rotate-6 rounded-4xl border-2 border-teal-400/40 bg-[#041216] p-3 shadow-[0_0_60px_rgba(20,224,200,0.3)] sm:w-52 lg:-right-6">
      <div className="mb-3 flex items-center justify-between px-1 text-[9px] text-gray-300">
        <span>9:41</span>
        <span className="h-3 w-12 rounded-full bg-black" />
        <span>▂▄▆</span>
      </div>
      <div className="mb-4 flex items-center gap-2 px-1">
        <LogoIcon className="h-6 w-6" />
        <span className="text-sm font-semibold text-white">OwnStock</span>
      </div>
      <div className="mb-3 flex items-center justify-between rounded-xl border border-teal-400/20 bg-teal-400/10 p-3">
        <p className="text-[11px] font-medium leading-snug text-white">
          Your Assets
          <br />
          Always in Sight
        </p>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-400 text-[#04201f]">
          ✓
        </span>
      </div>
      <div className="space-y-2 rounded-xl bg-white/5 p-3">
        {items.map((item) => (
          <div
            key={item}
            className="flex items-center gap-2 text-[11px] text-gray-200"
          >
            <CheckCircle />
            {item}
          </div>
        ))}
      </div>
      <button className="mt-4 flex w-full items-center justify-center gap-1 rounded-lg bg-teal-400 py-2 text-xs font-semibold text-[#04201f]">
        Explore Now <ArrowRight className="h-3 w-3" />
      </button>
    </div>
  );
};

const Hero = () => (
  <section
    id="home"
    className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 pb-16 pt-6 lg:grid-cols-2 lg:px-10"
  >
    <div>
      <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-teal-500/40 bg-teal-950/30 px-5 py-2 text-sm text-gray-100">
        <span className="text-teal-300">✦</span>
        Your Personal Asset Manager
      </div>

      <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
        Manage. Track.
        <br />
        Own with
        <br />
        <span className="bg-linear-to-r from-teal-300 to-emerald-400 bg-clip-text italic text-transparent">
          Confidence.
        </span>
      </h1>

      <p className="mt-8 max-w-lg text-lg leading-relaxed text-gray-200">
        Register, manage and protect your products, warranties, insurance and
        important documents — all in one secure place.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          to="/login"
          className="flex items-center gap-2 rounded-full bg-teal-400 px-8 py-3.5 font-semibold text-[#04201f] shadow-[0_0_30px_rgba(20,224,200,0.4)] transition hover:bg-teal-300"
        >
          Login <ArrowRight />
        </Link>
        <Link
          to="/signup"
          className="rounded-full border border-teal-400/60 px-8 py-3.5 font-semibold text-white transition hover:bg-teal-400/10"
        >
          Create Account
        </Link>
      </div>
    </div>

    <div className="relative flex justify-center pb-10 lg:justify-end">
      <div className="pointer-events-none absolute inset-0 rounded-full bg-teal-500/10 blur-3xl" />
      <DashboardMockup />
      <PhoneMockup />
    </div>
  </section>
);

const CtaBanner = () => {
  const points = [
    { icon: <LockIcon />, label: "Encrypted Data" },
    { icon: <ShieldIcon />, label: "Secure Access" },
    {
      icon: <LogoIcon className="h-5 w-5" />,
      label: "All Assets in One Place",
    },
  ];
  return (
    <section className="relative z-10 mx-auto max-w-5xl px-6 pb-16">
      <div className="rounded-3xl border border-teal-400/40 bg-[#041a1e]/70 px-6 py-8 text-center shadow-[0_0_50px_rgba(20,224,200,0.15)] backdrop-blur">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">
          Ready to take control of your assets?
        </h2>
        <p className="mt-2 text-gray-300">
          Login to manage your personal products, shop inventory or business
          dashboard from one secure place.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-y-3 divide-white/10 sm:divide-x">
          {points.map((p) => (
            <div
              key={p.label}
              className="flex items-center gap-2 px-8 text-gray-100"
            >
              {p.icon}
              <span>{p.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LandingPage = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#020b0e] font-sans text-white">
      <div className="pointer-events-none absolute -left-40 top-0 h-125 w-125 rounded-full bg-teal-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-20 h-150 w-150 rounded-full bg-teal-400/10 blur-[140px]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-linear-to-t from-teal-600/20 to-transparent" />

      <Navbar />
      <Hero />
      <CtaBanner />
    </div>
  );
};

export default LandingPage;
