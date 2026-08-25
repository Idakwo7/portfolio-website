import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

/**
 * Shared chrome for every content page. The homepage launcher lives outside
 * this group so it stays a bare full-screen canvas with no nav or footer.
 */
export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col">
      <SmoothScroll />
      <Nav />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
