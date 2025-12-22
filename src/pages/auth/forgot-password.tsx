// Components
import { Head } from "@/lib/inertia-shim";
import { LoaderCircle } from "lucide-react";

import InputError from "@/components/input-error";
import TextLink from "@/components/text-link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AuthLayout from "@/layouts/auth-layout";

import { FieldLabel } from "@/components/ui/field";
import { useForm } from "@tanstack/react-form";
import { z } from "zod";

const validationSchema = z.object({
  email: z.string().email().min(4).max(24),
});

export default function ForgotPassword({ status }: { status?: string }) {
  const form = useForm({
    defaultValues: {
      email: "",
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
    <AuthLayout
      title="Forgot password"
      description="Enter your email to receive a password reset link"
    >
      <Head title="Forgot password" />

      {status && (
        <div className="mb-4 text-center text-sm font-medium text-green-600">
          {status}
        </div>
      )}

      <div className="space-y-6">
        {/*
        <Form action="/forgot-password">
          {({ processing, errors }) => (
            <>
              <div className="grid gap-2">
                <Label htmlFor="email">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  name="email"
                  autoComplete="off"
                  autoFocus
                  placeholder="email@example.com"
                />

                <InputError message={errors.email} />
              </div>

              <div className="my-6 flex items-center justify-start">
                <Button
                  className="w-full"
                  disabled={processing}
                  data-test="email-password-reset-link-button"
                >
                  {processing && (
                    <LoaderCircle className="h-4 w-4 animate-spin" />
                  )}
                  Email password reset link
                </Button>
              </div>
            </>
          )}
        </Form>
        */}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <>
            <div className="grid gap-2">
              <div className="grid gap-2">
                <form.Field
                  name="email"
                  validators={{
                    onChange: ({ value }) =>
                      !value
                        ? "Email name is required"
                        : !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(value)
                          ? "Invalid email format"
                          : undefined,
                    onChangeAsyncDebounceMs: 500,
                    onChangeAsync: async ({ value }) => {
                      await new Promise((resolve) => setTimeout(resolve, 1000));
                      return (
                        value.includes("error") && 'No "error" allowed in email'
                      );
                    },
                  }}
                  children={(field) => (
                    <>
                      <FieldLabel htmlFor={field.name}>
                        Email Address:
                      </FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        className="mt-1 block w-full"
                        required
                        autoComplete="email"
                        placeholder="Email address"
                        type="email"
                      />
                      <InputError
                        message={field.state.meta.errors.join(", ")}
                      />
                      {/* <FieldInfo field={field} /> */}
                    </>
                  )}
                />
              </div>
            </div>

            <form.Subscribe
              selector={(state) => [state.canSubmit, state.isSubmitting]}
              children={([canSubmit, isSubmitting]) => (
                <div className="my-6 flex items-center justify-start">
                  <Button
                    type="submit"
                    disabled={!canSubmit}
                    className="w-full"
                    data-test="email-password-reset-link-button"
                  >
                    {isSubmitting && (
                      <LoaderCircle className="h-4 w-4 animate-spin" />
                    )}
                    Email password reset link
                  </Button>
                </div>
              )}
            />
          </>
        </form>

        <div className="space-x-1 text-center text-sm text-muted-foreground">
          <span>Or, return to</span>
          <TextLink href="/login">log in</TextLink>
        </div>
      </div>
    </AuthLayout>
  );
}
