function PageBanner({ title, subtitle, accent = 'blue' }) {
  const bgMap = {
    blue: 'from-[#2563EB] to-[#1e40af]',
    violet: 'from-[#6A0DAD] to-[#4c1d95]',
    orange: 'from-[#FF8C00] to-[#c2410c]',
  };

  return (
    <section className={`bg-gradient-to-r ${bgMap[accent] || bgMap.blue} py-14 text-white`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-white/80">
          Raynott International School
        </p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{title}</h1>
        {subtitle && (
          <p className="mt-3 max-w-2xl text-sm text-white/90 sm:text-base">{subtitle}</p>
        )}
      </div>
    </section>
  );
}

export default PageBanner;
