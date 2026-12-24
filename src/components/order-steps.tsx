import { orderSteps } from "@/content/pages";

export function OrderSteps() {
  return (
    <ol className="grid gap-8 md:grid-cols-3">
      {orderSteps.map(({ title, text }, index) => (
        <li key={title} className="border-t-2 border-gold pt-5">
          <p aria-hidden="true" className="font-serif text-4xl text-gold-ink">
            {index + 1}
          </p>
          <h3 className="mt-3">{title}</h3>
          <p className="mt-2">{text}</p>
        </li>
      ))}
    </ol>
  );
}

export function OrderingNotice() {
  return (
    <p className="max-w-[62ch] rounded-2xl bg-sage px-6 py-5 text-forest">
      <strong>Ordering is not open yet.</strong> Our products are coming soon. We will
      share prices, sizes and delivery details here once they are confirmed.
    </p>
  );
}
