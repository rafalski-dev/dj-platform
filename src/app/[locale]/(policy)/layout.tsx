import { Footer } from "@/components/landing/layout/footer/footer";
import { HeaderSimple } from "@/components/landing/layout/header/headers";

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <HeaderSimple variant="privacy" />
      {children}
      <Footer variant="privacy" />
    </>
  );
}
