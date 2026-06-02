export default function GradientText({
  children,
  className = '',
  variant = 'primary',
  as: Component = 'span',
}) {
  const variants = {
    primary: 'gradient-text',
    cyan: 'gradient-cyan',
    purple: 'bg-gradient-to-r from-purple to-cyan -webkit-background-clip-text -webkit-text-fill-transparent bg-clip-text',
  };

  return (
    <Component className={`${variants[variant] || variants.primary} ${className}`}>
      {children}
    </Component>
  );
}
