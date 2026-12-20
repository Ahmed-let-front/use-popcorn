import type { MainProps } from '../types';

const Main = ({ children }: MainProps) => {
  return (
    <main
      aria-label="Movies workspace"
      className="mt-6 md:mt-10 h-[calc(100vh-14.4rem)] flex flex-col md:flex-row gap-6 md:gap-10  max-md:items-center justify-center"
    >
      {children}
    </main>
  );
};

export default Main;
