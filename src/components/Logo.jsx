function Logo({ dark = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#FF8C00] via-[#6A0DAD] to-[#2563EB] text-2xl font-extrabold text-white shadow-sm">
        R
      </div>
      <div className="leading-tight">
        <div
          className={`text-sm font-bold tracking-wide sm:text-base ${
            dark ? 'text-white' : 'text-slate-900'
          }`}
        >
          RAYNOTT INTERNATIONAL SCHOOL
        </div>
        <div
          className={`text-[11px] sm:text-xs ${
            dark ? 'text-slate-300' : 'text-slate-500'
          }`}
        >
          Inspiring Young Minds. Building Global Leaders.
        </div>
      </div>
    </div>
  );
}

export default Logo;
