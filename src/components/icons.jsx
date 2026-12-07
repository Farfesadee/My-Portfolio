import React from "react";

const base = (size) => ({
  xmlns: "http://www.w3.org/2000/svg",
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
});

export const GitHubIcon = ({ size = 20, ...rest }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    {...rest}
  >
    <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.53-1.33-1.29-1.68-1.29-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.26 5.68.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.67.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
  </svg>
);

export const LinkedInIcon = ({ size = 20, ...rest }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    {...rest}
  >
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.55V9h3.57v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46C23.2 24 24 23.23 24 22.27V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

export const WhatsAppIcon = ({ size = 20, ...rest }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    {...rest}
  >
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35ZM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88Zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.94L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.24-6.16-3.49-8.4Z" />
  </svg>
);

export const MailIcon = ({ size = 20, ...rest }) => (
  <svg {...base(size)} {...rest}>
    <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
    <path d="m3.5 6.5 8.5 6 8.5-6" />
  </svg>
);

export const PhoneIcon = ({ size = 20, ...rest }) => (
  <svg {...base(size)} {...rest}>
    <path d="M6.2 3h2.4l1.6 4-2 1.3a12 12 0 0 0 5.5 5.5l1.3-2 4 1.6v2.4A2.2 2.2 0 0 1 16.8 18C10.3 18 6 13.7 6 7.2A2.2 2.2 0 0 1 6.2 3Z" />
  </svg>
);

export const MapPinIcon = ({ size = 20, ...rest }) => (
  <svg {...base(size)} {...rest}>
    <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);

export const ArrowUpRight = ({ size = 16, ...rest }) => (
  <svg {...base(size)} {...rest}>
    <path d="M7 17 17 7M8.5 7H17v8.5" />
  </svg>
);

export const ArrowRight = ({ size = 16, ...rest }) => (
  <svg {...base(size)} {...rest}>
    <path d="M4 12h16m-6.5-6.5L20 12l-6.5 6.5" />
  </svg>
);

export const DownloadIcon = ({ size = 16, ...rest }) => (
  <svg {...base(size)} {...rest}>
    <path d="M12 3.5v11m0 0 4-4m-4 4-4-4M4.5 19.5h15" />
  </svg>
);

export const MenuIcon = ({ size = 22, ...rest }) => (
  <svg {...base(size)} {...rest}>
    <path d="M3.5 7h17M3.5 12h17M3.5 17h17" />
  </svg>
);

export const CloseIcon = ({ size = 22, ...rest }) => (
  <svg {...base(size)} {...rest}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const ChatIcon = ({ size = 18, ...rest }) => (
  <svg {...base(size)} {...rest}>
    <path d="M20 15.5a2.5 2.5 0 0 1-2.5 2.5H9l-4 3v-3.6A2.5 2.5 0 0 1 3.5 15V7A2.5 2.5 0 0 1 6 4.5h11.5A2.5 2.5 0 0 1 20 7v8.5Z" />
    <path d="M7.5 9.5h9M7.5 12.5h6" />
  </svg>
);

export const CheckIcon = ({ size = 16, ...rest }) => (
  <svg {...base(size)} {...rest}>
    <path d="m4.5 12.5 5 5 10-11" />
  </svg>
);

export const CopyIcon = ({ size = 16, ...rest }) => (
  <svg {...base(size)} {...rest}>
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M15 6.5A2.5 2.5 0 0 0 12.5 4H6.5A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15" />
  </svg>
);

export const AgentIcon = ({ size = 20, ...rest }) => (
  <svg {...base(size)} {...rest}>
    <rect x="3.5" y="6.5" width="17" height="12" rx="3" />
    <path d="M12 3.5v3M9 12h.01M15 12h.01M9.5 15.5h5" />
  </svg>
);

export const StackIcon = ({ size = 20, ...rest }) => (
  <svg {...base(size)} {...rest}>
    <path d="m12 3.5 8.5 4.5L12 12.5 3.5 8 12 3.5Z" />
    <path d="m3.5 12.5 8.5 4.5 8.5-4.5" />
    <path d="m3.5 16.5 8.5 4.5 8.5-4.5" />
  </svg>
);

export const DataIcon = ({ size = 20, ...rest }) => (
  <svg {...base(size)} {...rest}>
    <ellipse cx="12" cy="6.5" rx="7.5" ry="3" />
    <path d="M4.5 6.5v11c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-11" />
    <path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" />
  </svg>
);

export const AutomationIcon = ({ size = 20, ...rest }) => (
  <svg {...base(size)} {...rest}>
    <path d="M14 3.5 5.5 13H11l-1 7.5L18.5 11H13l1-7.5Z" />
  </svg>
);

