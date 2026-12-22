"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, CheckCircle2, Trash2, X } from "lucide-react";

export type ConfirmState = {
  mode: "add" | "delete";
  title: string;
  question: string;
  itemName?: string;
  payload?: Record<string, unknown>;
  onConfirm: () => void;
} | null;

function formatLabel(key: string): string {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (c) => c.toUpperCase())
    .trim();
}

function formatValue(val: unknown): string | null {
  if (val === undefined || val === null || val === "") return null;
  if (typeof val === "boolean") return val ? "Yes" : "No";
  if (Array.isArray(val)) {
    if (val.length === 0) return null;
    const cleaned = val.map((item) =>
      typeof item === "string" && item.startsWith("data:image")
        ? "Uploaded image"
        : String(item)
    );
    return cleaned.join(", ");
  }
  if (typeof val === "object") {
    const entries = Object.entries(val as Record<string, unknown>)
      .filter(([, v]) => v !== undefined && v !== null && v !== "")
      .map(([k, v]) => `${formatLabel(k)}: ${String(v)}`);
    return entries.length > 0 ? entries.join(" · ") : null;
  }
  const str = String(val);
  if (str.startsWith("data:image")) return "Uploaded image from device";
  return str;
}

export default function ConfirmModal({
  state,
  onClose,
}: {
  state: ConfirmState;
  onClose: () => void;
}) {
  if (!state) return null;

  const isDelete = state.mode === "delete";

  const readableRows = state.payload
    ? Object.entries(state.payload)
        .map(([key, val]) => {
          const formatted = formatValue(val);
          return formatted ? { label: formatLabel(key), value: formatted } : null;
        })
        .filter((row): row is { label: string; value: string } => row !== null)
    : [];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[250] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className={`w-full max-w-lg rounded-3xl bg-[#080c1a] border p-6 sm:p-7 shadow-2xl relative ${
            isDelete ? "border-red-500/40" : "border-[var(--primary)]/50"
          }`}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close confirmation"
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white cursor-pointer"
          >
            <X size={16} />
          </button>

          <div className="flex items-start gap-3.5 mb-4">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border ${
                isDelete
                  ? "bg-red-500/15 border-red-500/30 text-red-400"
                  : "bg-[var(--primary)]/15 border-[var(--primary)]/30 text-[var(--primary)]"
              }`}
            >
              {isDelete ? <AlertTriangle size={20} /> : <CheckCircle2 size={20} />}
            </div>

            <div>
              <span
                className={`text-[10px] font-sans uppercase tracking-widest font-bold ${
                  isDelete ? "text-red-400" : "text-[var(--primary)]"
                }`}
              >
                {state.title}
              </span>
              <h3 className="text-lg sm:text-xl font-display font-bold text-white mt-0.5 leading-snug">
                {state.question}
              </h3>
            </div>
          </div>

          {state.itemName && (
            <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-xs text-gray-300">
              Item: <span className="text-white font-semibold">{state.itemName}</span>
            </div>
          )}

          {readableRows.length > 0 && (
            <div className="mb-5">
              <span className="block text-[11px] font-sans uppercase tracking-wider text-gray-400 mb-2">
                Details Summary
              </span>
              <div className="max-h-56 overflow-auto rounded-xl bg-black/55 border border-white/10 divide-y divide-white/5">
                {readableRows.map((row) => (
                  <div
                    key={row.label}
                    className="px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3 text-xs"
                  >
                    <span className="text-gray-400 font-medium sm:w-32 shrink-0">
                      {row.label}
                    </span>
                    <span className="text-gray-100 break-words flex-1">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-sans text-gray-300 hover:text-white transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                state.onConfirm();
                onClose();
              }}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-sans font-bold uppercase tracking-wider transition-all cursor-pointer ${
                isDelete
                  ? "bg-red-500 hover:bg-red-600 text-white"
                  : "bg-[var(--primary)] hover:opacity-90 text-black"
              }`}
            >
              {isDelete ? (
                <>
                  <Trash2 size={14} /> Yes, Delete
                </>
              ) : (
                <>
                  <CheckCircle2 size={14} /> Confirm &amp; Publish
                </>
              )}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
