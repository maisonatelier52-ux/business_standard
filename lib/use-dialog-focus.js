"use client";
import { useEffect } from "react";

export function useDialogFocus(open, dialogRef, initialFocusRef) {
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const focusables = () => [...dialog.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter(element => element.getClientRects().length);
    (initialFocusRef?.current || focusables()[0] || dialog).focus();
    function trap(event) {
      if (event.key !== "Tab") return;
      const nodes = focusables();
      if (!nodes.length) { event.preventDefault(); dialog.focus(); return; }
      if (event.shiftKey && (document.activeElement === nodes[0] || !dialog.contains(document.activeElement))) { event.preventDefault(); nodes[nodes.length - 1].focus(); }
      else if (!event.shiftKey && (document.activeElement === nodes[nodes.length - 1] || !dialog.contains(document.activeElement))) { event.preventDefault(); nodes[0].focus(); }
    }
    dialog.addEventListener("keydown", trap);
    return () => { dialog.removeEventListener("keydown", trap); if (previous instanceof HTMLElement && previous.isConnected) previous.focus(); };
  }, [open, dialogRef, initialFocusRef]);
}
