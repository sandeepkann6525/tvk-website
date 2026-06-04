import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { S as SiteHeader, a as SiteFooter } from "./SiteFooter-BsnC-eM0.mjs";
import { u as useSubmit, F as FormSection, a as Field, T as TN_DISTRICTS } from "./Field-q8DTtDyh.mjs";
import { a as advocateHero } from "./advocate-hero-C_aH8kjh.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { f as Scale, b as CircleCheck } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "./logo-DCF6D-9E.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function AdvocateRegister() {
  const {
    status,
    onSubmit
  } = useSubmit();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-muted/30", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden py-24 text-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-cover bg-center", style: {
        backgroundImage: `url(${advocateHero})`
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-tvk-ink/95 via-tvk-ink/75 to-tvk-ink/40" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -right-20 -top-20 h-72 w-72 rounded-full bg-tvk-yellow/20 blur-3xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 30
      }, animate: {
        opacity: 1,
        y: 0
      }, transition: {
        duration: 0.8
      }, className: "relative mx-auto max-w-7xl px-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-tvk-yellow", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Scale, { size: 20 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold uppercase tracking-widest", children: "Advocate Track" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-3 font-display text-5xl md:text-6xl", children: "Advocate Member Registration" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 max-w-2xl text-white/90", children: "Join the TVK legal network. Defend the people, shape the policy, build the verdict of 2026." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto max-w-5xl px-4 py-12", children: [
      status && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: -10
      }, animate: {
        opacity: 1,
        y: 0
      }, className: `mb-6 flex items-start gap-3 rounded-xl p-5 ${status.ok ? "border border-primary/30 bg-primary/5" : "border border-destructive/30 bg-destructive/5"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: status.ok ? "text-primary" : "text-destructive" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: status.msg }),
          status.id && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 text-sm", children: [
            "Membership Number: ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-primary", children: status.id })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "space-y-6", onSubmit: (e) => onSubmit(e, "TVK-ADV"), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(FormSection, { title: "Personal Information", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Full Name", name: "name", required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Father's Name", name: "father", required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Date of Birth", name: "dob", type: "date", required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Gender", name: "gender", as: "select", options: ["Male", "Female", "Other"], required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Mobile Number", name: "mobile", type: "tel", pattern: "\\d{10}", placeholder: "10-digit mobile", required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Email Address", name: "email", type: "email", required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(FormSection, { title: "Address Information", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Address", name: "address", required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "District", name: "district", as: "select", options: TN_DISTRICTS, required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Constituency", name: "constituency", required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "State", name: "state", required: true, placeholder: "Tamil Nadu" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Pincode", name: "pincode", pattern: "\\d{6}", required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(FormSection, { title: "Professional Details", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Bar Council Registration Number", name: "bar", required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Enrollment Date", name: "enrollment", type: "date", required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Practice Experience (years)", name: "experience", type: "number", required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Specialization", name: "spec", as: "select", options: ["Civil", "Criminal", "Constitutional", "Corporate", "Family", "Other"], required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(FormSection, { title: "Identity & PAN Details", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "PAN Card Number", name: "pan", pattern: "[A-Z]{5}[0-9]{4}[A-Z]{1}", placeholder: "ABCDE1234F", maxLength: 10, uppercase: true, required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Name as per PAN", name: "panName", required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Aadhaar Number", name: "aadhaarNo", pattern: "\\d{12}", placeholder: "12-digit Aadhaar", maxLength: 12, required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(FormSection, { title: "Document Uploads", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Aadhaar Card", name: "aadhaar", type: "file", required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "PAN Card", name: "panDoc", type: "file", required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Bar Council Certificate", name: "barCert", type: "file", required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Advocate ID Card", name: "advId", type: "file", required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Profile Photo", name: "photo", type: "file", required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "By submitting, you agree to TVK's Privacy Policy and Terms." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "rounded-md border border-input px-5 py-2.5 text-sm font-semibold hover:bg-muted", children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "rounded-md bg-primary px-6 py-2.5 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-card hover:bg-tvk-red-dark", children: "Submit Registration" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
  ] });
}
export {
  AdvocateRegister as component
};
