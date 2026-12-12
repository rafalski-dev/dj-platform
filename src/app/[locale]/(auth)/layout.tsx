import { HeaderSimple } from "@/components/landing/layout/header/headers";
import { Wrapper } from "@/components/shared/wrapper";
import Image from "next/image";
import authImg from "../../../assets/images/gallery/crowd-dancing-with-dj.jpg";

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="grid min-h-[calc(100dvh-var(--demo-bar))] w-full grid-cols-1 gap-x-10 lg:grid-cols-2">
      <div className="border-border relative hidden w-full border-r p-10 lg:sticky lg:top-(--demo-bar) lg:flex lg:h-[calc(100dvh-var(--demo-bar))] lg:items-end lg:justify-start">
        <div className="absolute inset-0 -z-10">
          <Image src={authImg} fill className="-z-10 object-cover" alt="" preload sizes="50vw" />
        </div>
        <div className="bg-background/40 absolute inset-0 h-full w-full" />
      </div>
      <div className="relative flex w-full pt-18">
        <HeaderSimple variant="auth" />
        <Wrapper className="flex items-center justify-center">{children}</Wrapper>
      </div>
    </main>
  );
}
