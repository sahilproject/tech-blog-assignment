import { ApiResponse } from "../types/blog";

export async function getBlogs(): Promise<ApiResponse> {
  try {
    const res = await fetch(
      "https://api.slingacademy.com/v1/sample-data/blog-posts?offset=0&limit=10",
      {
        cache: "no-store",
      }
    );

    const data = await res.json();

    return data;
  } catch (error) {
    console.error("Fetch failed:", error);

    return {
      success: false,
      total_blogs: 0,
      message: "error",
      offset: 0,
      limit: 10,
      blogs: [],
    };
  }
}