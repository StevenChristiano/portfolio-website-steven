export function DimOverlay({ active }: { active: boolean }) {
  return (
    <div
      className={`fixed inset-0  pointer-events-none transition-opacity duration-500 ${
        active ? "opacity-0" : "opacity-100"
      }`}
    />
  );
}
