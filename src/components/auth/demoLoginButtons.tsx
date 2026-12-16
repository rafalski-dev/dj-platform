"use client";

import { Button } from "@/components/ui/shadcn/button";
import { Spinner } from "@/components/ui/shadcn/spinner";
import { toast } from "@/components/ui/shadcn/toast";
import { signInAsDemoAction } from "@/actions/demo";
import { DEMO_ACCOUNTS, DemoRole } from "@/constants/demo";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useId, useState } from "react";

const DEMO_ROLES: DemoRole[] = ["admin", "client"];

type DemoLoginButtonsProps = {
  disabled?: boolean;
};

export function DemoLoginButtons({ disabled }: DemoLoginButtonsProps) {
  const [pendingRole, setPendingRole] = useState<DemoRole | null>(null);
  const router = useRouter();
  const t = useTranslations("Auth.Login.demo");
  const hintId = useId();

  async function handleSignIn(role: DemoRole) {
    setPendingRole(role);
    const result = await signInAsDemoAction(role);

    if (!result.success) {
      setPendingRole(null);
      toast.add({ type: "error", title: result.message, timeout: 8000 });
      return;
    }

    // the spinner stays until the dashboard opens
    router.replace({ pathname: "/dashboard" });
  }

  return (
    <div className="border-border-strong mt-5 flex w-full flex-col gap-3 rounded-lg border border-dashed p-4">
      <p className="text-muted-foreground text-sm">{t("description")}</p>
      <div className="flex flex-col gap-3">
        {DEMO_ROLES.map((role) => (
          <div key={role} className="flex flex-col gap-1.5">
            <Button
              type="button"
              variant="outline"
              className="text-[15px]"
              disabled={disabled || pendingRole !== null}
              onClick={() => handleSignIn(role)}
              aria-describedby={`${hintId}-${role}`}
            >
              {pendingRole === role && <Spinner />}
              {t(`${role}Btn`)}
            </Button>
            {/* what the recruiter will see behind this button */}
            <p id={`${hintId}-${role}`} className="text-subtle-foreground text-xs">
              {t(`${role}Hint`, { name: DEMO_ACCOUNTS.client.name })}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
