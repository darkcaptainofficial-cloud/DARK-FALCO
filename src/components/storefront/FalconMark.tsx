export default function FalconMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="df-falcon-grad" x1="32" y1="6" x2="32" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3d8bff" />
          <stop offset="0.45" stopColor="#0f6bff" />
          <stop offset="1" stopColor="#0a4cc4" />
        </linearGradient>
      </defs>
      <path d="M32 5 L37.2 14.6 L32 22.2 L26.8 14.6 Z" fill="url(#df-falcon-grad)" />
      <path d="M2.5 10.5 L26.2 24.8 L19.6 31.4 L1 16.4 Z" fill="url(#df-falcon-grad)" />
      <path d="M61.5 10.5 L37.8 24.8 L44.4 31.4 L63 16.4 Z" fill="url(#df-falcon-grad)" />
      <path d="M32 23.5 L39 41.5 L32 59 L25 41.5 Z" fill="url(#df-falcon-grad)" />
      <path d="M32 28.2 L35.6 41 L32 51.4 L28.4 41 Z" fill="#dbe7ff" fillOpacity="0.9" />
    </svg>
  );
}
