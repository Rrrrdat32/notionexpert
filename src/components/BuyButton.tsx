import Link from "next/link";
import { priceLabel, type Bundle, type Template } from "@/data/templates";

type Item = Pick<Template, "price" | "checkoutUrl"> | Pick<Bundle, "checkoutUrl">;

/**
 * Purchase slot. When `checkoutUrl` is set the button goes straight to the
 * payment or duplicate link; until then it sends people to the contact page
 * rather than pretending a checkout exists.
 */
export function BuyButton({
  item,
  price,
  label,
  large = false,
  tone = "dark",
}: {
  item: Item;
  price: number;
  label?: string;
  large?: boolean;
  tone?: "dark" | "light";
}) {
  const size = large ? "px-5 py-3 text-[15.5px]" : "px-3.5 py-2 text-[14px]";
  const color = tone === "dark" ? "bg-ink text-white hover:bg-[#2B2A26]" : "bg-white text-ink shadow-block hover:shadow-lift";
  const cls = `inline-flex items-center justify-center rounded-full font-medium transition-all hover:-translate-y-0.5 ${size} ${color}`;
  const free = price === 0;
  const text = label ?? (free ? "Get it free" : `Buy for ${priceLabel({ price })}`);

  if (item.checkoutUrl) {
    return (
      <a href={item.checkoutUrl} target="_blank" rel="noopener noreferrer" className={cls}>
        {text}
      </a>
    );
  }
  return (
    <Link href="/contact" className={cls}>
      {free ? "Request this template" : `Request access · ${priceLabel({ price })}`}
    </Link>
  );
}
