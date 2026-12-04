import { Footer } from "@/components/landing/layout/footer/footer";
import { HeaderLanding } from "@/components/landing/layout/header/headers";

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <HeaderLanding />
      {children}
      <Footer />
    </>
  );
}
