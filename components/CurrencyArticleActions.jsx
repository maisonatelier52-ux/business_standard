"use client";

import { useState, useEffect, useRef } from "react";
import { FiBookmark, FiFileText, FiShare2 } from "react-icons/fi";
import { SocialIcon } from "@/components/SocialIcon";

const SHELL = "w-[min(1240px,calc(100%-40px))] max-[640px]:w-[min(100%-24px,1240px)] mx-auto";
const SERIF = "font-['Georgia','Times_New_Roman',serif]";
const SANS = "font-['Arial','Helvetica',sans-serif]";
function ActionItem({ icon: Icon, label, hint, onClick, active, pressed }) {
  const body = (
    <>
      <Icon className={`size-[20px] flex-none text-[#a52e2b] ${active ? "fill-[#a52e2b]" : ""}`} aria-hidden="true" />
      <span className="min-w-0 text-left">
        <strong className={`${SANS} block text-[9px] font-bold uppercase tracking-[.15em] text-[#252525]`}>{label}</strong>
        <span className={`${SERIF} mt-[3px] block text-[11px] leading-[1.3] text-[#6a645e]`}>{hint}</span>
      </span>
    </>
  );
  if (!onClick) return <div className="flex items-center gap-[12px]">{body}</div>;
  return (
    <button type="button" onClick={onClick} aria-pressed={pressed} className="flex items-center gap-[12px] transition-opacity hover:opacity-75">
      {body}
    </button>
  );
}

function ShareCircles({ title, url, copyStatus, onCopy }) {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const btn =
    "grid size-[34px] place-items-center rounded-full bg-[#ebe6df] text-[#172b38] transition-colors hover:bg-[#a52e2b] hover:text-white";
  return (
    <div className="relative flex items-center gap-[8px]">
      <a className={btn} href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noreferrer" aria-label="Share on Facebook">
        <SocialIcon name="facebook" size={14} />
      </a>
      <a className={btn} href={`https://x.com/intent/post?url=${encodedUrl}&text=${encodedTitle}`} target="_blank" rel="noreferrer" aria-label="Share on X">
        <SocialIcon name="x" size={14} />
      </a>
      <a className={btn} href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`} target="_blank" rel="noreferrer" aria-label="Share on LinkedIn">
        <SocialIcon name="linkedin" size={14} />
      </a>
      <button type="button" className={btn} onClick={onCopy} aria-label="Copy article link">
        <SocialIcon name={copyStatus === "Copied" ? "check" : "link"} size={14} />
      </button>
      {copyStatus && (
        <span className={`${SANS} absolute right-0 top-[42px] z-10 bg-[#172b38] px-[9px] py-[5px] text-[10px] text-white`} role="status">
          {copyStatus}
        </span>
      )}
    </div>
  );
}


// Only the action bar needs browser state. The article and citations stay server-rendered.
export function CurrencyArticleActions({ title, url }) {
  const [copyStatus, setCopyStatus] = useState("");
  const [saved, setSaved] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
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
    <section className={`${SHELL} mt-[14px] flex flex-wrap items-center justify-between gap-x-[30px] gap-y-[14px] bg-[#f5f1eb] px-[28px] py-[16px] max-[560px]:px-[18px]`} aria-label="Article actions">
        <div className="flex w-full flex-col items-start gap-[16px] sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-[44px] sm:gap-y-[12px]">
          <ActionItem icon={FiFileText} label="Full Article" hint="In-depth analysis" />
          <ActionItem icon={FiBookmark} label="Save" hint="Read later" onClick={() => setSaved((v) => !v)} active={saved} pressed={saved} />
          <ActionItem icon={FiShare2} label="Share" hint="Email, Copy link" onClick={copyLink} />
        </div>
        <ShareCircles title={title} url={url} copyStatus={copyStatus} onCopy={copyLink} />
      </section>
  );
}
