import { useEffect, useState } from 'react';
import type { Branch } from '../data/company';
import { scheduledStatus } from '../utils/links';

/** Live opening status from published hours (Africa/Lusaka), refreshed every minute. Renders nothing if hours are unpublished. */
export function BranchStatus({ branch, compact, prefix }: { branch: Branch; compact?: boolean; prefix?: string }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const t = window.setInterval(() => setNow(new Date()), 60_000); return () => window.clearInterval(t); }, []);
  const status = scheduledStatus(branch, now);
  if (!status) return null;
  return <span className={`status ${status.state}`}>{prefix && <span>{prefix}</span>}{compact ? status.short : status.label}</span>;
}
