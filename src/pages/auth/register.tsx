import { Head } from "@/lib/inertia-shim";

import InputError from "@/components/input-error";
import TextLink from "@/components/text-link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import AuthLayout from "@/layouts/auth-layout";

import { useForm } from "@tanstack/react-form";
import { Field, FieldLabel } from "@/components/ui/field";

import { z } from "zod";

const validationSchema = z
  .object({
    name: z.string().min(2).max(24),
    email: z.string().email(),
    password: z.string().min(4).max(24),
    password_confirmation: z.string().min(4).max(24),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.password_confirmation) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Passwords do not match",
        path: ["password_confirmation"],
      });
    }
  });

export default function Register() {
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      password_confirmation: "",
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
      title="Create an account"
      description="Enter your details below to create your account"
    >
      <Head title="Register" />

      <form
        className="flex flex-col gap-6"
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
      >
        <>
          <div className="grid gap-6">
            <div className="grid gap-2">
              {/* A type-safe field component*/}
              <form.Field
                name="name"
                validators={{
                  // pass a schema or function to validate
                  onChange: ({ value }) =>
                    !value
                      ? "A first name is required"
                      : value.length < 3
                        ? "First name must be at least 3 characters"
                        : undefined,
                  onChangeAsyncDebounceMs: 500,
                  onChangeAsync: async ({ value }) => {
                    await new Promise((resolve) => setTimeout(resolve, 1000));
                    return (
                      value.includes("error") &&
                      'No "error" allowed in first name'
                    );
                  },
                }}
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  // Avoid hasty abstractions. Render props are great!
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Full Name:</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        className="mt-1 block w-full"
                        required
                        type="text"
                        autoFocus
                        tabIndex={1}
                        autoComplete="name"
                        placeholder="Full name"
                      />
                      {isInvalid && (
                        <InputError
                          message={field.state.meta.errors.join(", ")}
                        />
                      )}
                    </Field>
                  );
                }}
              />
            </div>

            <div className="grid gap-2">
              {/* A type-safe field component*/}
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

            <div className="grid gap-2">
              {/* A type-safe field component*/}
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
                    return (
                      value.includes("error") &&
                      'No "error" allowed in password'
                    );
                  },
                }}
                children={(field) => {
                  // Avoid hasty abstractions. Render props are great!
                  return (
                    <>
                      <FieldLabel htmlFor={field.name}>Password:</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        required
                        type="password"
                        className="mt-1 block w-full"
                        autoComplete="password"
                        placeholder="Password"
                      />
                      <InputError
                        message={field.state.meta.errors.join(", ")}
                      />
                    </>
                  );
                }}
              />
            </div>

            <div className="grid gap-2">
              {/* A type-safe field component*/}
              <form.Field
                name="password_confirmation"
                validators={{
                  onChange: ({ value }) =>
                    !value
                      ? "Confirmation password is required"
                      : value.length < 3
                        ? "Password must be at least 3 characters"
                        : undefined,
                  onChangeAsyncDebounceMs: 500,
                  onChangeAsync: async ({ value }) => {
                    await new Promise((resolve) => setTimeout(resolve, 1000));
                    return (
                      value.includes("error") &&
                      'No "error" allowed in password'
                    );
                  },
                }}
                children={(field) => {
                  // Avoid hasty abstractions. Render props are great!
                  return (
                    <>
                      <FieldLabel htmlFor={field.name}>Password:</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        required
                        type="password"
                        className="mt-1 block w-full"
                        autoComplete="password"
                        placeholder="Confirm Password"
                      />
                      <InputError
                        message={field.state.meta.errors.join(", ")}
                      />
                    </>
                  );
                }}
              />
            </div>

            <form.Subscribe
              selector={(state) => [state.canSubmit, state.isSubmitting]}
              children={([canSubmit, isSubmitting]) => (
                <div className="flex items-center gap-4 pt-2">
                  <Button
                    type="submit"
                    disabled={!canSubmit}
                    className="mt-2 w-full"
                    tabIndex={4}
                    data-test="login-button"
                  >
                    {isSubmitting && <Spinner />}
                    Create account
                  </Button>
                </div>
              )}
            />
          </div>

          <div className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <TextLink href="/login" tabIndex={6}>
              Log in
            </TextLink>
          </div>
        </>
      </form>

      {/*
      <Form
        action="/register"
        method="post"
        resetOnSuccess={["password", "password_confirmation"]}
        disableWhileProcessing
        className="flex flex-col gap-6"
      >
        {({ processing, errors }) => (
          <>
            <div className="grid gap-6">
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  type="text"
                  required
                  autoFocus
                  tabIndex={1}
                  autoComplete="name"
                  name="name"
                  placeholder="Full name"
                />
                <InputError message={errors.name} className="mt-2" />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="email">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  tabIndex={2}
                  autoComplete="email"
                  name="email"
                  placeholder="email@example.com"
                />
                <InputError message={errors.email} />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  required
                  tabIndex={3}
                  autoComplete="new-password"
                  name="password"
                  placeholder="Password"
                />
                <InputError message={errors.password} />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="password_confirmation">Confirm password</Label>
                <Input
                  id="password_confirmation"
                  type="password"
                  required
                  tabIndex={4}
                  autoComplete="new-password"
                  name="password_confirmation"
                  placeholder="Confirm password"
                />
                <InputError message={errors.password_confirmation} />
              </div>

              <Button
                type="submit"
                className="mt-2 w-full"
                tabIndex={5}
                data-test="register-user-button"
              >
                {processing && <Spinner />}
                Create account
              </Button>
            </div>

            <div className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <TextLink href="/login" tabIndex={6}>
                Log in
              </TextLink>
            </div>
          </>
        )}
      </Form>
      */}
    </AuthLayout>
  );
}
