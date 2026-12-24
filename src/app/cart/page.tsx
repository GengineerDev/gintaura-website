import { OrderingClosed } from "@/components/ordering-closed";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Your Cart",
  description: "Online ordering at GINTAURA is not open yet.",
  path: "/cart",
  index: false,
});

export default function Page() {
  return <OrderingClosed title="Your Cart" />;
}
