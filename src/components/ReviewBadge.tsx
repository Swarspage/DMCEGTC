import { ReactNode } from "react";
import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Toggle this to `false` once faculty has signed off on all 2027 updates
 * to hide all review badges and glowing highlight borders in one place.
 */
export const SHOW_REVIEW_FLAGS = true;

interface ReviewBadgeProps {
  label: string;
  tone?: "amber" | "rose";
  className?: string;
}

export const ReviewBadge = ({
  label,
  tone = "amber",
  className,
}: ReviewBadgeProps) => {
  if (!SHOW_REVIEW_FLAGS) return null;

  const isRose = tone === "rose";

  return (
    <span
      role="note"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-wider leading-tight animate-review-glow whitespace-normal text-left",
        isRose
          ? "border-rose-400 bg-rose-50 text-rose-800"
          : "border-amber-400 bg-amber-50 text-amber-900",
        className
      )}
    >
      <span className="relative flex h-2 w-2 shrink-0">
        <span
          className={cn(
            "absolute inline-flex h-full w-full animate-ping rounded-full opacity-75",
            isRose ? "bg-rose-500" : "bg-amber-500"
          )}
        />
        <span
          className={cn(
            "relative inline-flex h-2 w-2 rounded-full",
            isRose ? "bg-rose-600" : "bg-amber-600"
          )}
        />
      </span>
      <AlertTriangle className="h-3 w-3 shrink-0" />
      <span>{label}</span>
    </span>
  );
};

interface ReviewHighlightProps {
  label: string;
  tone?: "amber" | "rose";
  children: ReactNode;
  className?: string;
  badgeClassName?: string;
}

export const ReviewHighlight = ({
  label,
  tone = "amber",
  children,
  className,
  badgeClassName,
}: ReviewHighlightProps) => {
  if (!SHOW_REVIEW_FLAGS) return <>{children}</>;

  return (
    <div
      className={cn(
        "relative rounded-2xl border-2 border-dashed p-3 sm:p-4 animate-review-border",
        tone === "rose"
          ? "border-rose-400/90 bg-rose-50/40"
          : "border-amber-400/90 bg-amber-50/40",
        className
      )}
    >
      <div className={cn("mb-2.5 flex justify-start", badgeClassName)}>
        <ReviewBadge label={label} tone={tone} />
      </div>
      {children}
    </div>
  );
};

