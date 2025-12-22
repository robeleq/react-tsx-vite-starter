import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { OTP_MAX_LENGTH } from "@/hooks/use-two-factor-auth";
import AuthLayout from "@/layouts/auth-layout";
import { Head } from "@/lib/inertia-shim";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { useMemo, useState } from "react";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { useForm } from "@tanstack/react-form";
import { z } from "zod";

const validationSchema = z.object({
  recovery_code: z.string().min(4).max(4),
  code: z.string().min(6).max(6),
});

export default function TwoFactorChallenge() {
  const [showRecoveryInput, setShowRecoveryInput] = useState<boolean>(false);
  const [code, setCode] = useState<string>("");

  const form = useForm({
    defaultValues: {
      recovery_code: "",
      code: "",
    },
    onSubmit: async ({ value }) => {
      // Do something with form data
      alert(JSON.stringify(value, null, 2));
    },
    validators: {
      onSubmit: validationSchema,
    },
  });

  const authConfigContent = useMemo<{
    title: string;
    description: string;
    toggleText: string;
  }>(() => {
    if (showRecoveryInput) {
      return {
        title: "Recovery Code",
        description:
          "Please confirm access to your account by entering one of your emergency recovery codes.",
        toggleText: "login using an authentication code",
      };
    }

    return {
      title: "Authentication Code",
      description:
        "Enter the authentication code provided by your authenticator application.",
      toggleText: "login using a recovery code",
    };
  }, [showRecoveryInput]);

  const toggleRecoveryMode = (): void => {
    setShowRecoveryInput(!showRecoveryInput);
    setCode("");
  };

  return (
    <AuthLayout
      title={authConfigContent.title}
      description={authConfigContent.description}
    >
      <Head title="Two-Factor Authentication" />

      <div className="space-y-6">
        {/*
        <Form
          action="/login"
          method="post"
          className="space-y-4"
          resetOnError
          resetOnSuccess={!showRecoveryInput}
        >
          {({ errors, processing, clearErrors }) => (
            <>
              {showRecoveryInput ? (
                <>
                  <Input
                    name="recovery_code"
                    type="text"
                    placeholder="Enter recovery code"
                    autoFocus={showRecoveryInput}
                    required
                  />
                  <InputError message={errors.recovery_code} />
                </>
              ) : (
                <div className="flex flex-col items-center justify-center space-y-3 text-center">
                  <div className="flex w-full items-center justify-center">
                    <InputOTP
                      name="code"
                      maxLength={OTP_MAX_LENGTH}
                      value={code}
                      onChange={(value) => setCode(value)}
                      disabled={processing}
                      pattern={REGEXP_ONLY_DIGITS}
                    >
                      <InputOTPGroup>
                        {Array.from({ length: OTP_MAX_LENGTH }, (_, index) => (
                          <InputOTPSlot key={index} index={index} />
                        ))}
                      </InputOTPGroup>
                    </InputOTP>
                  </div>
                  <InputError message={errors.code} />
                </div>
              )}

              <Button type="submit" className="w-full" disabled={processing}>
                Continue
              </Button>

              <div className="text-center text-sm text-muted-foreground">
                <span>or you can </span>
                  <button
                  type="button"
                  className="cursor-pointer text-foreground underline decoration-neutral-300 underline-offset-4 transition-colors duration-300 ease-out hover:decoration-current! dark:decoration-neutral-500"
                  onClick={() => toggleRecoveryMode()}
                >
                  {authConfigContent.toggleText}
                </button>
              </div>
            </>
          )}
        </Form>
        */}

        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <>
            {showRecoveryInput ? (
              <>
                <form.Field
                  name="recovery_code"
                  validators={{
                    // pass a schema or function to validate
                    onChange: ({ value }) =>
                      !value
                        ? "A first name is required"
                        : value.length < 3
                          ? "Recovery code must be at least 3 characters"
                          : undefined,
                    onChangeAsyncDebounceMs: 500,
                    onChangeAsync: async ({ value }) => {
                      await new Promise((resolve) => setTimeout(resolve, 1000));
                      return (
                        value.includes("error") &&
                        'No "error" allowed in Recovery code'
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
                          placeholder="Enter recovery code"
                          autoFocus={showRecoveryInput}
                          required
                        />
                        {isInvalid && (
                          <FieldError
                            errors={field.state.meta.errors.map((error) => ({
                              message: error as string,
                            }))}
                          />
                        )}
                      </Field>
                    );
                  }}
                />
              </>
            ) : (
              <div className="flex flex-col items-center justify-center space-y-3 text-center">
                <form.Field
                  name="code"
                  validators={{
                    // pass a schema or function to validate
                    onChange: ({ value }) =>
                      !value
                        ? "code is required"
                        : value.length < 3
                          ? "code must be at least 3 characters"
                          : undefined,
                    onChangeAsyncDebounceMs: 500,
                    onChangeAsync: async ({ value }) => {
                      await new Promise((resolve) => setTimeout(resolve, 1000));
                      return (
                        value.includes("error") && 'No "error" allowed in code'
                      );
                    },
                  }}
                  children={(field) => {
                    const isInvalid =
                      field.state.meta.isTouched && !field.state.meta.isValid;
                    // Avoid hasty abstractions. Render props are great!
                    return (
                      <div>
                        <Field
                          data-invalid={isInvalid}
                          className="flex w-full items-center justify-center mb-2"
                        >
                          <InputOTP
                            id={field.name}
                            name={field.name}
                            value={field.state.value}
                            onBlur={field.handleBlur}
                            onChange={(value) => field.handleChange(value)}
                            className="mt-1 block w-full"
                            placeholder="Enter code"
                            maxLength={OTP_MAX_LENGTH}
                            pattern={REGEXP_ONLY_DIGITS}
                          >
                            <InputOTPGroup>
                              {Array.from(
                                { length: OTP_MAX_LENGTH },
                                (_, index) => (
                                  <InputOTPSlot key={index} index={index} />
                                ),
                              )}
                            </InputOTPGroup>
                          </InputOTP>
                          {isInvalid && (
                            <FieldError
                              errors={field.state.meta.errors.map((error) => ({
                                message: error as string,
                              }))}
                            />
                          )}
                        </Field>
                      </div>
                    );
                  }}
                />
              </div>
            )}

            <form.Subscribe
              selector={(state) => [state.canSubmit, state.isSubmitting]}
              children={([canSubmit, isSubmitting]) => (
                <Button
                  type="submit"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  Continue
                </Button>
              )}
            />

            <div className="text-center text-sm text-muted-foreground">
              <span>or you can </span>
              <button
                type="button"
                className="cursor-pointer text-foreground underline decoration-neutral-300 underline-offset-4 transition-colors duration-300 ease-out hover:decoration-current! dark:decoration-neutral-500"
                onClick={() => toggleRecoveryMode()}
              >
                {authConfigContent.toggleText}
              </button>
            </div>
          </>
        </form>
      </div>
    </AuthLayout>
  );
}
