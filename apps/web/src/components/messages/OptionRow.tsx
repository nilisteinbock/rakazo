import { Button, cn } from "@rakazo/ui-web";
import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { useRef } from "react";

/** How far a press may move and still count as a click rather than a drag to select. */
const CLICK_SLOP_PX = 4;

/** A lettered answer row for question cards; it only fills on hover or once chosen. */
export function OptionRow({
  letter,
  selected,
  disabled,
  onClick,
  children,
}: {
  letter: string;
  selected?: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  const pressedAt = useRef<{ x: number; y: number } | null>(null);
  return (
    <Button
      variant="ghost"
      disabled={disabled}
      aria-pressed={selected}
      onPointerDown={(event) => {
        pressedAt.current = { x: event.clientX, y: event.clientY };
      }}
      // Dragging across the label selects it to copy; that drag ends in a click, which must not answer.
      onClick={(event) => {
        const start = pressedAt.current;
        pressedAt.current = null;
        if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > CLICK_SLOP_PX)
          return;
        onClick();
      }}
      className={cn(
        "-mx-2 h-auto w-[calc(100%+1rem)] min-w-0 justify-start gap-3 whitespace-normal px-2 py-2 text-start text-body-lg font-normal",
        // An answered row still takes the pointer so its label can be selected, without the hover fill.
        "disabled:pointer-events-auto disabled:cursor-text",
        selected ? "bg-accent disabled:opacity-100" : "disabled:hover:bg-transparent",
      )}
    >
      <span
        aria-hidden
        className="grid size-7 shrink-0 place-items-center rounded-md border border-border bg-muted text-body-sm text-muted-foreground"
      >
        {letter}
      </span>
      <span className="flex-1 select-text">{children}</span>
      {selected ? <Check aria-hidden className="text-muted-foreground" /> : null}
    </Button>
  );
}
