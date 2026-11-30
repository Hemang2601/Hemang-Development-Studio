import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FileCheck2,
  Layers,
  Lock,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

export function ProjectMockup({
  type,
  large = false,
}: {
  type: ProjectItem["mockupType"];
  large?: boolean;
}) {
  const heightClass = large ? "min-h-[340px] sm:min-h-[420px]" : "min-h-[250px]";

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-[#F8FAFC] via-white to-blue-50/45 p-4 sm:p-5 ${heightClass}`}
    >
      {/* Primary Browser Frame */}
      <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_18px_42px_-16px_rgba(15,23,42,0.12)] transition-transform duration-300 group-hover:scale-[1.01]">
        {/* Browser Chrome */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-[#F8FAFC] px-3.5 py-2">
          <div className="flex shrink-0 items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          </div>
          <div className="flex min-w-0 items-center gap-1.5 truncate rounded-md border border-slate-200 bg-white px-2.5 py-0.5 text-[10px] font-mono text-[#475569]">
            <Lock className="h-2.5 w-2.5 shrink-0 text-emerald-600" />
            <span className="truncate">
              {type === "trustdoc" && "app.trustdoc.portal/verification-queue"}
              {type === "nexus-saas" && "workspace.cloudledger.app/overview"}
              {type === "meridian-commerce" && "meridian.commerce/b2b-catalog"}
              {type === "pulse-ops" && "ops.flowbridge.io/automation"}
              {type === "vertex-portal" && "hub.vertexclient.com/milestones"}
            </span>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-[9.5px] font-bold text-[#1D4ED8]">
            <Smartphone className="h-2.5 w-2.5" />
            Responsive
          </span>
        </div>

        {/* Mockup Body per Project */}
        <div className="flex-1 p-3.5 sm:p-5">
          {type === "trustdoc" && (
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F2D6B] to-[#1D4ED8] text-white shadow-xs">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-extrabold text-[#0F172A]">
                      TrustDoc Verification Desk
                    </p>
                    <p className="text-[10px] text-[#475569]">
                      Document Intake · Reviewer Audit Trail
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                  Schema Validated
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Intake Queue", val: "Structured", tone: "bg-blue-50 text-[#1D4ED8]" },
                  { label: "Review State", val: "Role-Gated", tone: "bg-sky-50 text-[#0284C7]" },
                  { label: "Audit Log", val: "Timestamped", tone: "bg-emerald-50 text-emerald-700" },
                ].map((box) => (
                  <div
                    key={box.label}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-2.5"
                  >
                    <p className="truncate text-[9px] font-semibold uppercase tracking-wider text-[#475569]">
                      {box.label}
                    </p>
                    <span
                      className={`mt-1 inline-block rounded-md px-1.5 py-0.5 text-[10px] font-bold ${box.tone}`}
                    >
                      {box.val}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                {[
                  {
                    title: "Vendor Compliance Packet",
                    meta: "Zod Validated · Reviewer Signed",
                    status: "Verified",
                    icon: CheckCircle2,
                    color: "text-emerald-600",
                    pill: "bg-emerald-50 text-emerald-700",
                  },
                  {
                    title: "Entity Registration Record",
                    meta: "Pending Secondary Verification",
                    status: "In Review",
                    icon: Clock,
                    color: "text-[#1D4ED8]",
                    pill: "bg-blue-50 text-[#1D4ED8]",
                  },
                  {
                    title: "Authorized Signatory Form",
                    meta: "Audit Trail Attached",
                    status: "Logged",
                    icon: FileCheck2,
                    color: "text-[#0284C7]",
                    pill: "bg-sky-50 text-[#0284C7]",
                  },
                ].map((row) => {
                  const Icon = row.icon;
                  return (
                    <div
                      key={row.title}
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-2xs"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <Icon className={`h-4 w-4 shrink-0 ${row.color}`} />
                        <div className="min-w-0">
                          <p className="truncate text-[11px] font-bold text-[#0F172A]">
                            {row.title}
                          </p>
                          <p className="truncate text-[9.5px] text-[#475569]">
                            {row.meta}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[9.5px] font-bold ${row.pill}`}
                      >
                        {row.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {type === "nexus-saas" && (
            <div className="grid grid-cols-12 gap-3 h-full">
              <div className="col-span-4 space-y-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-2.5">
                <div className="flex items-center gap-1.5 pb-1 text-[10px] font-extrabold text-[#0F172A]">
                  <Layers className="h-3.5 w-3.5 text-[#1D4ED8]" />
                  <span>Workspaces</span>
                </div>
                {["Overview", "Team Roles", "Client Ledger", "API Keys", "Settings"].map(
                  (nav, idx) => (
                    <div
                      key={nav}
                      className={`truncate rounded-lg px-2 py-1 text-[10px] font-semibold ${
                        idx === 0
                          ? "bg-[#1D4ED8] text-white shadow-2xs"
                          : "bg-white text-[#475569]"
                      }`}
                    >
                      {nav}
                    </div>
                  )
                )}
              </div>
              <div className="col-span-8 space-y-2.5 min-w-0">
                <div className="flex items-center justify-between rounded-xl border border-blue-200 bg-blue-50/70 px-3 py-2">
                  <span className="truncate text-[11px] font-bold text-[#0F172A]">
                    Multi-Tenant Control
                  </span>
                  <span className="shrink-0 rounded-md border border-blue-200 bg-white px-2 py-0.5 text-[9.5px] font-bold text-[#1D4ED8]">
                    RBAC Ready
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl border border-slate-200 bg-white p-2.5">
                    <p className="text-[9.5px] font-bold text-[#475569]">
                      Module Health
                    </p>
                    <div className="mt-2 flex items-end gap-1 h-14">
                      {[45, 68, 56, 84, 74, 94].map((h, i) => (
                        <div
                          key={i}
                          style={{ height: `${h}%` }}
                          className="flex-1 rounded-t bg-gradient-to-t from-[#0F2D6B] to-[#1D4ED8]"
                        />
                      ))}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-2.5 space-y-2">
                    <p className="text-[9.5px] font-bold text-[#475569]">
                      Schema Sync
                    </p>
                    <div className="h-2 w-full rounded bg-blue-100" />
                    <div className="h-2 w-4/5 rounded bg-sky-100" />
                    <div className="h-2 w-3/5 rounded bg-emerald-100" />
                    <span className="inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold text-[#334155]">
                      MySQL Normalized
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {type === "meridian-commerce" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="text-xs font-extrabold text-[#0F172A]">
                  B2B Catalog &amp; Quote Builder
                </span>
                <span className="rounded-lg bg-gradient-to-r from-[#0F2D6B] to-[#1D4ED8] px-2.5 py-1 text-[10px] font-bold text-white">
                  Request Quote
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {["Industrial Series", "Modular Units", "Accessory Kits"].map(
                  (item, idx) => (
                    <div
                      key={item}
                      className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-2.5 space-y-2"
                    >
                      <div
                        className={`h-14 rounded-lg ${
                          idx === 0
                            ? "bg-gradient-to-br from-blue-100 to-blue-50"
                            : idx === 1
                              ? "bg-gradient-to-br from-sky-100 to-blue-50"
                              : "bg-gradient-to-br from-slate-200 to-slate-100"
                        }`}
                      />
                      <p className="truncate text-[10px] font-bold text-[#0F172A]">
                        {item}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] text-[#475569]">Specs</span>
                        <ArrowUpRight className="h-3 w-3 text-[#1D4ED8]" />
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          )}

          {type === "pulse-ops" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#0F172A]">
                  Automated Workflow Pipeline
                </span>
                <span className="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-[10px] font-bold text-[#0284C7]">
                  REST Triggered
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { stage: "Intake", items: ["Form Validated", "Assigned"] },
                  { stage: "Approval", items: ["Manager Sign-Off", "Verified"] },
                  { stage: "Dispatch", items: ["Email Notified", "Logged"] },
                ].map((col) => (
                  <div
                    key={col.stage}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-2.5 space-y-1.5"
                  >
                    <p className="text-[10px] font-extrabold text-[#0F172A]">
                      {col.stage}
                    </p>
                    {col.items.map((card) => (
                      <div
                        key={card}
                        className="truncate rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[9.5px] font-semibold text-[#334155]"
                      >
                        {card}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}

          {type === "vertex-portal" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#0F172A]">
                  Client Milestone Tracker
                </span>
                <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold text-[#1D4ED8]">
                  Phase Delivery
                </span>
              </div>
              <div className="space-y-2">
                {[
                  { phase: "01 Architecture & Data Schema", state: "Approved" },
                  { phase: "02 Figma UI Prototype Review", state: "Approved" },
                  { phase: "03 Full-Stack Release Candidate", state: "In Review" },
                ].map((m, i) => (
                  <div
                    key={m.phase}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2"
                  >
                    <span className="truncate text-[10.5px] font-semibold text-[#0F172A]">
                      {m.phase}
                    </span>
                    <span
                      className={`shrink-0 rounded-md px-2 py-0.5 text-[9.5px] font-bold ${
                        i < 2
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-blue-50 text-[#1D4ED8]"
                      }`}
                    >
                      {m.state}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
