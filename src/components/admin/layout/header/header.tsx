import { Wrapper } from "@/components/shared/wrapper";
import { Logo } from "@/components/shared/logo";
import { Avatar, AvatarFallback } from "@/components/ui/shadcn/avatar";
import { getSession } from "@/lib/auth-helpers";
import { createInitials } from "@/lib/utils";
import { NavigationAdminMobile } from "@/components/admin/layout/navigation/navigationMobile";

export async function HeaderAdmin() {
  const session = await getSession();
  const adminName = session?.user.name ?? "";
  const adminEmail = session?.user.email ?? "";

  return (
    <header
      className={
        "bg-background/70 border-border fixed top-(--demo-bar) left-0 z-50 w-full border-b backdrop-blur-md print:hidden"
      }
    >
      <Wrapper>
        <div className={"flex items-center justify-between py-4"}>
          <div className="flex w-full items-center">
            <Logo
              href="/admin"
              iconSize={22}
              className="mb-0.75 shrink-0 text-[24px] lg:text-[20px]"
            />
          </div>
          <div className="hidden lg:block">
            <div className="flex">
              <div className="flex flex-row items-center gap-3">
                <Avatar size="lg">
                  <AvatarFallback>{createInitials(adminName)}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <div className="text-foreground text-nowrap">{adminName}</div>
                  <div className="text-popover-foreground text-xs font-light tracking-wider">
                    {adminEmail}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <NavigationAdminMobile display="lg:hidden" />
        </div>
      </Wrapper>
    </header>
  );
}
