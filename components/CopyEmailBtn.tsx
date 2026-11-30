'use client';

import { useEffect, useRef, useState } from 'react';

import { CheckIcon, CopyIcon } from '@phosphor-icons/react/dist/ssr';

const CopyEmailBtn = ({ email }: { email: string }) => {
  const [copied, setCopied] = useState(false);

  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return;
    }

    setCopied(true);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setCopied(false), 2000);
  };

  const Icon = copied ? CheckIcon : CopyIcon;

  return (
    <button type="button" className="button" onClick={handleClick}>
      <Icon className="shrink-0" weight="bold" />
      <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
    </button>
  );
};

export default CopyEmailBtn;
