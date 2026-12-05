import { Kinetic } from '@/components/animations/kinetic';
import { cn } from '@/lib/utils';

type SectionHeadingProps = React.ComponentProps<'h2'> & {
  dark?: boolean;
};

export function SectionHeading({
  className,
  dark,
  children,
  ...props
}: SectionHeadingProps) {
  return (
    <h2
      className={cn(
        'font-display text-3xl font-light tracking-tight text-balance sm:text-4xl md:text-5xl',
        dark ? 'text-ink-on-dark' : 'text-ink',
        className,
      )}
      {...props}
    >
      <Kinetic>{children}</Kinetic>
    </h2>
  );
}
