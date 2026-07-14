import Link from "next/link";
import { categories, getSignalsByCategory, slugifyCategory } from "@/lib/signals";

export function CategoryLinks() {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {categories.map((category) => {
        const slug = slugifyCategory(category);
        return (
          <Link
            key={category}
            href={`/categories/${slug}`}
            className="shrink-0 border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:border-emerald-600 hover:text-emerald-700"
          >
            {category} ({getSignalsByCategory(slug).length})
          </Link>
        );
      })}
    </div>
  );
}
