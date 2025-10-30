// src/app/cart/page.jsx
"use client";

import "flag-icons/css/flag-icons.min.css";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar/page";
import Topbanner from "../components/topbanner/page";
import Footer from "../components/footer/page";
import Add from "../components/add/page";

/* ----------------------- helpers ----------------------- */
function readCart() {
  try {
    const raw = localStorage.getItem("cart");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/* ----------------------- page ----------------------- */
export default function Cart() {
  const [active, setActive] = useState("cart"); // "cart" | "customer" | "shipping" | "confirm"
  const [lines, setLines] = useState([]);
  const [gift, setGift] = useState(true);
  const [hydrated, setHydrated] = useState(false);
  const giftFee = 10.9;

  // CHOSEN payment & shipping are controlled here so confirmation can read them
  const [pay, setPay] = useState("paypal"); // "paypal" | "mastercard" | "bitcoin"
  const [ship, setShip] = useState("ausff"); // "ausff" | "race" | "transco"

  // meta maps for labels + logos
  const PAYMENT_META = {
    paypal: { name: "Paypal", badgeSrc: "/images/paypal1.png" },
    mastercard: { name: "Mastercard", badgeSrc: "/images/ms1.png" },
    bitcoin: { name: "Bitcoin", badgeSrc: "/images/bitcoin.png" },
  };

  const SHIPPING_META = {
    ausff: { name: "AUSFF", badgeSrc: "/images/ausff.png" },
    race: { name: "RaceCouriers", badgeSrc: "/images/race.png" },
    transco: { name: "TranscoCargo", badgeSrc: "/images/cargo.gif" },
  };

  // load once
  useEffect(() => {
    setLines(readCart());
    setHydrated(true);
  }, []);

  // persist (after hydration only)
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("cart", JSON.stringify(lines));
    } catch {}
  }, [lines, hydrated]);

  const price = useMemo(
    () => lines.reduce((s, l) => s + (Number(l.price) || 0) * (Number(l.qty) || 0), 0),
    [lines]
  );
  const total = useMemo(() => price + (gift ? giftFee : 0), [price, gift]);

  const updateQty = (i, next) => {
    setLines((ls) => {
      const c = [...ls];
      c[i] = { ...c[i], qty: Math.max(1, Number(next) || 1) };
      return c;
    });
  };
  const removeLine = (i) => setLines((ls) => ls.filter((_, idx) => idx !== i));

  return (
    <>
      <Navbar />
      <Topbanner />

      <main className="mx-auto max-w-[1120px] px-6 py-8">
        {/* Breadcrumb */}
        <div className="mb-4 text-[12px] text-gray-500">
          <span className="hover:underline cursor-pointer">Homepage</span>
          <span className="mx-2">›</span>
          <span className="text-gray-700">Card</span>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <div className="flex items-center gap-10">
            <TabButton active={active === "cart"} onClick={() => setActive("cart")} label={`CARD(${lines.length})`} />
            <TabButton active={active === "customer"} onClick={() => setActive("customer")} label="CUSTOMER INFO" />
            <TabButton active={active === "shipping"} onClick={() => setActive("shipping")} label="SHIPPING & PAYMENT" />
            <TabButton active={active === "confirm"} onClick={() => setActive("confirm")} label="PRODUCT CONFIRMATION" />
          </div>
        </div>

        {/* Content switcher */}
        <div className="mt-6">
          {active === "cart" && (
            <CartTab
              lines={lines}
              price={price}
              total={total}
              gift={gift}
              giftFee={giftFee}
              setGift={setGift}
              updateQty={updateQty}
              removeLine={removeLine}
            />
          )}

          {active === "customer" && (
            <CustomerInfoTab price={price} total={total} gift={gift} giftFee={giftFee} setGift={setGift} />
          )}

          {active === "shipping" && (
            <ShippingPaymentTab
              price={price}
              total={total}
              gift={gift}
              giftFee={giftFee}
              setGift={setGift}
              pay={pay}
              setPay={setPay}
              ship={ship}
              setShip={setShip}
            />
          )}

          {active === "confirm" && (
            <ProductConfirmationTab
              lines={lines}
              price={price}
              gift={gift}
              giftFee={giftFee}
              payment={PAYMENT_META[pay]}
              shipping={SHIPPING_META[ship]}
              address={{
                name: "Saina Ghasemi",
                country: "Australia",
                line1: "10 Beach Street, 2281",
                city: "Melbourne",
                phone: "(02) 5551 5678",
              }}
            />
          )}
        </div>
      </main>

      {/* suggestions + footer */}
      <Add />
      <Footer />
    </>
  );
}

/* ----------------------- Tab Button ----------------------- */
function TabButton({ active, onClick, label }) {
  return (
    <button
      onClick={onClick}
      className={`relative -mb-px py-3 text-[12px] tracking-wide ${active ? "text-gray-900" : "text-gray-500"}`}
    >
      {label}
      <span className={`absolute left-0 right-0 -bottom-px h-[2px] ${active ? "bg-gray-900" : "bg-transparent"}`} />
    </button>
  );
}

/* ----------------------- CART TAB ----------------------- */
function CartTab({ lines, price, total, gift, giftFee, setGift, updateQty, removeLine }) {
  return (
    <>
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* LEFT: line items */}
        <div className="space-y-6">
          {lines.map((l, idx) => (
            <div key={`${l.id}-${idx}`} className="grid grid-cols-[56px_1fr_110px_120px_110px_32px] items-center gap-4">
              <div className="relative h-14 w-14 overflow-hidden rounded bg-gray-100 ring-1 ring-black/5">
                <Image src={l.img} alt={l.title} fill className="object-cover" sizes="56px" />
              </div>

              <div className="leading-tight">
                <div className="text-[13px] text-gray-900">{l.title}</div>
                <div className="mt-[2px] text-[12px] text-gray-600">
                  Color:{" "}
                  <span
                    className="inline-block h-[9px] w-[9px] rounded-full align-middle"
                    style={{ background: l.color || "#000" }}
                  />
                </div>
              </div>

              <div className="text-[13px] text-gray-700">${Number(l.price).toFixed(2)}</div>

              <div className="inline-flex items-center justify-center rounded-md border border-gray-300">
                <button
                  className="h-8 w-8 grid place-items-center text-gray-600"
                  onClick={() => updateQty(idx, (Number(l.qty) || 1) - 1)}
                >
                  —
                </button>
                <div className="h-8 w-8 grid place-items-center text-[13px] text-gray-900">{l.qty}</div>
                <button
                  className="h-8 w-8 grid place-items-center text-gray-600"
                  onClick={() => updateQty(idx, (Number(l.qty) || 1) + 1)}
                >
                  +
                </button>
              </div>

              <div className="text-[13px] text-gray-700">${(Number(l.price) * Number(l.qty)).toFixed(2)}</div>

              <button
                type="button"
                onClick={() => removeLine(idx)}
                className="grid h-8 w-8 place-items-center text-gray-500"
                aria-label="Remove"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
                </svg>
              </button>
            </div>
          ))}

          {lines.length === 0 && (
            <div className="rounded-md border border-dashed border-gray-300 p-8 text-gray-500 text-sm">
              Your cart is empty.{" "}
              <Link href="/" className="underline">
                Continue shopping
              </Link>
            </div>
          )}
        </div>

        {/* RIGHT: summary panel */}
        <aside className="rounded-[8px] border border-gray-200 bg-[#E9E9E9] p-5">
          <div className="text-[14px] font-semibold text-gray-900">Order Summary</div>

          <dl className="mt-4 space-y-3 text-[13px]">
            <div className="flex items-center justify-between">
              <dt className="text-gray-600">Price</dt>
              <dd className="text-gray-900">${price.toFixed(2)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-gray-600">Shipping</dt>
              <dd className="text-gray-900">$0</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-gray-600">Tax</dt>
              <dd className="text-gray-900">$0</dd>
            </div>

            <div className="flex items-center justify-between">
              <dt className="text-gray-600">Discount price</dt>
              <dd className="text-[11px] text-red-500">You must log in to use the discount code</dd>
            </div>

            <div className="flex items-center justify-between">
              <dt className="text-gray-600 flex items-center gap-2">
                <input
                  type="checkbox"
                  className="h-[14px] w-[14px] rounded border-gray-300"
                  checked={gift}
                  onChange={(e) => setGift(e.target.checked)}
                />
                <span>Pack in a Gift Box</span>
              </dt>
              <dd className="text-gray-900">${giftFee.toFixed(2)}</dd>
            </div>

            <div className="pt-2 border-t border-gray-200 flex items-center justify-between">
              <dt className="text-[13px] font-semibold text-gray-900">Total Price</dt>
              <dd className="text-[13px] font-semibold text-gray-900">${total.toFixed(2)}</dd>
            </div>
          </dl>

          <button className="mt-4 h-11 w-full rounded-md bg-[#333] text-white text-[13px] font-medium">CHECKOUT</button>

          {/* Coupon row (same line) */}
          <div className="mt-6 flex">
            <input
              placeholder="Enter coupon code"
              className="h-10 border border-black px-4 text-[13px] placeholder:text-black"
            />
            <button className="h-10 pt-1 pl-3 w-30 bg-[#111] text-white text-[12px]">
              <p className="w-25">Login and Apply code</p>
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}

/* ----------------------- CUSTOMER INFO TAB ----------------------- */
function CustomerInfoTab({ price, total, gift, giftFee, setGift }) {
  return (
    <>
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* LEFT: form */}
        <section className="space-y-6">
          <h2 className="text-[16px] font-semibold text-gray-900">Customer Information</h2>

          {/* Email */}
          <div className="space-y-2">
            <label className="text-[12px] text-gray-700">E-mail</label>
            <input
              className="h-10 w-full rounded-md border border-gray-300 px-3 text-[13px] placeholder:text-gray-400 outline-none"
              placeholder=""
            />
          </div>

          {/* Names */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-[12px] text-gray-700">First Name</label>
              <input className="h-10 w-full rounded-md border border-gray-300 px-3 text-[13px] outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-[12px] text-gray-700">Last Name</label>
              <input className="h-10 w-full rounded-md border border-gray-300 px-3 text-[13px] outline-none" />
            </div>
          </div>

          <h3 className="pt-2 text-[14px] font-semibold text-gray-900">Shipping Address</h3>

          {/* Country (with flag icon outside the select) */}
          <CountrySelect />

          {/* State/Region */}
          <div className="space-y-2">
            <label className="text-[12px] text-gray-700">State/Region</label>
            <div className="relative">
              <select className="h-10 w-full appearance-none rounded-md border border-gray-300 px-3 pr-8 text-[13px] outline-none bg-white">
                <option>Melbourne</option>
                <option>Sydney</option>
                <option>Perth</option>
                <option>Brisbane</option>
              </select>
              <svg
                viewBox="0 0 20 20"
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                fill="currentColor"
              >
                <path d="M6.3 7.3a1 1 0 011.4 0l2.3 2.3 2.3-2.3a1 1 0 011.4 1.4l-3 3a1 1 0 01-1.4 0l-3-3a1 1 0 010-1.4z" />
              </svg>
            </div>
          </div>

          {/* Address */}
          <div className="space-y-2">
            <label className="text-[12px] text-gray-700">Address</label>
            <input className="h-10 w-full rounded-md border border-gray-300 px-3 text-[13px] outline-none" />
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <label className="text-[12px] text-gray-700">Phone Number</label>
            <input className="h-10 w-full rounded-md border border-gray-300 px-3 text-[13px] outline-none" />
          </div>
        </section>

        {/* RIGHT: order summary */}
        <aside className="rounded-[8px] border border-gray-200 bg-[#E9E9E9] p-5">
          <div className="text-[14px] font-semibold text-gray-900">Order Summary</div>

          <dl className="mt-4 space-y-3 text-[13px]">
            <div className="flex items-center justify-between">
              <dt className="text-gray-600">Price</dt>
              <dd className="text-gray-900">${price.toFixed(2)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-gray-600">Shipping</dt>
              <dd className="text-gray-900">$0</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-gray-600">Tax</dt>
              <dd className="text-gray-900">$0</dd>
            </div>

            <div className="flex items-center justify-between">
              <dt className="text-gray-600">Discount price</dt>
              <dd className="text-[11px] text-red-500">You must log in to use the discount code</dd>
            </div>

            <div className="flex items-center justify-between">
              <dt className="text-gray-600 flex items-center gap-2">
                <input
                  type="checkbox"
                  className="h-[14px] w-[14px] rounded border-gray-300"
                  checked={gift}
                  onChange={(e) => setGift(e.target.checked)}
                />
                <span>Pack in a Gift Box</span>
              </dt>
              <dd className="text-gray-900">${giftFee.toFixed(2)}</dd>
            </div>

            <div className="pt-2 border-t border-gray-200 flex items-center justify-between">
              <dt className="text-[13px] font-semibold text-gray-900">Total Price</dt>
              <dd className="text-[13px] font-semibold text-gray-900">${total.toFixed(2)}</dd>
            </div>
          </dl>

          <button className="mt-4 h-11 w-full rounded-md bg-[#333] text-white text-[13px] font-medium">CHECKOUT</button>

          <div className="mt-6 flex">
            <input
              placeholder="Enter coupon code"
              className="h-10 border border-black px-4 text-[13px] placeholder:text-black"
            />
            <button className="h-10 pt-1 pl-3 w-30 bg-[#111] text-white text-[12px]">
              <p className="w-25">Login and Apply code</p>
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}

/* ----------------------- CountrySelect (flags) ----------------------- */
function CountrySelect() {
  const [country, setCountry] = useState("au"); // default AU

  // map for label display
  const options = [
    { code: "au", label: "Australia" },
    { code: "us", label: "United States" },
    { code: "gb", label: "United Kingdom" },
    { code: "ca", label: "Canada" },
  ];

  return (
    <div className="space-y-2">
      <label className="text-[12px] text-gray-700">Country</label>
      <div className="relative">
        {/* LEFT FLAG (outside the select to mimic prefix icon) */}
        <span className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2">
          <span className={`fi fi-${country} block h-6 w-8 rounded border border-gray-300`} />
        </span>

        {/* Native select (options are text-only by browser rules) */}
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="h-10 w-full appearance-none rounded-md border border-gray-300 pl-12 pr-8 text-[13px] outline-none bg-white"
        >
          {options.map(({ code, label }) => (
            <option key={code} value={code}>
              {label}
            </option>
          ))}
        </select>

        {/* Caret */}
        <svg
          viewBox="0 0 20 20"
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
          fill="currentColor"
        >
          <path d="M6.3 7.3a1 1 0 011.4 0l2.3 2.3 2.3-2.3a1 1 0 011.4 1.4l-3 3a1 1 0 01-1.4 0l-3-3a1 1 0 010-1.4z" />
        </svg>
      </div>
    </div>
  );
}

/* ----------------------- SHIPPING & PAYMENT TAB (cards) ----------------------- */
function ShippingPaymentTab({ price, total, gift, giftFee, setGift, pay, setPay, ship, setShip }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1fr_360px]">
      {/* LEFT: Payment */}
      <section>
        <h2 className="text-[20px] font-semibold text-gray-900">Payment</h2>
        <p className="mt-1 text-[13px] text-gray-500">Please choose a payment method</p>

        <div className="mt-5 space-y-5">
          {/* PayPal (selected) */}
          <PaymentCard
            active={pay === "paypal"}
            onSelect={() => setPay("paypal")}
            title="Paypal"
            badge={
              <div className="rounded bg-white px-3 py-[6px] text-[12px] font-semibold shadow-sm border border-gray-200">
                <Image src="/images/paypal1.png" alt="PayPal" width={50} height={16} />
              </div>
            }
            desc="PayPal is a trusted online payment platform that allows individuals and businesses to securely send and receive money electronically."
          />

          {/* Mastercard */}
          <PaymentCard
            active={pay === "mastercard"}
            onSelect={() => setPay("mastercard")}
            title="Mastercard"
            badge={
              <div className="rounded bg-white px-3 py-[6px] text-[12px] font-semibold shadow-sm border border-gray-200">
                <Image src="/images/ms1.png" alt="Mastercard" width={30} height={10} />
              </div>
            }
            desc="PayPal is a trusted online payment platform that allows individuals and businesses to securely send and receive money electronically."
          />

          {/* Bitcoin */}
          <PaymentCard
            active={pay === "bitcoin"}
            onSelect={() => setPay("bitcoin")}
            title="Bitcoin"
            badge={
              <div className="rounded bg-white px-3 py-[6px] text-[12px] font-semibold shadow-sm border border-gray-200">
                <Image src="/images/bitcoin.png" alt="Bitcoin" width={50} height={16} />
              </div>
            }
            desc="PayPal is a trusted online payment platform that allows individuals and businesses to securely send and receive money electronically."
          />
        </div>
      </section>

      {/* MIDDLE: Shipping */}
      <section>
        <h2 className="text-[20px] font-semibold text-gray-900">Shipping</h2>
        <p className="mt-1 text-[13px] text-gray-500">Please choose a shipping company based on your region</p>

        <div className="mt-5 space-y-5">
          {/* AUSFF */}
          <ShipCard
            active={ship === "ausff"}
            onSelect={() => setShip("ausff")}
            title="AUSFF"
            badge={
              <div className="rounded bg-white px-3 py-[6px] text-[11px] shadow-sm border border-gray-200">
                <Image src="/images/ausff.png" alt="AUSFF" width={50} height={16} />
              </div>
            }
            meta={{
              time: "14-21 days",
              cost: "Free",
              insurance: { label: "Unavailable", color: "text-red-500" },
            }}
          />

          {/* RaceCouriers */}
          <ShipCard
            active={ship === "race"}
            onSelect={() => setShip("race")}
            title="RaceCouriers"
            badge={
              <div className="rounded bg-white px-3 py-[6px] text-[12px] font-semibold shadow-sm border border-gray-200">
                <Image src="/images/race.png" alt="RaceCouriers" width={50} height={16} />
              </div>
            }
            meta={{
              time: "14-21 days",
              cost: "$10",
              insurance: { label: "Available", color: "text-emerald-600" },
            }}
          />

          {/* TranscoCargo */}
          <ShipCard
            active={ship === "transco"}
            onSelect={() => setShip("transco")}
            title="TranscoCargo"
            badge={
              <div className="rounded bg-white px-3 py-[6px] text-[12px] font-semibold shadow-sm border border-gray-200">
                <Image src="/images/cargo.gif" alt="TranscoCargo" width={50} height={16} />
              </div>
            }
            meta={{
              time: "14-21 days",
              cost: "$12",
              insurance: { label: "Available", color: "text-emerald-600" },
            }}
          />
        </div>
      </section>

      {/* RIGHT: Order Summary (same style used elsewhere) */}
      <aside className="rounded-[8px] border border-gray-200 bg-[#E9E9E9] p-5 h-fit">
        <div className="text-[14px] font-semibold text-gray-900">Order Summary</div>

        <dl className="mt-4 space-y-3 text-[13px]">
          <div className="flex items-center justify-between">
            <dt className="text-gray-600">Price</dt>
            <dd className="text-gray-900">${price?.toFixed(2) ?? "0.00"}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-gray-600">Shipping</dt>
            <dd className="text-gray-900">$0</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-gray-600">Tax</dt>
            <dd className="text-gray-900">$0</dd>
          </div>

        <div className="flex items-center justify-between">
            <dt className="text-gray-600">Discount price</dt>
            <dd className="text-[11px] text-red-500">You must log in to use the discount code</dd>
          </div>

          <div className="flex items-center justify-between">
            <dt className="text-gray-600 flex items-center gap-2">
              <input
                type="checkbox"
                className="h-[14px] w-[14px] rounded border-gray-300"
                checked={gift}
                onChange={(e) => setGift(e.target.checked)}
              />
              <span>Pack in a Gift Box</span>
            </dt>
            <dd className="text-gray-900">${giftFee.toFixed(2)}</dd>
          </div>

          <div className="pt-2 border-t border-gray-200 flex items-center justify-between">
            <dt className="text-[13px] font-semibold text-gray-900">Total Price</dt>
            <dd className="text-[13px] font-semibold text-gray-900">${total?.toFixed(2) ?? "0.00"}</dd>
          </div>
        </dl>

        <button className="mt-4 h-11 w-full rounded-md bg-[#333] text-white text-[13px] font-medium">SHOP NOW</button>
      </aside>
    </div>
  );
}

/* ---------- small building blocks ---------- */
function RadioDot({ active }) {
  return (
    <span className={`grid place-items-center h-[18px] w-[18px] rounded-full border-2 ${active ? "border-[#4C6FFF]" : "border-gray-300"}`}>
      <span className={`h-[8px] w-[8px] rounded-full ${active ? "bg-[#4C6FFF]" : "bg-transparent"}`} />
    </span>
  );
}

function PaymentCard({ active, onSelect, title, badge, desc }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full rounded-lg border p-5 text-left transition ${
        active ? "border-[#4C6FFF] bg-[#F5F7FF]" : "border-gray-200 bg-[#F3F3F3]"
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <RadioDot active={active} />
          <div className="text-[16px] font-semibold text-gray-900">{title}</div>
        </div>
        {badge}
      </div>
      <p className="mt-3 max-w-[600px] text-[13px] leading-6 text-gray-600">{desc}</p>
    </button>
  );
}

function ShipCard({ active, onSelect, title, badge, meta }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full rounded-lg border p-5 text-left transition ${
        active ? "border-[#4C6FFF] bg-[#F5F7FF]" : "border-gray-200 bg-[#F3F3F3]"
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <RadioDot active={active} />
          <div className="text-[16px] font-semibold text-gray-900">{title}</div>
        </div>
        {badge}
      </div>

      <div className="mt-3 grid gap-[6px] text-[13px] text-gray-600">
        <div>
          <span className="text-gray-500">Delivery time:</span>&nbsp;{meta.time}
        </div>
        <div>
          <span className="text-gray-500">Shipping cost:</span>&nbsp;{meta.cost}
        </div>
        <div>
          <span className="text-gray-500">Insurance:</span>&nbsp;
          <span className={meta.insurance.color}>{meta.insurance.label}</span>
        </div>
      </div>
    </button>
  );
}

/* ----------------------- PRODUCT CONFIRMATION TAB (screenshot-accurate & wired) ----------------------- */
function ProductConfirmationTab({
  lines,
  payment,
  shipping,
  address,
  price = 0,
  gift = true,
  giftFee = 0,
}) {
  const total = (Number(price) + (gift ? Number(giftFee) : 0)).toFixed(2);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      {/* LEFT: Confirmation card */}
      <section className="rounded-md border border-gray-200 bg-[#F6F6F6]">
        <div className="p-5 md:p-6">
          <h3 className="text-[18px] md:text-[20px] font-semibold text-gray-900 mb-4">Confirmation</h3>

          <div className="rounded-md border border-gray-200 bg-white/0">
            {/* Shopping items */}
            <div className="px-4 md:px-5 py-4">
              <div className="text-[12px] text-gray-500 mb-3">Shopping items</div>

              <div className="space-y-4">
                {lines.map((l) => (
                  <div key={l.id} className="grid grid-cols-[56px_1fr_auto] items-center gap-4">
                    <div className="relative h-14 w-14 overflow-hidden rounded bg-gray-100 ring-1 ring-black/5">
                      <Image src={l.img} alt={l.title} fill className="object-cover" sizes="56px" />
                    </div>

                    <div className="leading-tight">
                      <div className="text-[13px] text-gray-900">{l.title}</div>
                      <div className="mt-[2px] text-[12px] text-gray-600">
                        Color:{" "}
                        <span
                          className="inline-block h-[10px] w-[10px] rounded-full align-middle"
                          style={{ background: l.color || "#000" }}
                        />
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-[12px] text-gray-800">${Number(l.price).toFixed(2)}</div>
                      <div className="text-[12px] text-gray-500">x{Number(l.qty) || 1}</div>
                      <div className="text-[12px] text-gray-800 mt-1">
                        ${(Number(l.price) * (Number(l.qty) || 1)).toFixed(2)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment method row */}
            <div className="border-t border-gray-200 px-4 md:px-5 py-4">
              <div className="text-[12px] text-gray-500 mb-2">Payment method</div>
              <div className="flex items-center justify-between">
                <div className="text-[13px] font-semibold text-gray-900">{payment?.name}</div>
                {payment?.badgeSrc && (
                  <div className="rounded bg-white px-3 py-[6px] shadow-sm border border-gray-200">
                    <Image src={payment.badgeSrc} alt={payment.name} width={60} height={18} />
                  </div>
                )}
              </div>
            </div>

            {/* Shipping company row */}
            <div className="border-t border-gray-200 px-4 md:px-5 py-4">
              <div className="text-[12px] text-gray-500 mb-2">Shipping company</div>
              <div className="flex items-center justify-between">
                <div className="text-[13px] font-semibold text-gray-900">{shipping?.name}</div>
                {shipping?.badgeSrc && (
                  <div className="rounded bg-white px-3 py-[6px] shadow-sm border border-gray-200">
                    <Image src={shipping.badgeSrc} alt={shipping.name} width={68} height={18} />
                  </div>
                )}
              </div>
            </div>

            {/* Address grid */}
            <div className="border-t border-gray-200 px-4 md:px-5 py-4">
              <div className="grid grid-cols-[120px_1fr] gap-y-3 text-[13px]">
                <div className="text-gray-500">Name</div>
                <div className="text-gray-800">{address?.name}</div>

                <div className="text-gray-500">Country</div>
                <div className="text-gray-800">{address?.country}</div>

                <div className="text-gray-500">Address</div>
                <div className="text-gray-800">{address?.line1}</div>

                <div className="text-gray-500">City</div>
                <div className="text-gray-800">{address?.city}</div>

                <div className="text-gray-500">Phone</div>
                <div className="text-gray-800">{address?.phone}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RIGHT: Order Summary */}
      <aside className="rounded-[8px] border border-gray-200 bg-[#E9E9E9] p-5 h-fit">
        <div className="text-[14px] font-semibold text-gray-900">Order Summary</div>

        <dl className="mt-4 space-y-3 text-[13px]">
          <div className="flex items-center justify-between">
            <dt className="text-gray-600">Price</dt>
            <dd className="text-gray-900">${Number(price).toFixed(2)}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-gray-600">Shipping</dt>
            <dd className="text-gray-900">$0</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-gray-600">Tax</dt>
            <dd className="text-gray-900">$0</dd>
          </div>

          <div className="flex items-center justify-between">
            <dt className="text-gray-600">Discount price</dt>
            <dd className="text-[11px] text-gray-800">$47.10</dd>
          </div>

          <div className="flex items-center justify-between">
            <dt className="text-gray-600 flex items-center gap-2">
              <input type="checkbox" className="h-[14px] w-[14px] rounded border-gray-300" checked={gift} readOnly />
              <span>Pack in a Gift Box</span>
            </dt>
            <dd className="text-gray-900">${Number(giftFee).toFixed(2)}</dd>
          </div>

          <div className="pt-2 border-t border-gray-200 flex items-center justify-between">
            <dt className="text-[13px] font-semibold text-gray-900">Total Price</dt>
            <dd className="text-[13px] font-semibold text-gray-900">${total}</dd>
          </div>
        </dl>

        <button className="mt-4 h-11 w-full rounded-md bg-[#333] text-white text-[13px] font-medium">SHOP NOW</button>
      </aside>
    </div>
  );
}
