import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  AudioLines,
  FileText,
  Lock,
  Mic,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react";

function Frame({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-md px-5 py-16 sm:py-24">
      <div className="rounded-3xl border border-line bg-white/80 p-7 shadow-[0_30px_80px_-60px_rgba(12,13,12,0.6)] sm:p-9">
        <Image
          src="/assets/images/brand/smean-mark.png"
          alt="Smean"
          width={44}
          height={44}
          className="h-11 w-11 rounded-xl"
        />
        <h1 className="mt-6 text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">{subtitle}</p>
        <div className="mt-6">{children}</div>
      </div>
      <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-xs text-muted">
        <Lock className="h-3 w-3" strokeWidth={2} />
        Demo shell only. No account is created and nothing is uploaded.
      </p>
      {footer}
    </div>
  );
}

function Field({
  label,
  type = "text",
  placeholder,
}: {
  label: string;
  type?: string;
  placeholder: string;
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-ink-2">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        disabled
        className="mt-1.5 w-full rounded-xl border border-line bg-cream/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70"
      />
    </label>
  );
}

export function LoginShell() {
  return (
    <Frame
      title="Log in to Smean"
      subtitle="Pick up where your last recording left off."
      footer={
        <p className="mt-6 text-center text-sm text-muted">
          New here?{" "}
          <Link href="/signup/" className="font-medium text-teal hover:underline">
            Create an account
          </Link>
        </p>
      }
    >
      <div className="space-y-3">
        <Field label="Email" type="email" placeholder="you@example.com" />
        <Field label="Password" type="password" placeholder="••••••••" />
        <button
          type="button"
          disabled
          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-medium text-white opacity-80"
        >
          Continue
          <ArrowRight className="h-4 w-4" strokeWidth={2} />
        </button>
      </div>
    </Frame>
  );
}

export function SignupShell() {
  return (
    <Frame
      title="Create your account"
      subtitle="Your first 15 minutes are free. No card, no timer."
      footer={
        <p className="mt-6 text-center text-sm text-muted">
          Already have an account?{" "}
          <Link href="/login/" className="font-medium text-teal hover:underline">
            Log in
          </Link>
        </p>
      }
    >
      <div className="space-y-3">
        <Field label="Name" placeholder="Sokha Chan" />
        <Field label="Email" type="email" placeholder="you@example.com" />
        <Field label="Password" type="password" placeholder="At least 8 characters" />
        <button
          type="button"
          disabled
          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-medium text-white opacity-80"
        >
          Start free
          <Sparkles className="h-4 w-4" strokeWidth={2} />
        </button>
      </div>
    </Frame>
  );
}

export function DashboardShell() {
  const recents = [
    { title: "Monday team sync", meta: "24 min · Khmer · Summary ready", icon: FileText },
    { title: "Field interview — Battambang", meta: "41 min · Khmer · Transcript ready", icon: AudioLines },
    { title: "Product review", meta: "18 min · English + Khmer", icon: Mic },
  ];
  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">
            Dashboard
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Welcome back</h1>
        </div>
        <button
          type="button"
          disabled
          className="inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-medium text-white opacity-90"
        >
          <Mic className="h-4 w-4" strokeWidth={2} />
          New recording
        </button>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {[
          { label: "Minutes left", value: "15", icon: Sparkles },
          { label: "Recordings", value: "0", icon: AudioLines },
          { label: "Shared with team", value: "0", icon: ShieldCheck },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-line bg-white/70 p-5">
            <s.icon className="h-5 w-5 text-teal" strokeWidth={1.8} />
            <p className="mt-3 text-2xl font-semibold tracking-tight">{s.value}</p>
            <p className="text-xs text-muted">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <div className="rounded-2xl border border-line bg-white/70 p-5">
          <p className="text-sm font-semibold">Recent</p>
          <ul className="mt-3 divide-y divide-line">
            {recents.map((r) => (
              <li key={r.title} className="flex items-start gap-3 py-3">
                <span className="mt-0.5 rounded-lg border border-line bg-cream/60 p-2">
                  <r.icon className="h-4 w-4 text-teal" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-sm font-medium">{r.title}</p>
                  <p className="text-xs text-muted">{r.meta}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted">Sample data in a static demo.</p>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-teal/30 bg-teal-soft/50 p-5">
          <div>
            <p className="text-sm font-semibold">Minutes never expire</p>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Top up when you need it. Pay with ABA KHQR.
            </p>
          </div>
          <Link
            href="/pricing/"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-teal hover:underline"
          >
            See plans
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function PlaygroundShell() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">
        Playground
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
        Try Khmer speech to text
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
        Drop a short clip or paste text. This static clone shows the flow, not a
        live model.
      </p>

      <div className="mt-8 rounded-2xl border border-dashed border-line bg-white/60 p-6">
        <div className="flex flex-col items-center justify-center rounded-xl border border-line bg-cream/50 px-6 py-12 text-center">
          <Upload className="h-7 w-7 text-teal" strokeWidth={1.8} />
          <p className="mt-3 text-sm font-medium">Drop an audio or video file</p>
          <p className="mt-1 text-xs text-muted">MP3, WAV, M4A, MP4 — up to 2 hours</p>
          <button
            type="button"
            disabled
            className="mt-4 rounded-full border border-ink/15 bg-white px-4 py-2 text-xs font-medium opacity-80"
          >
            Choose file
          </button>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-line bg-white/70 p-5">
        <label className="block">
          <span className="text-xs font-medium text-ink-2">Or paste text</span>
          <textarea
            disabled
            rows={4}
            placeholder="សួស្តី! សូមស្វាគមន៍មកកាន់ Smean…"
            className="mt-1.5 w-full resize-none rounded-xl border border-line bg-cream/60 px-3.5 py-3 text-sm placeholder:text-muted/70"
          />
        </label>
        <button
          type="button"
          disabled
          className="mt-3 inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-medium text-white opacity-80"
        >
          Transcribe (demo)
          <Sparkles className="h-4 w-4" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
