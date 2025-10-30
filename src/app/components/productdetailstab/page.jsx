"use client";
import { useState } from "react";

export default function ProductDetailsTabs() {
  const [tab, setTab] = useState("details");              // "details" | "reviews" | "shipping"
  const [collapsed, setCollapsed] = useState(false);   
     // false = full, true = show less

  return (
    <section className="mx-auto w-full max-w-[1100px] px-6 md:px-8">
      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex items-center justify-center gap-10 md:gap-14 text-[12px] tracking-wide text-gray-500">
          {["details","reviews","shipping"].map(key => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`py-4 md:py-5 font-semibold ${
                tab === key
                  ? "text-gray-800 relative after:absolute after:inset-x-0 after:-bottom-px after:h-[2px] after:bg-gray-700"
                  : "hover:text-gray-700"
              }`}
            >
              {key === "details" ? "PRODUCT DETAILS" : key === "reviews" ? "REVIEWS (5)" : "SHIPPING & PAYMENT"}
            </button>
          ))}
        </div>
      </div>

      {/* PRODUCT DETAILS */}
      {tab === "details" && (
        <>
          {/* When collapsed, we clamp the panel height; otherwise show full */}
          <div className={`${collapsed ? "max-h-[260px] overflow-hidden" : ""} pt-5 md:pt-7`}>
            <div className="grid gap-10 md:grid-cols-2">
              {/* LEFT */}
              <div>
                <h3 className="text-[13px] font-semibold text-gray-800">Product Description</h3>
                <p className={`mt-3 text-[12px] leading-[1.6] text-gray-600 ${collapsed ? "line-clamp-3" : ""}`}>
                  Short dress with a plunging V-neckline and tie detail. Wide sleeves falling below the elbow.
                  Contrast bead details. Invisible back zip fastening.
                </p>

                <h4 className="mt-6 text-[13px] font-semibold text-gray-800">Product Description</h4>
                <ul className="mt-2 space-y-2 text-[12px] text-gray-700">
                  {[
                    ["Length", "Regular"],
                    ["Pattern", "Floral"],
                    ["Size", "38"],
                    ["Fit", "Regular fit"],
                    ["Age group", "Adult"],
                    ["Leg opening", "Wide leg"],
                    ["Sleeve length", "Long sleeve"],
                    ["Package contents", "2 pcs"],
                  ].map(([k, v], idx) => (
                    <li
                      key={k}
                      className={`flex items-start gap-2 ${collapsed && idx > 3 ? "hidden md:list-item md:flex" : ""}`}
                    >
                      <span className="mt-[6px] inline-block h-[3px] w-[3px] rounded-full bg-gray-500" />
                      <span>
                        {k} <span className="text-gray-500">|</span> {v}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* RIGHT */}
              <div>
                <h3 className="text-[13px] font-semibold text-gray-800">Composition</h3>
                <p className={`mt-3 text-[12px] leading-[1.6] text-gray-600 ${collapsed ? "line-clamp-4" : ""}`}>
                  We work with monitoring programmes to ensure compliance with our social, environmental and health
                  and safety standards for our products. To assess compliance, we have developed a programme of audits
                  and continuous improvement plans.
                  <br />
                  <span className="mt-2 block">OUTER SHELL</span>
                  90% cotton 10% linen
                </p>

                <h4 className="mt-6 text-[13px] font-semibold text-gray-800">Care instructions</h4>
                <ul className="mt-3 space-y-3 text-[12px] text-gray-700">
                  {CARE_ROWS.map((row, idx) => (
                    <li
                      key={row.text}
                      className={`flex items-start gap-3 ${collapsed && idx > 2 ? "hidden md:list-item md:flex" : ""}`}
                    >
                      <span className="mt-0.5 text-gray-700">{row.icon}</span>
                      <span>{row.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Toggle row */}
          <div className="mt-6 border-t border-gray-200 pt-3 mb-2">
            <button
              type="button"
              onClick={() => setCollapsed((v) => !v)}
              className="mx-auto flex items-center gap-2 text-[12px] text-gray-600"
            >
              {/* up when expanded (show less), down when collapsed (show more) */}
              {collapsed ? (
                <>
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
                    <path d="M14.77 7.21a.75.75 0 01-1.06 0L10 3.94 6.29 7.65a.75.75 0 11-1.06-1.06l4.24-4.24a.75.75 0 011.06 0l4.24 4.24c.29.29.29.77 0 1.06z" />
                  </svg>
                  SHOW MORE
                </>
              ) : (
                <>
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
                    <path d="M5.23 12.79a.75.75 0 001.06 0L10 9.06l3.71 3.73a.75.75 0 101.06-1.06l-4.24-4.24a.75.75 0 00-1.06 0L5.23 11.73a.75.75 0 000 1.06z" />
                  </svg>
                  SHOW LESS
                </>
              )}
            </button>
          </div>
        </>
      )}

      {/* Other tabs (unchanged placeholders) */}
      {tab === "reviews" && (
        <div className="pt-6 text-[12px] text-gray-600">
          <div className="rounded-md border border-gray-200 p-6">Reviews go here.</div>
        </div>
      )}
      {tab === "shipping" && (
        <div className="pt-6 text-[12px] text-gray-600">
          <div className="rounded-md border border-gray-200 p-6">Shipping & payment info.</div>
        </div>
      )}
    </section>
  );
}

const CARE_ROWS = [
  { text: "Machine wash at max. 30°C/86°F with short spin cycle", icon: <IconWasher /> },
  { text: "Iron at a maximum of 110°C/230°F", icon: <IconIron /> },
  { text: "Do not dry clean", icon: <IconNoDryClean /> },
  { text: "Do not tumble dry", icon: <IconNoTumble /> },
  { text: "Wash inside out", icon: <IconInsideOut /> },
  { text: "Wash separately", icon: <IconSeparate /> },
];

/* Tiny line icons (same as before) */
function IconWasher() { return (<svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M5 8h14M7 13c1 .8 2 .8 3 0s2-.8 3 0 2 .8 3 0"/></svg>); }
function IconIron() { return (<svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 15h16l-2-6H9a5 5 0 00-5 5z"/><path d="M6 18h12"/></svg>); }
function IconNoDryClean() { return (<svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="8"/><path d="M5 5l14 14"/></svg>); }
function IconNoTumble() { return (<svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="4" y="6" width="16" height="12" rx="2"/><path d="M4 9h16M4 15h16"/></svg>); }
function IconInsideOut() { return (<svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 20l2-14h10l2 14z"/><path d="M9 10l3 3 3-3"/></svg>); }
function IconSeparate() { return (<svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 18c5-4 11-4 16 0"/><path d="M6 7h12l-1 7H7z"/></svg>); }
