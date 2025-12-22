import HeadingSmall from "@/components/heading-small";
import TwoFactorRecoveryCodes from "@/components/two-factor-recovery-codes";
import TwoFactorSetupModal from "@/components/two-factor-setup-modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useTwoFactorAuth } from "@/hooks/use-two-factor-auth";
import AppLayout from "@/layouts/app-layout";
import SettingsLayout from "@/layouts/settings/layout";
import { type BreadcrumbItem } from "@/types";
import { Head } from "@/lib/inertia-shim";
import { ShieldBan, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import { z } from "zod";

interface TwoFactorProps {
  requiresConfirmation?: boolean;
  twoFactorEnabled?: boolean;
}

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: "Two-Factor Authentication",
    href: "/two-factor",
  },
];

const validationSchema = z.object({
  name: z.string().min(2).max(24),
  email: z.string().email(),
  password: z.string().min(4).max(24),
});

export default function TwoFactor({
  requiresConfirmation = false,
  twoFactorEnabled = true,
}: TwoFactorProps) {
  const {
    qrCodeSvg,
    hasSetupData,
    manualSetupKey,
    clearSetupData,
    fetchSetupData,
    recoveryCodesList,
    fetchRecoveryCodes,
    errors,
  } = useTwoFactorAuth();
  const [showSetupModal, setShowSetupModal] = useState<boolean>(false);

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
    onSubmit: async ({ value }) => {
      // Do something with form data
      alert(JSON.stringify(value, null, 2));
    },
    validators: {
      onSubmit: validationSchema,
    },
  });

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Two-Factor Authentication" />
      <SettingsLayout>
        <div className="space-y-6">
          <HeadingSmall
            title="Two-Factor Authentication"
            description="Manage your two-factor authentication settings"
          />
          {twoFactorEnabled ? (
            <div className="flex flex-col items-start justify-start space-y-4">
              <Badge variant="default">Enabled</Badge>
              <p className="text-muted-foreground">
                With two-factor authentication enabled, you will be prompted for
                a secure, random pin during login, which you can retrieve from
                the TOTP-supported application on your phone.
              </p>

              <TwoFactorRecoveryCodes
                recoveryCodesList={recoveryCodesList}
                fetchRecoveryCodes={fetchRecoveryCodes}
                errors={errors}
              />

              <div className="relative inline">
                {/*
                <Form method="post" action="/two-factor/disable">
                  {({ processing }) => (
                    <Button
                      variant="destructive"
                      type="submit"
                      disabled={processing}
                    >
                      <ShieldBan /> Disable 2FA
                    </Button>
                  )}
                </Form>
                */}

                <form
                  className="space-y-6"
                  onSubmit={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    form.handleSubmit();
                  }}
                >
                  <div className="grid gap-6">
                    <form.Subscribe
                      selector={(state) => [
                        state.canSubmit,
                        state.isSubmitting,
                      ]}
                      children={([canSubmit, isSubmitting]) => (
                        <Button
                          variant="destructive"
                          type="submit"
                          disabled={canSubmit}
                        >
                          <ShieldBan /> Disable 2FA
                        </Button>
                      )}
                    />
                  </div>
                </form>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-start justify-start space-y-4">
              <Badge variant="destructive">Disabled</Badge>
              <p className="text-muted-foreground">
                When you enable two-factor authentication, you will be prompted
                for a secure pin during login. This pin can be retrieved from a
                TOTP-supported application on your phone.
              </p>

              <div>
                {hasSetupData ? (
                  <Button onClick={() => setShowSetupModal(true)}>
                    <ShieldCheck />
                    Continue Setup
                  </Button>
                ) : (
                  /*
                    <Form
                      method="post"
                      action="/two-factor/enable"
                      onSuccess={() => setShowSetupModal(true)}
                    >
                      {({ processing }) => (
                        <Button type="submit" disabled={processing}>
                          <ShieldCheck />
                          Enable 2FA
                        </Button>
                      )}
                    </Form>
                    */

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      form.handleSubmit();
                    }}
                  >
                    <div className="grid gap-6">
                      <form.Subscribe
                        selector={(state) => [
                          state.canSubmit,
                          state.isSubmitting,
                        ]}
                        children={([canSubmit, isSubmitting]) => (
                          <Button type="submit" disabled={canSubmit}>
                            <ShieldCheck />
                            Enable 2FA
                          </Button>
                        )}
                      />
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}

          <TwoFactorSetupModal
            isOpen={showSetupModal}
            onClose={() => setShowSetupModal(false)}
            requiresConfirmation={requiresConfirmation}
            twoFactorEnabled={twoFactorEnabled}
            qrCodeSvg={qrCodeSvg}
            manualSetupKey={manualSetupKey}
            clearSetupData={clearSetupData}
            fetchSetupData={fetchSetupData}
            errors={errors}
          />
        </div>
      </SettingsLayout>
    </AppLayout>
  );
}
