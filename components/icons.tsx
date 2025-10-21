import React from 'react';

const iconProps = {
  className: "w-6 h-6",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round"
} as const;

// Fix: Added `|| ''` to prevent an undefined className from becoming the string "undefined".
export const PowerIcon: React.FC<{className?: string}> = ({className}) => (
  <svg {...iconProps} className={`${iconProps.className} ${className || ''}`}>
    <path d="M12 2v10" />
    <path d="M18.4 6.6a9 9 0 1 1-12.77.04" />
  </svg>
);

export const UserCircleIcon: React.FC = () => (
  <svg {...iconProps}>
    <path d="M5.52 19c.64-2.2 1.84-3 3.22-3h6.52c1.38 0 2.58.8 3.22 3" />
    <circle cx="12" cy="10" r="3" />
    <circle cx="12" cy="12" r="10" />
  </svg>
);

export const KeyIcon: React.FC = () => (
  <svg {...iconProps}>
    <path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4" />
  </svg>
);

// Fix: Updated component to accept a `className` prop to resolve the type error.
export const RefreshIcon: React.FC<{className?: string}> = ({className}) => (
  <svg {...iconProps} className={`${iconProps.className} ${className || ''}`}>
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

export const ArrowRightIcon: React.FC = () => (
    <svg {...iconProps} strokeWidth="3">
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
    </svg>
);

export const PhoneOffIcon: React.FC = () => (
    <svg {...iconProps}>
        <path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2.05v1.59a2 2 0 0 1-2.21 1.95 18.23 18.23 0 0 1-15.26-15.26 2 2 0 0 1 1.95-2.21h1.59a2 2 0 0 1 2.05 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91" />
        <line x1="22" x2="2" y1="2" y2="22" />
    </svg>
);

export const MessageSquareIcon: React.FC = () => (
    <svg {...iconProps}>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
);

export const MoreVerticalIcon: React.FC = () => (
    <svg {...iconProps}>
        <circle cx="12" cy="12" r="1" />
        <circle cx="12" cy="5" r="1" />
        <circle cx="12" cy="19" r="1" />
    </svg>
);

export const LockIcon: React.FC = () => (
  <svg {...iconProps} className="w-5 h-5">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);

export const ChevronUpIcon: React.FC = () => (
    <svg {...iconProps}>
        <path d="m18 15-6-6-6 6" />
    </svg>
);

export const ChevronDownIcon: React.FC = () => (
    <svg {...iconProps}>
        <path d="m6 9 6 6 6-6" />
    </svg>
);

export const ChevronLeftIcon: React.FC = () => (
    <svg {...iconProps}>
        <path d="m15 18-6-6 6-6" />
    </svg>
);

export const ArrowLeftIcon: React.FC = () => (
  <svg {...iconProps}>
    <path d="M19 12H5" />
    <path d="m12 19-7-7 7-7" />
  </svg>
);

export const ChevronRightIcon: React.FC = () => (
    <svg {...iconProps}>
        <path d="m9 18 6-6-6-6" />
    </svg>
);

export const XIcon: React.FC = () => (
    <svg {...iconProps}>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
);

export const SendIcon: React.FC = () => (
    <svg {...iconProps}>
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
);

export const HistoryIcon: React.FC = () => (
    <svg {...iconProps}>
        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
    </svg>
);

export const HelpCircleIcon: React.FC = () => (
    <svg {...iconProps}>
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
);

export const QrCodeIcon: React.FC = () => (
    <svg {...iconProps}>
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
    </svg>
);

export const MicIcon: React.FC = () => (
    <svg {...iconProps}>
        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <line x1="12" y1="19" x2="12" y2="23" />
    </svg>
);

export const VideoIcon: React.FC = () => (
    <svg {...iconProps} className="w-5 h-5">
        <path d="m22 8-6 4 6 4V8Z" />
        <rect x="2" y="6" width="14" height="12" rx="2" ry="2" />
    </svg>
);

export const FileIcon: React.FC<{className?: string}> = ({className}) => (
    <svg {...iconProps} className={`${iconProps.className} ${className || ''}`}>
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <polyline points="14 2 14 8 20 8" />
    </svg>
);

export const ClipboardIcon: React.FC = () => (
    <svg {...iconProps} className="w-5 h-5">
        <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    </svg>
);

export const ClockIcon: React.FC<{className?: string}> = ({className}) => (
    <svg {...iconProps} className={`${iconProps.className} ${className || ''}`}>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
    </svg>
);

export const DownloadIcon: React.FC = () => (
    <svg {...iconProps}>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
);

export const CheckIcon: React.FC = () => (
    <svg {...iconProps} className="w-5 h-5">
        <polyline points="20 6 9 17 4 12" />
    </svg>
);