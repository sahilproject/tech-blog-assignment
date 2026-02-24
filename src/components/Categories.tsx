export default function Categories({
  list,
  active,
  set,
}: {
  list: string[];
  active: string;
  set: (s: string) => void;
}) {
  return (
    <div className="flex gap-2 flex-wrap my-4">
      <button
        onClick={() => set("all")}
        className={active === "all" ? "font-bold" : ""}
      >
        All
      </button>
      {list.map((c) => (
        <button
          key={c}
          onClick={() => set(c)}
          className={active === c ? "font-bold" : ""}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
