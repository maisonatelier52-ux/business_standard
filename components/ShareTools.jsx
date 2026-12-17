"use client";

import { useEffect, useRef, useState } from "react";
import { SocialIcon } from "@/components/SocialIcon";

const SANS = "font-['Arial','Helvetica',sans-serif]";

// Small client island: the only interactive part (copy-link button) of the
// long-form article layouts, so those layouts can render on the server.
export function ShareTools({ title, url }) {
  const [copyStatus, setCopyStatus] = useState("");
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const buttonClass =
    "grid size-[34px] place-items-center rounded-full border border-[#ddd4ca] bg-[#efeae3] text-[#172b38] transition-colors hover:border-[#9d302e] hover:bg-[#9d302e] hover:text-white";

  async function copyLink() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(url);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Copy failed");
    }
    timer.current = setTimeout(() => setCopyStatus(""), 1800);
  }

  return (
    <div className="relative flex items-center gap-[7px]">
      <span className={`${SANS} mr-[5px] text-[9px] font-bold uppercase tracking-[.18em] text-[#9b948b]`}>Share</span>
      <a className={buttonClass} href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noreferrer" aria-label="Share on Facebook">
        <SocialIcon name="facebook" size={14} />
      </a>
      <a className={buttonClass} href={`https://x.com/intent/post?url=${encodedUrl}&text=${encodedTitle}`} target="_blank" rel="noreferrer" aria-label="Share on X">
        <SocialIcon name="x" size={14} />
      </a>
      <a className={buttonClass} href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`} target="_blank" rel="noreferrer" aria-label="Share on LinkedIn">
        <SocialIcon name="linkedin" size={14} />
      </a>
      <button type="button" className={buttonClass} onClick={copyLink} aria-label="Copy article link">
        <SocialIcon name={copyStatus === "Copied" ? "check" : "link"} size={14} />
      </button>
      {copyStatus && <span className={`${SANS} absolute right-0 top-[42px] z-10 bg-[#172b38] px-[9px] py-[5px] text-[10px] text-white`} role="status">{copyStatus}</span>}
    </div>
  );
}
