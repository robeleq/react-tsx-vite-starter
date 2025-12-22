// Components
import TextLink from "@/components/text-link";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import AuthLayout from "@/layouts/auth-layout";
import { Head } from "@/lib/inertia-shim";
import { useForm } from "@tanstack/react-form";
import { z } from "zod";

const validationSchema = z.object({
  name: z.string().min(2).max(24),
  email: z.string().email(),
  password: z.string().min(4).max(24),
});

export default function VerifyEmail({ status }: { status?: string }) {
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
    <AuthLayout
      title="Verify email"
      description="Please verify your email address by clicking on the link we just emailed to you."
    >
      <Head title="Email verification" />

      {status === "verification-link-sent" && (
        <div className="mb-4 text-center text-sm font-medium text-green-600">
          A new verification link has been sent to the email address you
          provided during registration.
        </div>
      )}

      {/*
      <Form
        action="/verification"
        method="post"
        className="space-y-6 text-center"
      >
        {({ processing }) => (
          <>
            <Button disabled={processing} variant="secondary">
              {processing && <Spinner />}
              Resend verification email
            </Button>

            <TextLink href="/logout" className="mx-auto block text-sm">
              Log out
            </TextLink>
          </>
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
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <>
                <Button variant="secondary" type="submit" disabled={canSubmit}>
                  {isSubmitting && <Spinner />}
                  Resend verification email
                </Button>

                <TextLink href="/logout" className="mx-auto block text-sm">
                  Log out
                </TextLink>
              </>
            )}
          />
        </div>
      </form>
    </AuthLayout>
  );
}
