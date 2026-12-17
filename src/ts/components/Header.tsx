import type { HeaderProps } from '../types';
import Logo from './Logo';

const Header = ({ children, count }: HeaderProps & { count: number }) => {
  return (
    <header
      aria-label="Site header"
      className="bg-primary rounded-card p-6 sm:p-8 md:p-12 overflow-hidden"
    >
      <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center md:gap-6">
        <Logo />
        {children}
        <p
          className="text-2xl md:text-3xl whitespace-nowrap shrink-0"
          aria-live="polite"
        >
          Found <strong>{count}</strong> results
        </p>
      </div>
    </header>
  );
};

export default Header;
