import { useMemo, useState } from 'react';
import { Calculator, MessageCircle, Minus, Plus, RotateCcw, Users, Warehouse } from 'lucide-react';
import { buildWhatsAppEnquiryUrl, SITE_INFO } from '../../data/site';
import { Button } from '../ui';

type PlannerTab = 'family' | 'bulk';

interface FamilySpiceEstimate {
  id: string;
  name: string;
  gramsPerMemberPerYear: number;
}

interface BulkSpiceItem {
  id: string;
  name: string;
  defaultKg: number;
}

const FAMILY_ANNUAL_SPICES: FamilySpiceEstimate[] = [
  { id: 'reshampatti', name: 'Guntur Reshampatti Chilli Powder', gramsPerMemberPerYear: 750 },
  { id: 'teja', name: 'Guntur Teja Spicy Chilli Powder', gramsPerMemberPerYear: 250 },
  { id: 'turmeric', name: 'JP Selam Haldar (Selam Turmeric Powder)', gramsPerMemberPerYear: 375 },
  { id: 'dhana-jeeru', name: 'Fresh Dhana-Jeeru Powder', gramsPerMemberPerYear: 750 },
  { id: 'cumin', name: 'Unjha Whole Cumin Seeds', gramsPerMemberPerYear: 250 },
  { id: 'garam-masala', name: 'Special Garam Masala', gramsPerMemberPerYear: 100 },
];

const BULK_WHOLESALE_SPICES: BulkSpiceItem[] = [
  { id: 'reshampatti', name: 'Guntur Reshampatti Chilli Powder', defaultKg: 5 },
  { id: 'teja', name: 'Guntur Teja Spicy Chilli Powder', defaultKg: 0 },
  { id: 'kashmiri', name: 'Kashmiri Red Chilli Powder', defaultKg: 0 },
  { id: 'turmeric', name: 'JP Selam Haldar (Selam Turmeric Powder)', defaultKg: 5 },
  { id: 'dhana-jeeru', name: 'Fresh Dhana-Jeeru Powder', defaultKg: 5 },
  { id: 'cumin', name: 'Unjha Whole Cumin Seeds', defaultKg: 0 },
  { id: 'coriander', name: 'Whole Coriander Seeds', defaultKg: 0 },
];

function createInitialBulkQuantities(): Record<string, number> {
  return Object.fromEntries(BULK_WHOLESALE_SPICES.map((item) => [item.id, item.defaultKg]));
}

function formatWeightFromGrams(grams: number): string {
  if (grams >= 1000) {
    const kg = grams / 1000;
    return `${Number.isInteger(kg) ? kg : Number(kg.toFixed(2))} kg`;
  }
  return `${Math.round(grams)} g`;
}

export function SmartOrderPlanner() {
  const [activeTab, setActiveTab] = useState<PlannerTab>('family');
  const [familyMembers, setFamilyMembers] = useState<number>(4);
  const [bulkStepKg, setBulkStepKg] = useState<1 | 5>(5);
  const [bulkQuantities, setBulkQuantities] = useState<Record<string, number>>(
    createInitialBulkQuantities
  );

  const familyBreakdown = useMemo(() => {
    return FAMILY_ANNUAL_SPICES.map((spice) => {
      const totalGrams = spice.gramsPerMemberPerYear * familyMembers;
      return {
        ...spice,
        totalGrams,
        formattedWeight: formatWeightFromGrams(totalGrams),
      };
    });
  }, [familyMembers]);

  const familyTotalGrams = useMemo(
    () => familyBreakdown.reduce((sum, item) => sum + item.totalGrams, 0),
    [familyBreakdown]
  );

  const familyTotalLabel = formatWeightFromGrams(familyTotalGrams);

  const familyWhatsAppUrl = useMemo(
    () =>
      buildWhatsAppEnquiryUrl(
        [
          `Hello ${SITE_INFO.brandName},`,
          '',
          `I used the Annual Family (Baremas) Planner for ${familyMembers} family members:`,
          ...familyBreakdown.map((item) => `- ${item.name}: ${item.formattedWeight}`),
          '',
          `Estimated Annual Total Weight: ${familyTotalLabel}`,
          "Please share today's direct mill rate for this annual order.",
        ].join('\n')
      ),
    [familyBreakdown, familyMembers, familyTotalLabel]
  );

  const bulkSelectedItems = useMemo(
    () =>
      BULK_WHOLESALE_SPICES.map((spice) => ({
        ...spice,
        kg: bulkQuantities[spice.id] ?? 0,
      })).filter((item) => item.kg > 0),
    [bulkQuantities]
  );

  const totalBulkKg = useMemo(
    () => bulkSelectedItems.reduce((sum, item) => sum + item.kg, 0),
    [bulkSelectedItems]
  );

  const bulkWhatsAppUrl = useMemo(() => {
    if (bulkSelectedItems.length === 0) {
      return null;
    }
    return buildWhatsAppEnquiryUrl(
      [
        `Hello ${SITE_INFO.brandName},`,
        '',
        'I would like to request a wholesale quote for these bulk spice quantities:',
        ...bulkSelectedItems.map((item) => `- ${item.name}: ${item.kg} kg`),
        '',
        `Total Bulk Order Weight: ${totalBulkKg} kg`,
        "Please share today's direct mill wholesale rate.",
      ].join('\n')
    );
  }, [bulkSelectedItems, totalBulkKg]);

  const adjustBulkQty = (id: string, delta: number) => {
    setBulkQuantities((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta);
      return { ...prev, [id]: next };
    });
  };

  const resetBulkQuantities = () => {
    setBulkQuantities(Object.fromEntries(BULK_WHOLESALE_SPICES.map((item) => [item.id, 0])));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="max-w-3xl">
        <p className="inline-flex items-center gap-1.5 font-sans text-[12px] sm:text-[13px] font-semibold tracking-[0.06em] text-brand-gold">
          <Calculator className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          SMART ORDER PLANNER
        </p>
        <h2
          id="smart-order-planner-heading"
          className="mt-3 font-serif text-3xl sm:text-4xl font-bold leading-[1.12] text-brand-cream text-balance"
        >
          Annual Family (Baremas) &amp; Wholesale Spice Estimator
        </h2>
        <p className="mt-4 max-w-[62ch] font-sans text-sm sm:text-base leading-[1.65] text-brand-cream-muted">
          Calculate the exact spice quantities your family or business needs—and get today&apos;s direct mill rate on WhatsApp in one tap.
        </p>
      </div>

      {/* Mode Tabs */}
      <div
        role="tablist"
        aria-label="Choose spice estimator mode"
        className="grid grid-cols-1 gap-2.5 sm:inline-grid sm:grid-cols-2 rounded-xl border border-brand-border-dark bg-white/[0.04] p-1.5"
      >
        <button
          id="tab-family-baremas"
          role="tab"
          type="button"
          aria-selected={activeTab === 'family'}
          aria-controls="panel-family-baremas"
          onClick={() => setActiveTab('family')}
          className={[
            'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-sans text-sm font-semibold cursor-pointer transition-[background-color,color,box-shadow] duration-150',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold',
            activeTab === 'family'
              ? 'bg-brand-gold text-brand-dark shadow-xs'
              : 'text-brand-cream hover:text-brand-gold',
          ].join(' ')}
        >
          <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Family Annual (Baremas)</span>
        </button>

        <button
          id="tab-bulk-wholesale"
          role="tab"
          type="button"
          aria-selected={activeTab === 'bulk'}
          aria-controls="panel-bulk-wholesale"
          onClick={() => setActiveTab('bulk')}
          className={[
            'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-sans text-sm font-semibold cursor-pointer transition-[background-color,color,box-shadow] duration-150',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold',
            activeTab === 'bulk'
              ? 'bg-brand-gold text-brand-dark shadow-xs'
              : 'text-brand-cream hover:text-brand-gold',
          ].join(' ')}
        >
          <Warehouse className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Bulk / Wholesale</span>
        </button>
      </div>

      {/* Main Planner Card */}
      <div className="rounded-2xl border border-brand-gold/30 bg-brand-cream p-5 sm:p-8 text-brand-dark shadow-lg">
        {activeTab === 'family' ? (
          <div
            id="panel-family-baremas"
            role="tabpanel"
            aria-labelledby="tab-family-baremas"
            className="space-y-7"
          >
            {/* Family Members Slider */}
            <div className="rounded-xl border border-brand-border bg-brand-cream-soft p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <label
                    htmlFor="family-members-slider"
                    className="font-serif text-xl font-semibold text-brand-dark"
                  >
                    Family Members
                  </label>
                  <p className="mt-0.5 font-sans text-xs text-brand-ink-muted">
                    Adjust household size to estimate annual (12-month Baremas) spice quantities.
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    aria-label="Decrease family members"
                    disabled={familyMembers <= 2}
                    onClick={() => setFamilyMembers((count) => Math.max(2, count - 1))}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-brand-border bg-brand-cream text-brand-dark cursor-pointer transition-colors hover:border-brand-dark disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="min-w-[3rem] text-center font-serif text-2xl font-bold text-brand-red tabular-nums">
                    {familyMembers}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase family members"
                    disabled={familyMembers >= 12}
                    onClick={() => setFamilyMembers((count) => Math.min(12, count + 1))}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-brand-border bg-brand-cream text-brand-dark cursor-pointer transition-colors hover:border-brand-dark disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-5">
                <input
                  id="family-members-slider"
                  type="range"
                  min={2}
                  max={12}
                  step={1}
                  value={familyMembers}
                  onChange={(event) => setFamilyMembers(Number(event.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-brand-border accent-brand-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
                />
                <div className="mt-2 flex justify-between font-sans text-xs text-brand-ink-muted tabular-nums">
                  <span>2 members</span>
                  <span>7 members</span>
                  <span>12 members</span>
                </div>
              </div>
            </div>

            {/* Calculated Annual Quantities Grid */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {familyBreakdown.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-lg border border-brand-border bg-brand-cream-soft p-4"
                >
                  <p className="font-sans text-sm font-semibold leading-snug text-brand-dark">
                    {item.name}
                  </p>
                  <p className="mt-3 font-serif text-2xl font-bold text-brand-red tabular-nums">
                    {item.formattedWeight}
                  </p>
                </div>
              ))}
            </div>

            {/* Summary Card + WhatsApp CTA */}
            <div className="flex flex-col gap-5 rounded-xl bg-brand-dark p-5 sm:p-6 text-brand-cream lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-sans text-xs font-semibold tracking-[0.04em] text-brand-gold">
                  Estimated Annual Total Weight
                </p>
                <p className="mt-1 font-serif text-3xl sm:text-4xl font-bold tabular-nums text-brand-cream">
                  {familyTotalLabel}
                </p>
                <p className="mt-1.5 font-sans text-xs text-brand-cream-muted">
                  Suggested 12-month supply for {familyMembers} family members. Customize any weight on WhatsApp.
                </p>
              </div>

              {familyWhatsAppUrl ? (
                <Button
                  href={familyWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp"
                  size="lg"
                  className="w-full sm:w-auto shrink-0"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Get Today&apos;s Mill Rate on WhatsApp
                </Button>
              ) : null}
            </div>
          </div>
        ) : (
          <div
            id="panel-bulk-wholesale"
            role="tabpanel"
            aria-labelledby="tab-bulk-wholesale"
            className="space-y-6"
          >
            {/* Increment Selector & Reset */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-serif text-xl font-semibold text-brand-dark">
                  Hotels, Caterers &amp; Kirana Bulk List
                </h3>
                <p className="mt-0.5 font-sans text-xs text-brand-ink-muted">
                  Special wholesale mill rates apply on 5kg+ bulk orders.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div
                  role="group"
                  aria-label="Choose stepper increment"
                  className="inline-flex rounded-lg border border-brand-border bg-brand-cream-soft p-1"
                >
                  <button
                    type="button"
                    aria-pressed={bulkStepKg === 1}
                    onClick={() => setBulkStepKg(1)}
                    className={[
                      'min-h-[36px] rounded-md px-3 py-1 font-sans text-xs font-semibold cursor-pointer transition-colors',
                      bulkStepKg === 1
                        ? 'bg-brand-dark text-brand-cream'
                        : 'text-brand-dark hover:text-brand-red',
                    ].join(' ')}
                  >
                    1kg steps
                  </button>
                  <button
                    type="button"
                    aria-pressed={bulkStepKg === 5}
                    onClick={() => setBulkStepKg(5)}
                    className={[
                      'min-h-[36px] rounded-md px-3 py-1 font-sans text-xs font-semibold cursor-pointer transition-colors',
                      bulkStepKg === 5
                        ? 'bg-brand-dark text-brand-cream'
                        : 'text-brand-dark hover:text-brand-red',
                    ].join(' ')}
                  >
                    5kg steps
                  </button>
                </div>

                {totalBulkKg > 0 ? (
                  <button
                    type="button"
                    onClick={resetBulkQuantities}
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-md px-2.5 py-1 font-sans text-xs font-semibold text-brand-ink-muted hover:text-brand-red cursor-pointer transition-colors"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Reset
                  </button>
                ) : null}
              </div>
            </div>

            {/* Bulk Spice Rows with -/+ Steppers */}
            <div className="divide-y divide-brand-border rounded-xl border border-brand-border bg-brand-cream-soft">
              {BULK_WHOLESALE_SPICES.map((spice) => {
                const qty = bulkQuantities[spice.id] ?? 0;
                return (
                  <div
                    key={spice.id}
                    className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <p className="font-sans text-sm sm:text-base font-semibold text-brand-dark">
                      {spice.name}
                    </p>

                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <button
                        type="button"
                        aria-label={`Decrease ${spice.name} by ${bulkStepKg} kg`}
                        disabled={qty === 0}
                        onClick={() => adjustBulkQty(spice.id, -bulkStepKg)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-brand-border bg-brand-cream text-brand-dark cursor-pointer transition-colors hover:border-brand-dark disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <span className="min-w-[4.5rem] text-center font-sans text-sm sm:text-base font-bold text-brand-dark tabular-nums">
                        {qty} kg
                      </span>

                      <button
                        type="button"
                        aria-label={`Increase ${spice.name} by ${bulkStepKg} kg`}
                        onClick={() => adjustBulkQty(spice.id, bulkStepKg)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-brand-border bg-brand-cream text-brand-dark cursor-pointer transition-colors hover:border-brand-dark focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bulk Summary Card + WhatsApp CTA */}
            <div className="flex flex-col gap-5 rounded-xl bg-brand-dark p-5 sm:p-6 text-brand-cream lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-sans text-xs font-semibold tracking-[0.04em] text-brand-gold">
                  Total Bulk Order Weight (kg)
                </p>
                <p className="mt-1 font-serif text-3xl sm:text-4xl font-bold tabular-nums text-brand-cream">
                  {totalBulkKg} kg
                </p>
                <p className="mt-1.5 font-sans text-xs text-brand-cream-muted">
                  Special wholesale mill rates apply on 5kg+ bulk orders.
                </p>
              </div>

              {bulkWhatsAppUrl ? (
                <Button
                  href={bulkWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp"
                  size="lg"
                  className="w-full sm:w-auto shrink-0"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Request Wholesale Quote on WhatsApp
                </Button>
              ) : (
                <p className="font-sans text-xs font-medium text-brand-gold">
                  Add at least 1 kg above to generate your WhatsApp wholesale quote.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
