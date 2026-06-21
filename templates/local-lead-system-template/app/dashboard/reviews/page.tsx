import { getTestimonials, getBusiness } from "@/lib/queries";
import type { Testimonial } from "@/lib/types";
import { updateTestimonial } from "@/app/dashboard/actions";
import { formatDate } from "@/lib/utils";

// Simple review/testimonial tracker: who needs a request, who's responded, and a
// ready-to-send suggested message.
export default async function ReviewsPage() {
  const [testimonials, business] = await Promise.all([
    getTestimonials(),
    getBusiness(),
  ]);

  const needRequest = testimonials.filter(
    (t) => !t.review_requested && !t.review_received,
  );
  const awaiting = testimonials.filter(
    (t) => t.review_requested && !t.review_received,
  );
  const received = testimonials.filter((t) => t.review_received);

  const suggested = (name: string | null) =>
    `Hi ${name ?? "there"}, thanks again for choosing ${business?.business_name ?? "us"}! ` +
    `If you have a minute, a quick review would mean a lot and helps other local ` +
    `folks find us. Here's the link: [your review link]`;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-stone-900">Reviews</h1>
        <p className="text-sm text-stone-500">
          Turn happy customers into testimonials.
        </p>
      </div>

      <Group title="Awaiting response" tone="text-amber-700" items={awaiting} suggested={suggested} />
      <Group title="Need a review request" tone="text-sky-700" items={needRequest} suggested={suggested} />
      <Group title="Reviews received" tone="text-green-700" items={received} suggested={suggested} />
    </div>
  );
}

function Group({
  title,
  tone,
  items,
  suggested,
}: {
  title: string;
  tone: string;
  items: Testimonial[];
  suggested: (name: string | null) => string;
}) {
  return (
    <section className="rounded-xl border border-stone-200 bg-white">
      <div className="border-b border-stone-100 px-4 py-3">
        <h2 className={`text-sm font-semibold ${tone}`}>
          {title}
          <span className="ml-2 text-stone-400">{items.length}</span>
        </h2>
      </div>
      {items.length === 0 ? (
        <p className="px-4 py-4 text-sm text-stone-400">Nothing here.</p>
      ) : (
        <ul className="divide-y divide-stone-100">
          {items.map((t) => (
            <li key={t.id} className="px-4 py-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-medium text-stone-800">
                  {t.customer_name ?? "Customer"}
                </p>
                <div className="flex items-center gap-2">
                  <ToggleButton
                    id={t.id}
                    field="review_requested"
                    value={t.review_requested}
                    on="Requested"
                    off="Mark requested"
                  />
                  <ToggleButton
                    id={t.id}
                    field="review_received"
                    value={t.review_received}
                    on="Received"
                    off="Mark received"
                  />
                </div>
              </div>
              {t.testimonial_text ? (
                <p className="mt-2 rounded-lg bg-stone-50 p-3 text-sm italic text-stone-700">
                  “{t.testimonial_text}”
                </p>
              ) : (
                <details className="mt-2">
                  <summary className="cursor-pointer text-xs text-brand">
                    Suggested review request message
                  </summary>
                  <p className="mt-2 whitespace-pre-wrap rounded-lg bg-stone-50 p-3 text-sm text-stone-600">
                    {suggested(t.customer_name)}
                  </p>
                </details>
              )}
              <p className="mt-2 text-xs text-stone-400">
                Added {formatDate(t.created_at)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function ToggleButton({
  id,
  field,
  value,
  on,
  off,
}: {
  id: string;
  field: string;
  value: boolean;
  on: string;
  off: string;
}) {
  return (
    <form action={updateTestimonial}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="field" value={field} />
      <input type="hidden" name="value" value={String(value)} />
      <button
        type="submit"
        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
          value
            ? "bg-green-100 text-green-700"
            : "border border-stone-300 text-stone-600 hover:border-brand hover:text-brand"
        }`}
      >
        {value ? `✓ ${on}` : off}
      </button>
    </form>
  );
}
