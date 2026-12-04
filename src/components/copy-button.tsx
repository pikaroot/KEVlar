"use client";

import { useState, useCallback, ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import { Tooltip } from "@/components/ui/tooltip";

/**
 * Multi-use clipboard button. Clicking copies `value`, flips the icon to a
 * checkmark for 2 seconds, and raises a toast.
 */
export function CopyButton({
  value,
  label,
  toastLabel,
  tooltip,
  icon,
  variant = "ghost",
}: {
  value: string;
  label?: ReactNode;
  toastLabel: string;
  tooltip?: string;
  icon?: ReactNode;
  variant?: "ghost" | "solid";
}) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const onCopy = useCallback(async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const ta = document.createElement("textarea");
        ta.value = value;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopied(true);
      toast(`${toastLabel} copied to clipboard`, "success");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast("Copy failed — check clipboard permissions", "error");
    }
  }, [value, toastLabel, toast]);

  const button = (
    <button
      type="button"
      onClick={onCopy}
      aria-label={typeof label === "string" ? label : toastLabel}
      className={cn(
        "inline-flex items-center gap-2 rounded-md border text-sm font-medium transition-colors",
        label ? "px-3 py-1.5" : "p-2",
        variant === "solid"
          ? "border-indigo-500/35 bg-indigo-500/12 text-indigo-700 hover:bg-indigo-500/20 dark:border-indigo-500/40 dark:bg-indigo-500/15 dark:text-indigo-200 dark:hover:bg-indigo-500/25"
          : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 dark:border-white/[0.1] dark:bg-[#161a1d] dark:text-zinc-300 dark:hover:border-white/[0.18] dark:hover:bg-[#1d2226] dark:hover:text-zinc-100",
        copied &&
          "border-emerald-500/50 text-emerald-700 dark:text-emerald-300"
      )}
    >
      <span className="relative inline-flex h-4 w-4 items-center justify-center">
        {copied ? (
          <Check className="h-4 w-4" />
        ) : (
          icon ?? <Copy className="h-4 w-4" />
        )}
      </span>
      {label}
    </button>
  );

  if (tooltip) {
    return <Tooltip label={tooltip}>{button}</Tooltip>;
  }
  return button;
}
