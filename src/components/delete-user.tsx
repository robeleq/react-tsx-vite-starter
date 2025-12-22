import HeadingSmall from "@/components/heading-small";
import InputError from "@/components/input-error";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useRef } from "react";

import { useForm } from "@tanstack/react-form";
import { FieldLabel } from "@/components/ui/field";

import { z } from "zod";

const validationSchema = z.object({
  password: z.string().min(4).max(24),
});

export default function DeleteUser() {
  const passwordInput = useRef<HTMLInputElement>(null);

  const form = useForm({
    defaultValues: {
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
    <div className="space-y-6">
      <HeadingSmall
        title="Delete account"
        description="Delete your account and all of its resources"
      />
      <div className="space-y-4 rounded-lg border border-red-100 bg-red-50 p-4 dark:border-red-200/10 dark:bg-red-700/10">
        <div className="relative space-y-0.5 text-red-600 dark:text-red-100">
          <p className="font-medium">Warning</p>
          <p className="text-sm">
            Please proceed with caution, this cannot be undone.
          </p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="destructive" data-test="delete-user-button">
              Delete account
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogTitle>
              Are you sure you want to delete your account?
            </DialogTitle>
            <DialogDescription>
              Once your account is deleted, all of its resources and data will
              also be permanently deleted. Please enter your password to confirm
              you would like to permanently delete your account.
            </DialogDescription>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
                form.handleSubmit();
              }}
              className="space-y-6"
            >
              <>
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
                        await new Promise((resolve) =>
                          setTimeout(resolve, 1000),
                        );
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
                          <FieldLabel htmlFor={field.name}>
                            Password:
                          </FieldLabel>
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

                <form.Subscribe
                  selector={(state) => [state.canSubmit, state.isSubmitting]}
                  children={([canSubmit, isSubmitting]) => (
                    <DialogFooter className="gap-2">
                      <DialogClose asChild>
                        <Button variant="secondary" onClick={() => {}}>
                          Cancel
                        </Button>
                      </DialogClose>

                      <Button
                        variant="destructive"
                        disabled={!canSubmit}
                        asChild
                      >
                        <button
                          type="submit"
                          data-test="confirm-delete-user-button"
                        >
                          Delete account
                        </button>
                      </Button>
                    </DialogFooter>
                  )}
                />
              </>
            </form>
            {/*
            <Form
              method="post"
              action="/profile/delete"
              options={{
                preserveScroll: true,
              }}
              onError={() => passwordInput.current?.focus()}
              resetOnSuccess
              className="space-y-6"
            >
              {({ resetAndClearErrors, processing, errors }) => (
                <>
                  <div className="grid gap-2">
                    <Label htmlFor="password" className="sr-only">
                      Password
                    </Label>

                    <Input
                      id="password"
                      type="password"
                      name="password"
                      ref={passwordInput}
                      placeholder="Password"
                      autoComplete="current-password"
                    />

                    <InputError message={errors.password} />
                  </div>

                  <DialogFooter className="gap-2">
                    <DialogClose asChild>
                      <Button
                        variant="secondary"
                        onClick={() => resetAndClearErrors()}
                      >
                        Cancel
                      </Button>
                    </DialogClose>

                    <Button variant="destructive" disabled={processing} asChild>
                      <button
                        type="submit"
                        data-test="confirm-delete-user-button"
                      >
                        Delete account
                      </button>
                    </Button>
                  </DialogFooter>
                </>
              )}
            </Form>
            */}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
