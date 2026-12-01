'use client';

import type { ReactNode, SubmitEvent } from 'react';

const MailtoForm = ({ email, children }: { email: string; children: ReactNode }) => {
  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const params = Array.from(
      new FormData(e.currentTarget),
      ([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`
    ).join('&');

    window.location.href = `mailto:${email}?${params}`;
  };

  return (
    <form data-reveal action={`mailto:${email}`} method="get" onSubmit={handleSubmit} className="flex flex-col gap-4">
      {children}
    </form>
  );
};

export default MailtoForm;
