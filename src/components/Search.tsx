export default function Search({
  v,
  set,
}: {
  v: string;
  set: (s: string) => void;
}) {
  return (
    <input
      value={v}
      onChange={(e) => set(e.target.value)}
      placeholder="Search articles..."
      className="border p-2 w-full rounded"
    />
  );
}
