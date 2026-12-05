import { Footer } from "@/components/layout/footer/footer";
import { Header } from "@/components/layout/header/header";
import { ViewTransition } from "@/components/animations/view-transition";
import { SmoothScroll } from "@/components/providers/smooth-scroll";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SmoothScroll />
      <Header />
      <main className="bg-navy flex-1 overflow-x-clip text-ink">
        <ViewTransition>{children}</ViewTransition>
      </main>
      <Footer />
    </>
  );
}
