function Logo({ dark = false }) {
  return (
    <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#FF8C00] via-[#6A0DAD] to-[#2563EB] text-xl font-extrabold text-white shadow-sm sm:h-11 sm:w-11 sm:text-2xl">
        R
      </div>
      <div className="min-w-0 leading-tight">
        <div
          className={`truncate text-xs font-bold tracking-wide sm:text-base ${
            dark ? 'text-white' : 'text-slate-900'
          }`}
        >
          RAYNOTT INTERNATIONAL SCHOOL
        </div>
        <div
          className={`truncate text-[10px] sm:text-xs ${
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
