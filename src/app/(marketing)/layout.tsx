import { Footer } from "@/components/layout/footer/footer";
import { Header } from "@/components/layout/header/header";
import { ViewTransition } from "@/components/animations/view-transition";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="flex-1">
        <ViewTransition>{children}</ViewTransition>
      </main>
      <Footer />
    </>
  );
}
