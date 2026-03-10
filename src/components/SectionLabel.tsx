export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block text-accent-coral text-sm font-semibold uppercase tracking-widest mb-4">
      {children}
    </span>
  );
}
