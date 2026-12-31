export default function Flag({ className = "h-4 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 18" className={`${className} rounded-[2px] ring-1 ring-black/10`} role="img" aria-label="Bangladesh flag">
      <rect width="30" height="18" fill="#006a4e" />
      <circle cx="13.2" cy="9" r="5.4" fill="#f42a41" />
    </svg>
  );
}
