type ProductBar = {
  productId: string;
  productTitle: string;
  value: number;
  valueLabel: string;
};

export function ProductBars({
  title,
  note,
  emptyMessage,
  color,
  bars,
}: {
  title: string;
  note: string;
  emptyMessage: string;
  color: "bg-orders" | "bg-refunds";
  bars: ProductBar[];
}) {
  const largest = Math.max(...bars.map((bar) => bar.value));
  return (
    <section>
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="mt-1 text-muted">{note}</p>
      {bars.length === 0 ? (
        <p className="mt-6">{emptyMessage}</p>
      ) : (
        <ol className="mt-6 space-y-4">
          {bars.map(({ productId, productTitle, value, valueLabel }) => (
            <li key={productId}>
              <div className="flex justify-between gap-4">
                <span>{productTitle}</span>
                <span className="font-semibold tabular-nums">{valueLabel}</span>
              </div>
              <div
                aria-hidden
                className={`mt-1.5 h-3 rounded-r ${color}`}
                style={{ width: `${(value / largest) * 100}%` }}
              />
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
