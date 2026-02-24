import { ApiResponse } from "../types/blog";
export async function getBlogs(): Promise<ApiResponse> {
  const r = await fetch(
    "https://api.slingacademy.com/v1/sample-data/blog-posts?offset=0&limit=10",
    { cache: "no-store" }
  );
  if (!r.ok) throw new Error("api error");
  return r.json();
}
