// Icons.jsx — Lucide-style 1.5px stroke icons, inlined for offline use.
// Source style: lucide.dev (MIT). Re-drawn minimally for this kit.

export const Icon = ({ d, size = 18, className = '', stroke = 'currentColor' }) => (
  <svg
    width={size} height={size}
    viewBox="0 0 24 24" fill="none"
    stroke={stroke} strokeWidth="1.5"
    strokeLinecap="round" strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {d}
  </svg>
);

export const IconDashboard = (p) => <Icon {...p} d={<><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></>} />;
export const IconCredits   = (p) => <Icon {...p} d={<><rect x="2" y="6" width="20" height="13" rx="2"/><path d="M2 11h20"/><path d="M6 15h4"/></>} />;
export const IconClients   = (p) => <Icon {...p} d={<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>} />;
export const IconCar       = (p) => <Icon {...p} d={<><path d="M5 17h14"/><path d="M7 17l-2-5h14l-2 5"/><path d="M5 12V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"/><circle cx="7" cy="18" r="1.5"/><circle cx="17" cy="18" r="1.5"/></>} />;
export const IconReport    = (p) => <Icon {...p} d={<><path d="M4 20V8l8-5 8 5v12"/><path d="M9 20v-6h6v6"/></>} />;
export const IconLogout    = (p) => <Icon {...p} d={<><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></>} />;
export const IconSearch    = (p) => <Icon {...p} d={<><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></>} />;
export const IconPlus      = (p) => <Icon {...p} d={<><path d="M12 5v14"/><path d="M5 12h14"/></>} />;
export const IconHelp      = (p) => <Icon {...p} d={<><circle cx="12" cy="12" r="10"/><path d="M9.5 9a2.5 2.5 0 1 1 4.5 1.5c-.7.5-2 1-2 2.5"/><path d="M12 17h.01"/></>} />;
export const IconChevron   = (p) => <Icon {...p} d={<><path d="M9 18l6-6-6-6"/></>} />;
export const IconChevronDown = (p) => <Icon {...p} d={<><path d="M6 9l6 6 6-6"/></>} />;
export const IconCheck     = (p) => <Icon {...p} d={<><path d="M20 6L9 17l-5-5"/></>} />;
export const IconX         = (p) => <Icon {...p} d={<><path d="M18 6L6 18"/><path d="M6 6l12 12"/></>} />;
export const IconAlert     = (p) => <Icon {...p} d={<><path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.3 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></>} />;
export const IconInfo      = (p) => <Icon {...p} d={<><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></>} />;
export const IconDownload  = (p) => <Icon {...p} d={<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></>} />;
export const IconPrint     = (p) => <Icon {...p} d={<><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></>} />;
export const IconFile      = (p) => <Icon {...p} d={<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></>} />;
export const IconTrendUp   = (p) => <Icon {...p} d={<><path d="M22 7l-9 9-5-5-7 7"/><path d="M16 7h6v6"/></>} />;
export const IconTrendDown = (p) => <Icon {...p} d={<><path d="M22 17l-9-9-5 5-7-7"/><path d="M16 17h6v-6"/></>} />;
export const IconFilter    = (p) => <Icon {...p} d={<><path d="M3 4h18l-7 9v6l-4 2v-8z"/></>} />;
export const IconMoreH     = (p) => <Icon {...p} d={<><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>} />;
export const IconUser      = (p) => <Icon {...p} d={<><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>} />;
export const IconLock      = (p) => <Icon {...p} d={<><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></>} />;
