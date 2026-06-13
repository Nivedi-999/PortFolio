export default function Icon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label="Nivedi Misal portfolio icon"
    >
      <defs>
        <linearGradient id="g" x1="10" x2="54" y1="8" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#60A5FA" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="#0A0A0A" />
      <path
        d="M32 10l16 8v12c0 10.6-7.3 20-16 25-8.7-5-16-14.4-16-25V18l16-8z"
        fill="url(#g)"
        opacity=".92"
      />
      <path d="M25 32l4.8 4.8L40 26.8" stroke="#06111f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
