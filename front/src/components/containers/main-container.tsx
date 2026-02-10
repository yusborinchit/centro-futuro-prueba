import { twMerge } from 'tailwind-merge';

interface Props {
  children: React.ReactNode;
  as?: React.ElementType;
  className?: string;
}

export default function MainContainer({
  children,
  as = 'div',
  className,
}: Props) {
  const Element = as;
  return (
    <Element className={twMerge('mx-auto max-w-6xl px-6', className)}>
      {children}
    </Element>
  );
}
