'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Database,
  Download,
  Edit3,
  ExternalLink,
  HardDrive,
  LogOut,
  MessageCircle,
  Phone,
  Plus,
  Star,
  Trash2,
} from 'lucide-react';
import { StatusBadge } from '@/components/properties/StatusBadge';
import type { StorageBudgetStatus } from '@/lib/media-seo';
import { buildWhatsAppUrl, formatKesPrice } from '@/lib/whatsapp';
import {
  PROPERTY_STATUS_LABELS,
  type ClientLead,
  type LeadSource,
  type Property,
  type PropertyStatus,
} from '@/types/property';
import { AdminPropertyForm } from './AdminPropertyForm';

const LEAD_SOURCE_LABELS: Record<LeadSource, string> = {
  chat_agent: 'AI Chat Agent',
  viewing_form: 'Site Viewing',
  management_form: 'Property Management',
  consultation_form: 'Consultation',
  contact_form: 'Contact Form',
};

export interface AdminDashboardProps {
  initialProperties: Property[];
  initialLeads: ClientLead[];
  initialStorageBudget: StorageBudgetStatus;
  databaseConfigured: boolean;
}

function escapeCsvCell(value: unknown): string {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function AdminDashboard({
  initialProperties,
  initialLeads,
  initialStorageBudget,
  databaseConfigured,
}: AdminDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'listings' | 'leads'>('listings');
  const [properties, setProperties] = useState<Property[]>(initialProperties);
  const [leads, setLeads] = useState<ClientLead[]>(initialLeads);
  const [storageBudget, setStorageBudget] = useState<StorageBudgetStatus>(
    initialStorageBudget
  );

  const [leadSourceFilter, setLeadSourceFilter] = useState<LeadSource | 'ALL'>('ALL');
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [actionMessage, setActionMessage] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [initializingDb, setInitializingDb] = useState(false);

  const refreshAdminData = async () => {
    const [propRes, leadsRes] = await Promise.all([
      fetch('/api/admin/properties'),
      fetch('/api/admin/leads'),
    ]);

    if (propRes.ok) {
      const propData = (await propRes.json()) as {
        properties?: Property[];
        storageBudget?: StorageBudgetStatus;
      };
      if (propData.properties) setProperties(propData.properties);
      if (propData.storageBudget) setStorageBudget(propData.storageBudget);
    }

    if (leadsRes.ok) {
      const leadData = (await leadsRes.json()) as { leads?: ClientLead[] };
      if (leadData.leads) setLeads(leadData.leads);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth/logout', { method: 'POST' });
    router.refresh();
  };

  const handleInitAndSeedDb = async () => {
    setInitializingDb(true);
    setActionError(null);
    setActionMessage(null);
    try {
      const res = await fetch('/api/admin/db/init', { method: 'POST' });
      const data = (await res.json()) as {
        error?: string;
        seeded?: { inserted: number; skipped: number };
      };
      if (!res.ok) {
        throw new Error(data.error || 'Failed to initialize database.');
      }
      await refreshAdminData();
      setActionMessage(
        `Neon PostgreSQL schema verified. Seeded ${data.seeded?.inserted ?? 0} sample listings (${data.seeded?.skipped ?? 0} already present).`
      );
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : 'Database initialization failed.'
      );
    } finally {
      setInitializingDb(false);
    }
  };

  const handleQuickPatch = async (
    propertyId: string,
    patch: { status?: PropertyStatus; isFeatured?: boolean }
  ) => {
    setBusyId(propertyId);
    setActionError(null);
    setActionMessage(null);

    try {
      const res = await fetch(`/api/admin/properties/${propertyId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      const data = (await res.json()) as { property?: Property; error?: string };
      if (!res.ok || !data.property) {
        throw new Error(data.error || 'Failed to update listing.');
      }

      setProperties((prev) =>
        prev.map((item) => (item.id === propertyId ? data.property! : item))
      );
      setActionMessage(`Updated "${data.property.title}".`);
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : 'Unable to update listing.'
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (propertyId: string) => {
    setBusyId(propertyId);
    setActionError(null);
    setActionMessage(null);

    try {
      const res = await fetch(`/api/admin/properties/${propertyId}`, {
        method: 'DELETE',
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Failed to delete listing.');
      }

      setConfirmDeleteId(null);
      await refreshAdminData();
      setActionMessage('Listing deleted.');
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : 'Unable to delete listing.'
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleSavedProperty = async (saved: Property) => {
    setIsCreating(false);
    setEditingProperty(null);
    await refreshAdminData();
    setActionMessage(`Saved "${saved.title}".`);
  };

  const filteredLeads = useMemo(() => {
    if (leadSourceFilter === 'ALL') return leads;
    return leads.filter((lead) => lead.source === leadSourceFilter);
  }, [leads, leadSourceFilter]);

  const exportLeadsCsv = () => {
    const headers = [
      'Created At',
      'Source',
      'Full Name',
      'Phone',
      'Email',
      'Intent',
      'Property',
      'Location',
      'Budget Range',
      'Timeline',
      'Preferred Date',
      'Preferred Time',
      'Viewing Mode',
      'Unit Count',
      'Occupancy',
      'Notes',
    ];

    const rows = filteredLeads.map((lead) => [
      lead.createdAt,
      LEAD_SOURCE_LABELS[lead.source],
      lead.fullName,
      lead.phone,
      lead.email ?? '',
      lead.intent,
      lead.propertyTitle ?? '',
      lead.preferredLocation ?? '',
      lead.budgetRange ?? '',
      lead.timeline ?? '',
      lead.preferredDate ?? '',
      lead.preferredTime ?? '',
      lead.viewingMode ?? '',
      lead.unitCount ?? '',
      lead.occupancyStatus ?? '',
      lead.notes ?? '',
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCsvCell).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `apogee-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const budgetBarColor =
    storageBudget.warningLevel === 'exceeded' ||
    storageBudget.warningLevel === 'critical'
      ? 'bg-red-700'
      : storageBudget.warningLevel === 'warning'
        ? 'bg-amber-600'
        : 'bg-emerald-700';

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#0a0a0a]">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
          <div>
            <p className="font-display text-[10px] uppercase tracking-[0.25em] text-zinc-500">
              Internal Portal
            </p>
            <h1 className="font-serif text-2xl font-normal text-[#0a0a0a]">
              Apogee Realty Homes Admin
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {databaseConfigured && (
              <button
                type="button"
                onClick={handleInitAndSeedDb}
                disabled={initializingDb}
                className="inline-flex items-center gap-2 border border-zinc-300 bg-[#F9F8F6] px-4 py-2 font-display text-[11px] uppercase tracking-[0.16em] text-[#0a0a0a] hover:border-[#0a0a0a] disabled:opacity-50"
              >
                <Database className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {initializingDb ? 'Syncing DB...' : 'Init / Seed Neon DB'}
                </span>
              </button>
            )}

            <Link
              href="/properties"
              className="inline-flex items-center gap-1.5 border border-zinc-300 px-4 py-2 font-display text-[11px] uppercase tracking-[0.16em] text-[#0a0a0a] hover:border-[#0a0a0a]"
            >
              <span>View Catalog</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 bg-[#0a0a0a] px-4 py-2 font-display text-[11px] uppercase tracking-[0.16em] text-white hover:bg-zinc-800"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] space-y-8 px-5 py-8 sm:px-8 lg:px-12">
        {!databaseConfigured && (
          <div
            role="alert"
            className="border border-amber-700/30 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950"
          >
            <strong>Database not connected:</strong> <code>DATABASE_URL</code> is not set
            in your environment. Read previews show sample listings, while creating,
            editing, deleting listings, and storing leads require a Neon PostgreSQL
            connection string.
          </div>
        )}

        {/* Storage Budget & Stats Strip */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="border border-zinc-200 bg-white p-5 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <HardDrive className="h-4 w-4 text-zinc-600" aria-hidden="true" />
                <span className="font-display text-[11px] font-medium uppercase tracking-[0.18em]">
                  Media Storage Budget (2.0 GB Limit)
                </span>
              </div>
              <span className="text-xs font-medium text-zinc-700">
                {storageBudget.formattedUsed} / {storageBudget.formattedBudget} (
                {storageBudget.usagePercent}%)
              </span>
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden bg-zinc-200">
              <div
                className={`h-full transition-all duration-300 ${budgetBarColor}`}
                style={{ width: `${Math.max(2, storageBudget.usagePercent)}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-zinc-500">
              {storageBudget.formattedRemaining} remaining. Uploaded images are converted to
              WebP to conserve budget.
            </p>
          </div>

          <div className="border border-zinc-200 bg-white p-5 lg:col-span-3">
            <p className="font-display text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              Published Listings
            </p>
            <p className="mt-2 font-serif text-3xl font-light text-[#0a0a0a]">
              {properties.length}
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              {properties.filter((p) => p.status === 'AVAILABLE').length} Available ·{' '}
              {properties.filter((p) => p.isFeatured).length} Featured
            </p>
          </div>

          <div className="border border-zinc-200 bg-white p-5 lg:col-span-3">
            <p className="font-display text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              Client Leads & Inquiries
            </p>
            <p className="mt-2 font-serif text-3xl font-light text-[#0a0a0a]">
              {leads.length}
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              {leads.filter((l) => l.source === 'chat_agent').length} from AI Chat ·{' '}
              {leads.filter((l) => l.source === 'viewing_form').length} Viewings
            </p>
          </div>
        </section>

        {actionMessage && (
          <div
            role="status"
            className="border border-emerald-800/30 bg-emerald-50 px-4 py-3 text-xs text-emerald-950"
          >
            {actionMessage}
          </div>
        )}

        {actionError && (
          <div
            role="alert"
            className="border border-red-800/30 bg-red-50 px-4 py-3 text-xs text-red-900"
          >
            {actionError}
          </div>
        )}

        {/* Section Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('listings')}
              className={`border px-5 py-2.5 font-display text-xs uppercase tracking-[0.18em] transition-colors ${
                activeTab === 'listings'
                  ? 'border-[#0a0a0a] bg-[#0a0a0a] text-white'
                  : 'border-zinc-300 bg-white text-zinc-700 hover:border-[#0a0a0a]'
              }`}
            >
              Properties ({properties.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('leads')}
              className={`border px-5 py-2.5 font-display text-xs uppercase tracking-[0.18em] transition-colors ${
                activeTab === 'leads'
                  ? 'border-[#0a0a0a] bg-[#0a0a0a] text-white'
                  : 'border-zinc-300 bg-white text-zinc-700 hover:border-[#0a0a0a]'
              }`}
            >
              Incoming Leads ({leads.length})
            </button>
          </div>

          {activeTab === 'listings' && !isCreating && !editingProperty && (
            <button
              type="button"
              onClick={() => setIsCreating(true)}
              className="inline-flex items-center gap-2 bg-[#0a0a0a] px-5 py-2.5 font-display text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-zinc-800"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>New Listing</span>
            </button>
          )}
        </div>

        {/* Tab 1: Properties CRUD */}
        {activeTab === 'listings' && (
          <div className="space-y-6">
            {(isCreating || editingProperty) && (
              <AdminPropertyForm
                initialProperty={editingProperty}
                onSaved={handleSavedProperty}
                onCancel={() => {
                  setIsCreating(false);
                  setEditingProperty(null);
                }}
              />
            )}

            <div className="overflow-x-auto border border-zinc-200 bg-white">
              <table className="w-full min-w-[900px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-zinc-200 bg-[#F9F8F6] font-display text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    <th className="p-4">Property</th>
                    <th className="p-4">Location & Type</th>
                    <th className="p-4">Asking / Rent</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Featured</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-sm">
                  {properties.map((property) => {
                    const cover =
                      property.media.find((m) => m.mediaType === 'image' && m.isCover) ??
                      property.media.find((m) => m.mediaType === 'image');
                    const isBusy = busyId === property.id;

                    return (
                      <tr key={property.id} className="hover:bg-[#F9F8F6]/50">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="h-14 w-20 shrink-0 overflow-hidden border border-zinc-200 bg-zinc-100">
                              {cover ? (
                                /* eslint-disable-next-line @next/next/no-img-element */
                                <img
                                  src={cover.url}
                                  alt={cover.alt_text}
                                  title={cover.seo_title}
                                  className="h-full w-full object-cover"
                                />
                              ) : null}
                            </div>
                            <div>
                              <Link
                                href={`/properties/${property.slug}`}
                                target="_blank"
                                className="font-medium text-[#0a0a0a] hover:underline"
                              >
                                {property.title}
                              </Link>
                              <p className="text-xs text-zinc-500">
                                {property.media.length} media asset
                                {property.media.length === 1 ? '' : 's'} · /{property.slug}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="p-4 text-xs text-zinc-700">
                          <p className="font-medium text-[#0a0a0a]">
                            {property.location}, {property.region}
                          </p>
                          <p className="text-zinc-500">
                            {property.propertyType} · {property.bedrooms} Bed
                          </p>
                        </td>

                        <td className="p-4 text-xs font-medium text-[#0a0a0a]">
                          {formatKesPrice(property.priceKes, property.listingType)}
                        </td>

                        <td className="p-4">
                          <div className="flex flex-col gap-1.5">
                            <StatusBadge status={property.status} />
                            <select
                              aria-label={`Change status for ${property.title}`}
                              disabled={isBusy || !databaseConfigured}
                              value={property.status}
                              onChange={(e) =>
                                void handleQuickPatch(property.id, {
                                  status: e.target.value as PropertyStatus,
                                })
                              }
                              className="border border-zinc-300 bg-[#F9F8F6] px-2 py-1 text-[11px] text-[#0a0a0a] disabled:opacity-50"
                            >
                              {(
                                Object.keys(PROPERTY_STATUS_LABELS) as PropertyStatus[]
                              ).map((st) => (
                                <option key={st} value={st}>
                                  {PROPERTY_STATUS_LABELS[st]}
                                </option>
                              ))}
                            </select>
                          </div>
                        </td>

                        <td className="p-4">
                          <button
                            type="button"
                            disabled={isBusy || !databaseConfigured}
                            onClick={() =>
                              void handleQuickPatch(property.id, {
                                isFeatured: !property.isFeatured,
                              })
                            }
                            aria-pressed={property.isFeatured}
                            className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.16em] transition-colors disabled:opacity-50 ${
                              property.isFeatured
                                ? 'border-[#0a0a0a] bg-[#0a0a0a] text-white'
                                : 'border-zinc-300 bg-white text-zinc-600 hover:border-[#0a0a0a]'
                            }`}
                          >
                            <Star
                              className={`h-3 w-3 ${
                                property.isFeatured ? 'fill-white' : ''
                              }`}
                              aria-hidden="true"
                            />
                            <span>{property.isFeatured ? 'Featured' : 'Standard'}</span>
                          </button>
                        </td>

                        <td className="p-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setIsCreating(false);
                                setEditingProperty(property);
                              }}
                              className="inline-flex items-center gap-1 border border-zinc-300 px-3 py-1.5 text-xs text-[#0a0a0a] hover:border-[#0a0a0a]"
                            >
                              <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Edit</span>
                            </button>

                            {confirmDeleteId === property.id ? (
                              <button
                                type="button"
                                disabled={isBusy || !databaseConfigured}
                                onClick={() => void handleDelete(property.id)}
                                className="bg-red-700 px-3 py-1.5 text-xs text-white hover:bg-red-800"
                              >
                                Confirm
                              </button>
                            ) : (
                              <button
                                type="button"
                                disabled={isBusy || !databaseConfigured}
                                onClick={() => setConfirmDeleteId(property.id)}
                                aria-label={`Delete ${property.title}`}
                                className="inline-flex items-center border border-red-200 p-1.5 text-red-700 hover:border-red-700 disabled:opacity-40"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Incoming Leads Inbox */}
        {activeTab === 'leads' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border border-zinc-200 bg-white p-4">
              <div className="flex flex-wrap items-center gap-2">
                {(['ALL', ...Object.keys(LEAD_SOURCE_LABELS)] as Array<
                  LeadSource | 'ALL'
                >).map((source) => {
                  const active = leadSourceFilter === source;
                  const label =
                    source === 'ALL' ? 'All Sources' : LEAD_SOURCE_LABELS[source];
                  return (
                    <button
                      key={source}
                      type="button"
                      onClick={() => setLeadSourceFilter(source)}
                      className={`border px-3.5 py-1.5 font-display text-[10px] uppercase tracking-[0.16em] ${
                        active
                          ? 'border-[#0a0a0a] bg-[#0a0a0a] text-white'
                          : 'border-zinc-300 bg-[#F9F8F6] text-zinc-700 hover:border-[#0a0a0a]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={exportLeadsCsv}
                disabled={filteredLeads.length === 0}
                className="inline-flex items-center gap-2 border border-[#0a0a0a] px-4 py-2 font-display text-[11px] uppercase tracking-[0.18em] text-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-white disabled:opacity-40"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Export CSV</span>
              </button>
            </div>

            {filteredLeads.length === 0 ? (
              <div className="border border-zinc-200 bg-white py-14 text-center text-sm text-zinc-500">
                No incoming leads recorded for this filter yet.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredLeads.map((lead) => (
                  <article
                    key={lead.id}
                    className="border border-zinc-200 bg-white p-5 sm:p-6"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="bg-[#0a0a0a] px-2.5 py-0.5 font-display text-[10px] uppercase tracking-[0.18em] text-white">
                            {LEAD_SOURCE_LABELS[lead.source]}
                          </span>
                          <span className="border border-zinc-300 px-2.5 py-0.5 text-xs text-zinc-700">
                            {lead.intent}
                          </span>
                          <span className="text-xs text-zinc-500">
                            {new Date(lead.createdAt).toLocaleString('en-KE')}
                          </span>
                        </div>

                        <h3 className="mt-3 font-serif text-2xl font-normal text-[#0a0a0a]">
                          {lead.fullName}
                        </h3>

                        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-zinc-700">
                          <a
                            href={`tel:${lead.phone}`}
                            className="inline-flex items-center gap-1.5 font-medium text-[#0a0a0a] hover:underline"
                          >
                            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{lead.phone}</span>
                          </a>
                          {lead.email && <span>{lead.email}</span>}
                          {lead.propertySlug && lead.propertyTitle && (
                            <Link
                              href={`/properties/${lead.propertySlug}`}
                              target="_blank"
                              className="underline"
                            >
                              Listing: {lead.propertyTitle}
                            </Link>
                          )}
                        </div>
                      </div>

                      <a
                        href={buildWhatsAppUrl(
                          `Hello ${lead.fullName}, thank you for contacting Apogee Realty Homes regarding ${lead.intent}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 self-start border border-zinc-300 px-4 py-2 font-display text-[10px] uppercase tracking-[0.18em] text-[#0a0a0a] hover:border-[#0a0a0a]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        <span>Follow up on WhatsApp</span>
                      </a>
                    </div>

                    <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-zinc-100 pt-4 text-xs sm:grid-cols-4">
                      {lead.preferredLocation && (
                        <div>
                          <dt className="text-zinc-500">Location</dt>
                          <dd className="font-medium text-[#0a0a0a]">
                            {lead.preferredLocation}
                          </dd>
                        </div>
                      )}
                      {lead.budgetRange && (
                        <div>
                          <dt className="text-zinc-500">Budget</dt>
                          <dd className="font-medium text-[#0a0a0a]">
                            {lead.budgetRange}
                          </dd>
                        </div>
                      )}
                      {lead.preferredDate && (
                        <div>
                          <dt className="text-zinc-500">Preferred Slot</dt>
                          <dd className="font-medium text-[#0a0a0a]">
                            {lead.preferredDate}{' '}
                            {lead.preferredTime ? `· ${lead.preferredTime}` : ''}{' '}
                            {lead.viewingMode ? `(${lead.viewingMode})` : ''}
                          </dd>
                        </div>
                      )}
                      {lead.unitCount && (
                        <div>
                          <dt className="text-zinc-500">Units / Occupancy</dt>
                          <dd className="font-medium text-[#0a0a0a]">
                            {lead.unitCount} units · {lead.occupancyStatus ?? 'N/A'}
                          </dd>
                        </div>
                      )}
                    </dl>

                    {lead.notes && (
                      <p className="mt-3 border-l-2 border-zinc-300 pl-3 text-xs leading-relaxed text-zinc-700">
                        {lead.notes}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
