import Header from "../components/Header";
import Grid from "../components/Grid";
import { getBlogs } from "../lib/api";
import Hero from "../components/Hero";

export default async function Page() {
  const data = await getBlogs();

  return (
    <>
      <Header />

      <main>
        <Hero />

        <section className="max-w-6xl mx-auto p-6">
       <Grid posts={data?.blogs ?? []} />    
    </section>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Tech Blog",
              url: "http://localhost:3000",
              potentialAction: {
                "@type": "SearchAction",
                target: "http://localhost:3000/?search={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </main>

      <footer className="text-center p-6 border-t">© 2026 Tech Blog</footer>
    </>
  );
}
