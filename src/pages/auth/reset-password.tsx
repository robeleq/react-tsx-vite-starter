import { Head } from "@/lib/inertia-shim";

import InputError from "@/components/input-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import AuthLayout from "@/layouts/auth-layout";
import { useForm } from "@tanstack/react-form";

interface ResetPasswordProps {
  token: string;
  email: string;
}

export default function ResetPassword({ token, email }: ResetPasswordProps) {
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
      password_confirmation: "",
    },
    onSubmit: async ({ value }) => {
      // Do something with form data
      console.log(value);
    },
  });

  return (
    <AuthLayout
      title="Reset password"
      description="Please enter your new password below"
    >
      <Head title="Reset password" />
      {/*
      <Form
        action="/reset-password"
        method="post"
        className="space-y-4"
        resetOnError={false}
        transform={(data) => ({ ...data, token, email })}
        resetOnSuccess={["password", "password_confirmation"]}
      >
        {({ processing, errors }) => (
          <div className="grid gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                className="mt-1 block w-full"
                readOnly
              />
              <InputError message={errors.email} className="mt-2" />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                name="password"
                autoComplete="new-password"
                className="mt-1 block w-full"
                autoFocus
                placeholder="Password"
              />
              <InputError message={errors.password} />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="password_confirmation">Confirm password</Label>
              <Input
                id="password_confirmation"
                type="password"
                name="password_confirmation"
                autoComplete="new-password"
                className="mt-1 block w-full"
                placeholder="Confirm password"
              />
              <InputError
                message={errors.password_confirmation}
                className="mt-2"
              />
            </div>

            <Button
              type="submit"
              className="mt-4 w-full"
              disabled={processing}
              data-test="reset-password-button"
            >
              {processing && <Spinner />}
              Reset password
            </Button>
          </div>
        )}
      </Form>
      */}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
        className="space-y-4"
      >
        <div className="grid gap-2 mt-2">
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
                return value.includes("error") && 'No "error" allowed in email';
              },
            }}
            children={(field) => (
              <>
                <Label htmlFor={field.name}>Email Address:</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  // value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  className="mt-1 block w-full"
                  required
                  autoComplete="email"
                  placeholder="Email address"
                  type="email"
                  value={email}
                />
                <InputError message={field.state.meta.errors.join(", ")} />
                {/* <FieldInfo field={field} /> */}
              </>
            )}
          />
        </div>

        <div className="grid gap-2 mt-2">
          <form.Field
            name="password"
            validators={{
              onChange: ({ value }) =>
                !value
                  ? "Password is required"
                  : value.length < 3
                    ? "Password must be at least 3 characters"
                    : undefined,
              onChangeAsyncDebounceMs: 500,
              onChangeAsync: async ({ value }) => {
                await new Promise((resolve) => setTimeout(resolve, 1000));
                return value.includes("error") && 'No "error" allowed in email';
              },
            }}
            children={(field) => (
              <>
                <Label htmlFor={field.name}>New Password:</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  type="password"
                  className="mt-1 block w-full"
                  autoComplete="new-password"
                  placeholder="New password"
                />
                <InputError message={field.state.meta.errors.join(", ")} />
                {/* <FieldInfo field={field} /> */}
              </>
            )}
          />
        </div>

        <div className="grid gap-2 mt-2">
          <form.Field
            name="password_confirmation"
            validators={{
              onChange: ({ value }) =>
                !value
                  ? "Password is required"
                  : value.length < 3
                    ? "Password must be at least 3 characters"
                    : undefined,
              onChangeAsyncDebounceMs: 500,
              onChangeAsync: async ({ value }) => {
                await new Promise((resolve) => setTimeout(resolve, 1000));
                return value.includes("error") && 'No "error" allowed in email';
              },
            }}
            children={(field) => (
              <>
                <Label htmlFor={field.name}>Password Confirmation:</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  type="password"
                  className="mt-1 block w-full"
                  autoComplete="new-password"
                  placeholder="Confirm password"
                />
                <InputError message={field.state.meta.errors.join(", ")} />
                {/* <FieldInfo field={field} /> */}
              </>
            )}
          />
        </div>

        <form.Subscribe
          selector={(state) => [state.canSubmit, state.isSubmitting]}
          children={([canSubmit, isSubmitting]) => (
            <div className="flex items-center gap-4 pt-2">
              <Button type="submit" disabled={!canSubmit}>
                {isSubmitting && <Spinner />}
                Reset password
              </Button>
            </div>
          )}
        />
      </form>
    </AuthLayout>
  );
}
