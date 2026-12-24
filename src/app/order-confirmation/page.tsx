import { OrderingClosed } from "@/components/ordering-closed";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Order Confirmation",
  description: "Online ordering at GINTAURA is not open yet.",
  path: "/order-confirmation",
  index: false,
});

export default function Page() {
  return <OrderingClosed title="Order Confirmation" />;
}
