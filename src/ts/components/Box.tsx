import { useState } from 'react';
import type { BoxProps } from '../types';
import ToggleButton from './ToggleButton';

const Box = ({ label, children }: BoxProps) => {
  const [isOpen, setIsOpen] = useState(true);
  const slug = label.toLowerCase().replace(/\s+/g, '-');
  const headingId = `${slug}-title`;
  const contentId = `${slug}-content`;

  const handleToggle = () => setIsOpen(open => !open);

  return (
    <section
      className="w-full max-w-2xl flex-1 min-h-0 bg-background-500 rounded-card overflow-auto relative"
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className="sr-only">
        {label}
      </h2>
      <ToggleButton
        isOpen={isOpen}
        onToggle={handleToggle}
        label={label.toLowerCase()}
        controlsId={contentId}
      />
      {isOpen && <div id={contentId}>{children}</div>}
    </section>
  );
};

export default Box;
