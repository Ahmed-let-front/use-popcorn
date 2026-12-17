import type { ToggleButtonProps } from '../types';

const ToggleButton = ({
  isOpen,
  onToggle,
  label,
  controlsId,
}: ToggleButtonProps & { controlsId: string }) => {
  return (
    <button
      type="button"
      className="btn-circle absolute top-3 right-3 h-9 sm:h-10 bg-background-900 text-text text-2xl z-10"
      aria-expanded={isOpen}
      aria-controls={isOpen ? controlsId : undefined}
      aria-label={isOpen ? `Collapse ${label}` : `Expand ${label}`}
      onClick={onToggle}
    >
      {isOpen ? '–' : '+'}
    </button>
  );
};

export default ToggleButton;
