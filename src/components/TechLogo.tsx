export function TechLogo({
  name,
  className = "h-6 w-6",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "React":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.05" fill="#087EA4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="#087EA4" strokeWidth="1.45" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(60 12 12)" stroke="#087EA4" strokeWidth="1.45" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(120 12 12)" stroke="#087EA4" strokeWidth="1.45" />
        </svg>
      );
    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.6" fill="#17191F" />
          <path d="M8.4 16.2V7.8L17.1 18.5" stroke="#FFFFFF" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.6 7.8V13.2" stroke="#FFFFFF" strokeWidth="1.65" strokeLinecap="round" />
        </svg>
      );
    case "TypeScript":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2.2" y="2.2" width="19.6" height="19.6" rx="3.8" fill="#3178C6" />
          <path d="M6.2 10.6H12.4M9.3 10.6V17.6" stroke="#FFFFFF" strokeWidth="1.85" strokeLinecap="round" />
          <path d="M17.8 11.4C17.1 10.7 16 10.5 15.1 10.8C14.2 11.1 13.7 11.9 14 12.7C14.3 13.5 15.4 13.7 16.4 14.1C17.4 14.4 18 15.1 17.8 16.1C17.5 17.2 16.3 17.7 15.1 17.6C14.3 17.5 13.7 17.1 13.3 16.6" stroke="#FFFFFF" strokeWidth="1.65" strokeLinecap="round" />
        </svg>
      );
    case "JavaScript":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2.2" y="2.2" width="19.6" height="19.6" rx="3.8" fill="#F7DF1E" />
          <path d="M10.7 10.5V15.9C10.7 17.1 9.8 17.7 8.6 17.6C8 17.5 7.4 17.2 7 16.7" stroke="#17191F" strokeWidth="1.85" strokeLinecap="round" />
          <path d="M17.7 11.4C17 10.7 16 10.5 15.1 10.8C14.3 11.1 13.9 11.9 14.2 12.6C14.5 13.4 15.6 13.6 16.6 14C17.5 14.3 18 15 17.8 16C17.5 17.1 16.4 17.6 15.2 17.5C14.4 17.4 13.8 17 13.4 16.5" stroke="#17191F" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "HTML":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3.2H20L18.5 18.4L12 20.6L5.5 18.4L4 3.2Z" fill="#E34F26" />
          <path d="M12 5.2V18.8L16.8 17.3L18 5.2H12Z" fill="#EF652A" />
          <path d="M7.6 7.5H16.4L16.1 10H10.1L10.3 12.3H15.9L15.4 16.3L12 17.3L8.6 16.3L8.4 13.9" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "CSS":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3.2H20L18.5 18.4L12 20.6L5.5 18.4L4 3.2Z" fill="#1572B6" />
          <path d="M12 5.2V18.8L16.8 17.3L18 5.2H12Z" fill="#33A9DC" />
          <path d="M7.8 7.8H16.2L15.8 11.2H9.3L9.6 14.1L12 15L14.4 14.1L14.7 12.2" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 6C9.3 6 7.6 7.3 7 10C7.9 8.7 9 8.2 10.3 8.5C11.1 8.7 11.6 9.3 12.2 9.9C13.1 10.8 14.2 11.9 16.5 11.9C19.2 11.9 20.9 10.6 21.5 7.9C20.6 9.2 19.5 9.7 18.2 9.4C17.4 9.2 16.9 8.6 16.3 8C15.4 7.1 14.3 6 12 6ZM7.5 12C4.8 12 3.1 13.3 2.5 16C3.4 14.7 4.5 14.2 5.8 14.5C6.6 14.7 7.1 15.3 7.7 15.9C8.6 16.8 9.7 17.9 12 17.9C14.7 17.9 16.4 16.6 17 13.9C16.1 15.2 15 15.7 13.7 15.4C12.9 15.2 12.4 14.6 11.8 14C10.9 13.1 9.8 12 7.5 12Z"
            fill="#06B6D4"
          />
        </svg>
      );
    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2.4L20.3 7.2V16.8L12 21.6L3.7 16.8V7.2L12 2.4Z" fill="#339933" fillOpacity="0.14" stroke="#339933" strokeWidth="1.75" />
          <path d="M9.4 15.1V8.9L14.6 15.1V8.9" stroke="#2F852F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Express.js":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2.2" y="4.5" width="19.6" height="15" rx="4" fill="#F8FAFC" stroke="#17191F" strokeWidth="1.5" />
          <path d="M6.4 14.6C6.4 11.4 8.3 9.4 10.4 9.4C11.9 9.4 12.8 10.5 12.8 12H6.7" stroke="#17191F" strokeWidth="1.55" strokeLinecap="round" />
          <path d="M14.2 9.6L18.2 14.6M18.2 9.6L14.2 14.6" stroke="#1D4ED8" strokeWidth="1.65" strokeLinecap="round" />
        </svg>
      );
    case "REST APIs":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="5.8" cy="12" r="2.6" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.75" />
          <circle cx="18.2" cy="6.8" r="2.6" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.75" />
          <circle cx="18.2" cy="17.2" r="2.6" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.75" />
          <path d="M8.3 10.9L15.7 7.8M8.3 13.1L15.7 16.2" stroke="#475569" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "MongoDB":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2.8C12 2.8 17.4 8 17.4 13.1C17.4 16.5 15 19.3 12 20.6C9 19.3 6.6 16.5 6.6 13.1C6.6 8 12 2.8 12 2.8Z" fill="#47A248" fillOpacity="0.18" stroke="#15803D" strokeWidth="1.7" />
          <path d="M12 7.2V21.2" stroke="#15803D" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "MySQL":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.4" rx="7.2" ry="2.8" fill="#E0F2FE" stroke="#00758F" strokeWidth="1.7" />
          <path d="M4.8 6.4V17.6C4.8 19.1 8 20.4 12 20.4C16 20.4 19.2 19.1 19.2 17.6V6.4" stroke="#00758F" strokeWidth="1.7" />
          <path d="M4.8 12C4.8 13.5 8 14.8 12 14.8C16 14.8 19.2 13.5 19.2 12" stroke="#F29111" strokeWidth="1.5" />
        </svg>
      );
    case "Git":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2.6L21.4 12L12 21.4L2.6 12L12 2.6Z" fill="#F05032" fillOpacity="0.14" stroke="#F05032" strokeWidth="1.6" />
          <circle cx="10.2" cy="10.2" r="1.55" fill="#F05032" />
          <circle cx="14.6" cy="12" r="1.55" fill="#F05032" />
          <circle cx="10.2" cy="15.4" r="1.55" fill="#F05032" />
          <path d="M10.2 11.7V13.9M11.4 10.8L13.3 11.6" stroke="#F05032" strokeWidth="1.5" />
        </svg>
      );
    case "GitHub":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.6C6.8 2.6 2.6 6.8 2.6 12C2.6 16.2 5.3 19.7 9.1 20.9C9.6 21 9.7 20.7 9.7 20.4V18.6C7.1 19.2 6.5 17.4 6.5 17.4C6.1 16.3 5.5 16 5.5 16C4.7 15.4 5.6 15.4 5.6 15.4C6.5 15.5 7 16.4 7 16.4C7.8 17.8 9.1 17.4 9.7 17.2C9.8 16.6 10 16.2 10.3 15.9C8.2 15.7 6 14.9 6 11.2C6 10.2 6.4 9.3 7 8.7C6.9 8.4 6.6 7.4 7.1 6.1C7.1 6.1 7.9 5.8 9.7 7C10.5 6.8 11.2 6.7 12 6.7C12.8 6.7 13.5 6.8 14.3 7C16.1 5.8 16.9 6.1 16.9 6.1C17.4 7.4 17.1 8.4 17 8.7C17.6 9.3 18 10.2 18 11.2C18 14.9 15.8 15.7 13.7 15.9C14 16.2 14.3 16.8 14.3 17.7V20.4C14.3 20.7 14.5 21 15 20.9C18.7 19.7 21.4 16.2 21.4 12C21.4 6.8 17.2 2.6 12 2.6Z"
            fill="#17191F"
          />
        </svg>
      );
    case "Postman":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.4" fill="#FF6C37" fillOpacity="0.14" stroke="#FF6C37" strokeWidth="1.7" />
          <path d="M8.3 14.7L15.7 8.3L13.7 15.7L11.5 13.1L8.3 14.7Z" fill="#FF6C37" />
        </svg>
      );
    case "Figma":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M9 3.4H12V9H9C7.4 9 6.2 7.8 6.2 6.2C6.2 4.6 7.4 3.4 9 3.4Z" fill="#F24E1E" />
          <path d="M12 3.4H15C16.6 3.4 17.8 4.6 17.8 6.2C17.8 7.8 16.6 9 15 9H12V3.4Z" fill="#FF7262" />
          <path d="M9 9H12V14.6H9C7.4 14.6 6.2 13.4 6.2 11.8C6.2 10.2 7.4 9 9 9Z" fill="#A259FF" />
          <circle cx="14.9" cy="11.8" r="2.8" fill="#1ABCFE" />
          <path d="M9 14.6H12V17.4C12 19 10.8 20.2 9.2 20.2C7.6 20.2 6.4 19 6.4 17.4C6.4 15.8 7.6 14.6 9 14.6Z" fill="#0ACF83" />
        </svg>
      );
    case "Vercel":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 4.2L21.2 19.8H2.8L12 4.2Z" fill="#17191F" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="4" stroke="#1D4ED8" strokeWidth="1.8" />
        </svg>
      );
  }
}
