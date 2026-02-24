# SEO Optimized Blog – Next.js Project

A modern blog platform built using Next.js focusing on performance, SEO, and user experience. The project includes article search, filtering, modal view for full content, optimized images, and structured data for better search engine visibility.

---

# Author

 Name: Sahil Rahaman
 Role: Frontend Developer
Project Type: SEO Optimized Blog Website

---

# Technologies Used

* Next.js
* React
* JavaScript
* Tailwind CSS
* JSON-LD Structured Data
* Lighthouse
* Vercel / Local Development

---

# Features

* Responsive blog layout
* Hero section on homepage
* Article search functionality
* Category / keyword filtering
* Modal popup for full article
* Close modal with:

  * X button
  * ESC key
  * Click outside
* SEO optimized meta tags
* Structured data implementation
* Optimized images with lazy loading

---

# Lighthouse Audit

Lighthouse tests were conducted to evaluate performance and SEO.

Screenshots are stored in:

```
/screenshots
```

### Performance

![Performance](./screenshots/performance.png)

### Accessibility

![Accessibility](./screenshots/accessibility.png)

### Best Practices

![Best Practices](./screenshots/best-practices.png)

### SEO

![SEO](./screenshots/seo.png)

---

# SEO Strategy

## Meta Tags Implementation

The following tags were implemented to improve search visibility and sharing:

* Page title
* Meta description
* Open Graph tags
* Twitter cards
* Canonical URLs

Example:

```
<title>SEO Optimized Blog</title>
<meta name="description" content="A fast and SEO optimized blog built with Next.js" />
<meta property="og:title" content="SEO Optimized Blog" />
<meta property="og:description" content="Next.js blog with structured data and performance optimization" />
<meta property="og:type" content="website" />
```

These help search engines and social platforms understand the page content.

---

# Semantic HTML Structure

Semantic HTML improves accessibility and SEO.

Used elements include:

* header
* nav
* main
* section
* article
* footer

Each blog post is wrapped inside an **article** element so search engines clearly identify content blocks.

---

# Structured Data (JSON-LD)

Structured data helps search engines better interpret the site.

### WebSite Schema

Added on the homepage to describe the website and its purpose.

### Article Schema

Added for blog posts including:

* Headline
* Author
* Publish date
* Description
* Image

This increases chances of appearing in rich search results.

---

# Image Optimization

All images use the Next.js Image component.

Benefits:

* Automatic optimization
* Responsive sizes
* Lazy loading
* Faster page load

Example:

```
<Image
  src="/images/blog-cover.jpg"
  alt="Developer working on SEO optimized website"
  width={800}
  height={500}
/>
```

Each image includes descriptive alt text for accessibility and SEO.

---

# Performance Optimizations

Steps taken to improve performance:

* Lazy loading images
* Optimized image formats
* Reduced unnecessary rendering
* Clean component structure
* Lightweight layout

These helped achieve high Lighthouse scores.

---

# Search and Filter Implementation

Articles are filtered dynamically based on user input.

Process:

1. User types in search bar
2. Input state updates
3. Articles array is filtered
4. Matching articles are displayed

Example logic:

```
const filteredArticles = articles.filter(article =>
  article.title.toLowerCase().includes(search.toLowerCase())
)
```

This improves usability and helps users find content quickly.

---

# Challenges Faced

### Modal Overflow Issue

The article modal initially cut off content and hid the close button.

**Solution**

* Added padding inside modal
* Enabled vertical scrolling
* Positioned close button properly

### SEO Validation

Ensuring correct structured data format required testing with validation tools.

### Responsive Layout

Adjusting layout spacing and readability across devices took several iterations.

---

# Folder Structure

```
/components
/pages
/public
/screenshots
/styles
```

---

# Run the Project

Install dependencies:

```
npm install
```

Start development server:

```
npm run dev
```

Open in browser:

```
http://localhost:3000
```

---

# Future Improvements

* Pagination for articles
* Tag-based filtering
* Dark mode
* Blog CMS integration
