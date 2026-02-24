import { ApiResponse } from "../types/blog";

export async function getBlogs(): Promise<ApiResponse> {
  try {
    const r = await fetch(
      "https://api.slingacademy.com/v1/sample-data/blog-posts?offset=0&limit=10",
      {
        next: { revalidate: 60 },
      }
    );

    if (!r.ok) {
      return {
        success: false,
        total_blogs: 0,
        message: "failed",
        offset: 0,
        limit: 10,
        blogs: [],
      };
    }

    return r.json();
  } catch (error) {
    console.error(error);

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