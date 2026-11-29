import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface SelectOption<T extends string | number> {
  value: T;
  label: string;
  group?: string;
}

interface SelectFieldProps<T extends string | number> {
  id: string;
  label: string;
  value: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
  tabular?: boolean;
}

/**
 * Palette-themed accessible listbox (with optional optgroup-style headings)
 * replacing browser-default OS blue <select> popups.
 */
export function SelectField<T extends string | number>({
  id,
  label,
  value,
  options,
  onChange,
  tabular = false,
}: SelectFieldProps<T>) {
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(() =>
    Math.max(0, options.findIndex((opt) => opt.value === value))
  );
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const optionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const labelId = useId();
  const listboxId = useId();

  const selectedOption = options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    optionRefs.current[highlightedIndex]?.scrollIntoView({ block: 'nearest' });
  }, [open, highlightedIndex]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const openMenu = () => {
    const activeIdx = Math.max(0, options.findIndex((opt) => opt.value === value));
    setHighlightedIndex(activeIdx);
    setOpen(true);
  };

  const selectOption = (opt: SelectOption<T>) => {
    onChange(opt.value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        openMenu();
        return;
      }
      setHighlightedIndex((prev) =>
        event.key === 'ArrowDown'
          ? (prev + 1) % options.length
          : (prev - 1 + options.length) % options.length
      );
    } else if (event.key === 'Home' && open) {
      event.preventDefault();
      setHighlightedIndex(0);
    } else if (event.key === 'End' && open) {
      event.preventDefault();
      setHighlightedIndex(options.length - 1);
    } else if ((event.key === 'Enter' || event.key === ' ') && open) {
      event.preventDefault();
      const target = options[highlightedIndex];
      if (target) selectOption(target);
    } else if (event.key === 'Tab' && open) {
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <label id={labelId} htmlFor={id} className="mb-1.5 block text-xs font-medium text-[#2A2E2B]">
        {label}
      </label>

      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${labelId} ${id}`}
        aria-controls={open ? listboxId : undefined}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={handleTriggerKeyDown}
        className={`flex h-12 min-h-[44px] w-full items-center justify-between gap-1.5 rounded-[2px] border bg-white px-2.5 text-left text-base text-[#121211] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] sm:gap-2 sm:px-3 ${
          open
            ? 'border-[#C5A46D]'
            : 'border-[#121211]/25 hover:border-[#121211]/55'
        } ${tabular ? 'tabular-nums' : ''}`}
      >
        <span className="truncate">{selectedOption?.label}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#8E734E] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={labelId}
          className="absolute left-0 z-40 mt-1 max-h-56 w-full overflow-y-auto overscroll-contain rounded-[4px] border border-[#D4CEC3] bg-[#F5F1E8] py-1 shadow-[0_12px_28px_rgba(18,18,17,0.18)]"
        >
          {options.map((opt, idx) => {
            const isSelected = opt.value === value;
            const isHighlighted = idx === highlightedIndex;
            const prevGroup = idx > 0 ? options[idx - 1]?.group : undefined;
            const showGroupHeader = Boolean(opt.group && opt.group !== prevGroup);

            return (
              <li key={String(opt.value)} role="none">
                {showGroupHeader ? (
                  <div
                    className={`px-3 pt-2.5 pb-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8E734E] ${
                      idx > 0 ? 'mt-1 border-t border-[#D4CEC3]/80' : ''
                    }`}
                  >
                    {opt.group}
                  </div>
                ) : null}

                <div
                  ref={(el) => {
                    optionRefs.current[idx] = el;
                  }}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlightedIndex(idx)}
                  onMouseDown={(event) => {
                    event.preventDefault();
                    selectOption(opt);
                  }}
                  className={`flex min-h-[40px] cursor-pointer items-center justify-between gap-2 px-3 py-2 text-sm transition-colors duration-150 ${
                    tabular ? 'tabular-nums' : ''
                  } ${
                    isSelected
                      ? 'bg-[#121211] font-medium text-[#C5A46D]'
                      : isHighlighted
                        ? 'bg-[#D4CEC3]/60 text-[#121211]'
                        : 'text-[#121211]'
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected ? (
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
