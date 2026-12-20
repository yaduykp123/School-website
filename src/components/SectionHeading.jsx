function SectionHeading({ label, title, subtitle, align = 'center' }) {
  const alignClass = align === 'left' ? 'text-left' : 'text-center mx-auto max-w-2xl';
  return (
    <div className={`mb-10 ${alignClass}`}>
      {label && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#FF8C00]">
          {label}
        </p>
      )}
      <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">{title}</h2>
      {subtitle && <p className="mt-2.5 text-sm text-slate-600 sm:text-base">{subtitle}</p>}
    </div>
  );
}

export default SectionHeading;
