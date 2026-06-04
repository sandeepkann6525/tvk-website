import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { CheckCircle2, Scale } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Field, FormSection, useSubmit, TN_DISTRICTS } from "@/components/form/Field";
import advocateHero from "@/assets/advocate-hero.jpg";

export const Route = createFileRoute("/register/advocate")({
  head: () => ({
    meta: [
      { title: "Advocate Member Registration — TVK 2026" },
      { name: "description", content: "Register as an Advocate Member of Tamilaga Vettri Kazhagam (TVK)." },
    ],
  }),
  component: AdvocateRegister,
});

function AdvocateRegister() {
  const { status, onSubmit } = useSubmit();
  return (
    <div className="min-h-screen bg-muted/30">
      <SiteHeader />

      <section className="relative overflow-hidden py-24 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${advocateHero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-tvk-ink/95 via-tvk-ink/75 to-tvk-ink/40" />
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-tvk-yellow/20 blur-3xl" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-7xl px-4"
        >
          <div className="flex items-center gap-3 text-tvk-yellow">
            <Scale size={20} />
            <span className="text-xs font-bold uppercase tracking-widest">Advocate Track</span>
          </div>
          <h1 className="mt-3 font-display text-5xl md:text-6xl">Advocate Member Registration</h1>
          <p className="mt-3 max-w-2xl text-white/90">
            Join the TVK legal network. Defend the people, shape the policy, build the verdict of 2026.
          </p>
        </motion.div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-12">
        {status && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-6 flex items-start gap-3 rounded-xl p-5 ${status.ok ? "border border-primary/30 bg-primary/5" : "border border-destructive/30 bg-destructive/5"}`}
          >
            <CheckCircle2 className={status.ok ? "text-primary" : "text-destructive"} />
            <div>
              <div className="font-semibold">{status.msg}</div>
              {status.id && (
                <div className="mt-1 text-sm">
                  Membership Number: <span className="font-mono font-bold text-primary">{status.id}</span>
                </div>
              )}
            </div>
          </motion.div>
        )}

        <form className="space-y-6" onSubmit={(e) => onSubmit(e, "TVK-ADV")}>
          <FormSection title="Personal Information">
            <Field label="Full Name" name="name" required />
            <Field label="Father's Name" name="father" required />
            <Field label="Date of Birth" name="dob" type="date" required />
            <Field label="Gender" name="gender" as="select" options={["Male", "Female", "Other"]} required />
            <Field label="Mobile Number" name="mobile" type="tel" pattern="\d{10}" placeholder="10-digit mobile" required />
            <Field label="Email Address" name="email" type="email" required />
          </FormSection>

          <FormSection title="Address Information">
            <Field label="Address" name="address" required />
            <Field label="District" name="district" as="select" options={TN_DISTRICTS} required />
            <Field label="Constituency" name="constituency" required />
            <Field label="State" name="state" required placeholder="Tamil Nadu" />
            <Field label="Pincode" name="pincode" pattern="\d{6}" required />
          </FormSection>

          <FormSection title="Professional Details">
            <Field label="Bar Council Registration Number" name="bar" required />
            <Field label="Enrollment Date" name="enrollment" type="date" required />
            <Field label="Practice Experience (years)" name="experience" type="number" required />
            <Field label="Specialization" name="spec" as="select" options={["Civil", "Criminal", "Constitutional", "Corporate", "Family", "Other"]} required />
          </FormSection>

          <FormSection title="Identity & PAN Details">
            <Field label="PAN Card Number" name="pan" pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}" placeholder="ABCDE1234F" maxLength={10} uppercase required />
            <Field label="Name as per PAN" name="panName" required />
            <Field label="Aadhaar Number" name="aadhaarNo" pattern="\d{12}" placeholder="12-digit Aadhaar" maxLength={12} required />
          </FormSection>

          <FormSection title="Document Uploads">
            <Field label="Aadhaar Card" name="aadhaar" type="file" required />
            <Field label="PAN Card" name="panDoc" type="file" required />
            <Field label="Bar Council Certificate" name="barCert" type="file" required />
            <Field label="Advocate ID Card" name="advId" type="file" required />
            <Field label="Profile Photo" name="photo" type="file" required />
          </FormSection>


          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-5">
            <p className="text-xs text-muted-foreground">
              By submitting, you agree to TVK's Privacy Policy and Terms.
            </p>
            <div className="flex gap-3">
              <Link to="/" className="rounded-md border border-input px-5 py-2.5 text-sm font-semibold hover:bg-muted">
                Cancel
              </Link>
              <button type="submit" className="rounded-md bg-primary px-6 py-2.5 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-card hover:bg-tvk-red-dark">
                Submit Registration
              </button>
            </div>
          </div>
        </form>
      </main>

      <SiteFooter />
    </div>
  );
}
