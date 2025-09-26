import clsx from 'clsx';

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  variant?: 'regular' | 'nav';
  textColor?: 'white' | 'yellow';
}

const variantClasses: Record<NonNullable<Props['variant']>, string> = {
  regular: "h-12 w-58 bg-[url('@/assets/graphics/btn_primary.svg')]",
  nav: "h-10 w-16 bg-[url('@/assets/graphics/btn_nav.svg')]",
};

const textClasses: Record<NonNullable<Props['textColor']>, string> = {
  white: 'text-white',
  yellow: 'text-yellow-300 hover:text-yellow-100',
};

export const ButtonStyled: React.FC<Props> = ({
  children,
  className,
  variant = 'regular',
  textColor = 'white',
  ...rest
}) => {
  return (
    <button
      className={clsx(
        'px-2 py-1 font-bold uppercase transition-all duration-300 ease-in-out hover:scale-110',
        variantClasses[variant],
        textClasses[textColor],
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
};
