"use client";

import { useMemo, useState } from "react";
import { Trash2 } from "lucide-react";
import { deleteInquiryById, patchInquiry, type CmsStoreResponse } from "@/lib/cms/cms-client";
import { emitCmsRefresh } from "@/components/admin/AdminShell";
import { useCmsStore } from "@/components/admin/useCmsStore";
import {
  AdminButton,
  AdminCard,
  AdminSelect,
  AdminTextarea,
  AdminToast,
} from "@/components/admin/ui";
import type { Inquiry, InquiryIntent, InquiryStatus } from "@/lib/cms/types";

export default function AdminInquiriesPage() {
  const { data, loading, reload } = useCmsStore();
  if (loading || !data) {
    return <p className="text-sm text-tekst-pomocniczy">Ładowanie…</p>;
  }
  const storeKey = `${data.settings.updated_at}:${data.inquiries.length}`;
  return <AdminInquiriesEditor key={storeKey} data={data} reload={reload} />;
}

function AdminInquiriesEditor({
  data,
  reload,
}: {
  data: CmsStoreResponse;
  reload: () => Promise<void>;
}) {
  const [items, setItems] = useState(() => [...data.inquiries]);
  const [statusFilter, setStatusFilter] = useState<"all" | InquiryStatus>("all");
  const [intentFilter, setIntentFilter] = useState<"all" | InquiryIntent>("all");
  const [selectedId, setSelectedId] = useState<string | null>(
    () => data.inquiries[0]?.id ?? null,
  );
  const [toast, setToast] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      items.filter((i) => {
        if (statusFilter !== "all" && i.status !== statusFilter) return false;
        if (intentFilter !== "all" && i.intent !== intentFilter) return false;
        return true;
      }),
    [items, statusFilter, intentFilter],
  );

  const selected = items.find((i) => i.id === selectedId) ?? null;

  async function update(id: string, patch: Partial<Pick<Inquiry, "status" | "private_note">>) {
    const inquiry = await patchInquiry(id, patch);
    setItems((list) => list.map((i) => (i.id === id ? inquiry : i)));
    emitCmsRefresh();
    setToast("Zaktualizowano.");
  }

  async function remove(id: string) {
    if (!confirm("Usunąć zapytanie?")) return;
    await deleteInquiryById(id);
    setItems((list) => list.filter((i) => i.id !== id));
    if (selectedId === id) setSelectedId(null);
    emitCmsRefresh();
    await reload();
  }

  return (
    <div className="space-y-6">
      {toast ? <AdminToast message={toast} tone="ok" /> : null}

      <div className="flex flex-wrap gap-2">
        <AdminSelect
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
          className="!w-auto"
        >
          <option value="all">Wszystkie statusy</option>
          <option value="new">Nowe</option>
          <option value="in_progress">W trakcie</option>
          <option value="closed">Zamknięte</option>
        </AdminSelect>
        <AdminSelect
          value={intentFilter}
          onChange={(e) => setIntentFilter(e.target.value as typeof intentFilter)}
          className="!w-auto"
        >
          <option value="all">Wszystkie typy</option>
          <option value="booking">Booking</option>
          <option value="workshops">Warsztaty</option>
          <option value="media">Media</option>
          <option value="collaboration">Współpraca</option>
        </AdminSelect>
      </div>

      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <AdminCard className="!p-3 max-h-[70vh] overflow-y-auto">
          <ul className="space-y-1">
            {filtered.map((i) => (
              <li key={i.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(i.id)}
                  className={`w-full rounded-lg px-3 py-2 text-left text-sm ${
                    selectedId === i.id ? "bg-powierzchnia-ciepla text-czerwony" : "hover:bg-powierzchnia-ciepla/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium">{i.sender_name}</span>
                    {i.status === "new" ? (
                      <span className="rounded-full bg-czerwony px-1.5 py-0.5 font-mono text-[9px] text-white">
                        NOWE
                      </span>
                    ) : null}
                  </div>
                  <div className="text-xs text-tekst-pomocniczy">
                    {i.intent} · {new Date(i.created_at).toLocaleString("pl-PL")}
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </AdminCard>

        {selected ? (
          <AdminCard title="Szczegóły zapytania">
            <dl className="space-y-2 text-sm">
              <div>
                <dt className="font-mono text-[10px] uppercase text-tekst-pomocniczy">Od</dt>
                <dd>
                  {selected.sender_name} &lt;{selected.sender_email}&gt;
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase text-tekst-pomocniczy">Projekt / termin</dt>
                <dd>
                  {selected.project_name || "—"} · {selected.city_date || "—"}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase text-tekst-pomocniczy">Wiadomość</dt>
                <dd className="whitespace-pre-wrap rounded-lg bg-powierzchnia-ciepla p-3">{selected.message}</dd>
              </div>
            </dl>

            <div className="mt-4">
              <label className="font-mono text-[10px] uppercase text-tekst-pomocniczy">Status</label>
              <AdminSelect
                className="mt-1"
                value={selected.status}
                onChange={(e) => void update(selected.id, { status: e.target.value as InquiryStatus })}
              >
                <option value="new">Nowe</option>
                <option value="in_progress">W trakcie</option>
                <option value="closed">Zamknięte</option>
              </AdminSelect>
            </div>

            <div className="mt-4">
              <label className="font-mono text-[10px] uppercase text-tekst-pomocniczy">Notatka prywatna</label>
              <AdminTextarea
                className="mt-1"
                value={selected.private_note}
                onChange={(e) =>
                  setItems((list) =>
                    list.map((i) =>
                      i.id === selected.id ? { ...i, private_note: e.target.value } : i,
                    ),
                  )
                }
                onBlur={(e) => void update(selected.id, { private_note: e.target.value })}
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={`mailto:${selected.sender_email}?subject=${encodeURIComponent(`Re: ${selected.intent} — Dominik Kisiel`)}`}
                className="inline-flex rounded-lg bg-czerwony px-4 py-2 text-sm text-white hover:bg-[var(--czerwony-hover)]"
              >
                Odpowiedz mailem
              </a>
              <AdminButton variant="danger" onClick={() => void remove(selected.id)}>
                <Trash2 className="mr-1 inline h-4 w-4" /> Usuń
              </AdminButton>
            </div>
          </AdminCard>
        ) : (
          <AdminCard>
            <p className="text-sm text-tekst-pomocniczy">Wybierz zapytanie.</p>
          </AdminCard>
        )}
      </div>
    </div>
  );
}
