export default function SmokeWisp({ className = "" }) {
  return (
    <svg
      className={className}
      width="60"
      height="200"
      viewBox="0 0 60 200"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="smoke-wisp"
        d="M30 200C30 200 10 170 30 150C50 130 30 100 30 100"
        stroke="url(#smokeGrad)"
        strokeWidth="8"
        strokeLinecap="round"
        style={{ animationDelay: "0s" }}
      />
      <path
        className="smoke-wisp"
        d="M30 200C30 200 15 175 30 155C45 135 25 105 30 100"
        stroke="url(#smokeGrad)"
        strokeWidth="6"
        strokeLinecap="round"
        style={{ animationDelay: "2s" }}
      />
      <path
        className="smoke-wisp"
        d="M30 200C30 200 5 165 30 145C55 125 30 100 30 100"
        stroke="url(#smokeGrad)"
        strokeWidth="5"
        strokeLinecap="round"
        style={{ animationDelay: "4s" }}
      />
      <defs>
        <linearGradient id="smokeGrad" x1="30" y1="100" x2="30" y2="200" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F3E9D8" stopOpacity="0" />
          <stop offset="1" stopColor="#F3E9D8" stopOpacity="0.5" />
        </linearGradient>
      </defs>
    </svg>
  );
}
