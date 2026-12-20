import { Link } from 'react-router-dom';

function Button({
  children,
  to,
  href,
  variant = 'primary',
  className = '',
  type = 'button',
  onClick,
  disabled = false,
}) {
  const styles = {
    primary: 'bg-[#FF8C00] hover:bg-[#e67e00] text-white',
    blue: 'bg-[#2563EB] hover:bg-[#1d4ed8] text-white',
    violet: 'bg-[#6A0DAD] hover:bg-[#580b91] text-white',
    outline:
      'border border-[#2563EB] text-[#2563EB] hover:bg-[#2563EB] hover:text-white bg-white',
    outlineWhite:
      'border border-white/80 text-white hover:bg-white hover:text-[#1e293b]',
  };

  const classes = `inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${styles[variant] || styles.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}

export default Button;
