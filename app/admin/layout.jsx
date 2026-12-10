import { company } from "@/lib/company";

export const metadata = {
  title: "Blog Admin", // root template appends the company name
  robots: { index: false, follow: false },
};

// The root layout renders the public TopBar / Navbar / Footer / WhatsApp button.
// The admin panel is a full-screen surface above all of them (Navbar is z-50),
// with its own scroll area, so none of the site chrome shows inside /admin.
export default function AdminLayout({ children }) {
  return (
    <div
      data-lenis-prevent
      aria-label={`${company.name} blog admin`}
      className="fixed inset-0 z-[100] overflow-y-auto overscroll-contain bg-[#eff3f9]"
    >
      {children}
    </div>
  );
}
