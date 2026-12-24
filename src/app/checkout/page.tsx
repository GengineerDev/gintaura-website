import { OrderingClosed } from "@/components/ordering-closed";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Checkout",
  description: "Online ordering at GINTAURA is not open yet.",
  path: "/checkout",
  index: false,
});

export default function Page() {
  return <OrderingClosed title="Checkout" />;
}
