import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { Sidebar } from "../components/layout/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-on-background">
      <Sidebar />
      <div className="min-h-screen md:pl-64">
        <Header />
        <main className="mx-auto max-w-300 py-4 px-7">
          {children}
          <Footer />
        </main>
      </div>
    </div>
  );
}
