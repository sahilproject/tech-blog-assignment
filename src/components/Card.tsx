import Image from "next/image";
import { BlogPost } from "../types/blog";
import { f } from "../utils/date";
export default function Card({ p, on }: { p: BlogPost; on: () => void }) {
  return (
    <article
      onClick={on}
      tabIndex={0}
      className="border rounded-lg overflow-hidden cursor-pointer hover:shadow"
    >
      <Image
        src={p.photo_url}
        alt={p.title}
        width={400}
        height={250}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="font-bold">{p.title}</h3>
        <time className="text-sm text-gray-500">{f(p.created_at)}</time>
        <p className="text-sm mt-2">{p.description}</p>
      </div>
    </article>
  );
}
