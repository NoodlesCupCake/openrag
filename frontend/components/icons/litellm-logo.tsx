export default function LiteLLMLogo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      {...props}
    >
      <title>LiteLLM Logo</title>
      {/* Gateway/proxy motif: a hub routing to multiple model endpoints */}
      <circle cx="3" cy="8" r="1.6" fill="currentColor" />
      <circle cx="13" cy="3" r="1.6" fill="currentColor" />
      <circle cx="13" cy="8" r="1.6" fill="currentColor" />
      <circle cx="13" cy="13" r="1.6" fill="currentColor" />
      <path
        d="M4.4 8H8M8 8L11.6 3M8 8H11.6M8 8L11.6 13"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
