import { useState, useEffect, ReactNode } from "react";

export const Head = ({
  title,
  children,
}: {
  title?: string;
  children?: ReactNode;
}) => {
  useEffect(() => {
    if (title) document.title = title;
  }, [title]);
  return null;
};

export const usePage = <
  T extends Record<string, unknown> = Record<string, unknown>,
>() => {
  return {
    props: {
      auth: {
        user: {
          id: 1,
          name: "Demo User",
          email: "demo@example.com",
          profile_photo_url: "",
          email_verified_at: "2023-01-01",
        },
      },
      errors: {},
      jetstream: {
        managesProfilePhotos: false,
      },
    } as unknown as T & { auth: any; errors: any; jetstream: any },
    url: window.location.pathname,
  };
};

export type PageProps<
  T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
  auth: {
    user: {
      id: number;
      name: string;
      email: string;
      profile_photo_url?: string;
      email_verified_at?: string | null;
      [key: string]: any;
    };
  };
  [key: string]: unknown;
};
