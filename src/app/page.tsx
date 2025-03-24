import Link from 'next/link'

export default function Home() {
  return (
    <div className="flex flex-col  items-center justify-items-center min-h-screen p-8 pb-20 gap-8 font-[family-name:var(--font-geist-sans)]">
      <h1 className="text-4xl border w-3/6  p-8">{process.env.NEXT_PUBLIC_SITE_OWNER}'s Blog Post</h1>
      <HomePagePosts posts={blogPostsRecent} typeOfPosts='Recent' />
      <HomePagePosts posts={blogPostsFavorites} typeOfPosts='Favorite' />
    </div>
  );
}

function HomePagePosts({ posts, typeOfPosts }: { posts: any, typeOfPosts: string }) {
  return (
    <div className="flex flex-col  w-3/6 border p-8">
      <h1 className=' border p-4 rounded-sm w-3/6 text-2xl'>{typeOfPosts} Blog Posts</h1>
      <ul className='flex flex-col p-8 gap-4 '>
        {posts.map((post: any) =>
          <li key={post.id}>
            <Link
              className=''
              href={`/posts/${post.id}`}>
              {post.title}
            </Link>
          </li>
        )}
      </ul>
    </div>
  )
}



const blogPostsRecent = [
  {
    id: 1,
    title: "Why TypeScript is Amazing",
    content: [
      "TypeScript has revolutionized the way we write JavaScript by adding static typing and modern language features. The intelligent autocomplete and error detection have saved me countless hours of debugging time. The interfaces and type systems make large-scale applications much more maintainable.",
      "One of the best features of TypeScript is its seamless integration with modern development tools and frameworks. The compiler catches potential errors before they reach production, making our applications more reliable. Plus, the type inference system is incredibly smart and reduces the need for explicit type annotations.",
      "The TypeScript ecosystem continues to grow with excellent community support and documentation. The ability to use decorators and advanced type features makes object-oriented programming a breeze. Additionally, the constant updates and improvements from the TypeScript team keep making the language better."
    ],
    date: "2024-01-01"
  },
  {
    id: 2,
    title: "Vercel's Game-Changing Development Platform",
    content: [
      "Vercel has transformed the way we deploy and manage web applications with its intuitive platform and incredible performance. Their edge network ensures lightning-fast content delivery to users worldwide. The seamless integration with Git makes deployments effortless and reliable.",
      "The development experience on Vercel is unmatched with features like preview deployments and instant rollbacks. Their serverless functions make backend development simple and scalable. The analytics and monitoring tools provide valuable insights into application performance.",
      "Vercel's commitment to the developer community is evident in their open-source contributions and excellent documentation. Their support for popular frameworks like Next.js has created an amazing developer ecosystem. The platform continues to innovate with features like image optimization and edge functions."
    ],
    date: "2024-01-02"
  },
  {
    id: 3,
    title: "The Power of React Hooks",
    content: [
      "React Hooks have simplified state management and lifecycle methods in functional components. They provide a more intuitive way to handle component logic and side effects.",
      "useState and useEffect are fundamental hooks that every React developer should master. They make it easy to maintain component state and handle side effects efficiently.",
      "Custom hooks allow for excellent code reuse and abstraction of complex logic. They've become an essential tool in modern React development."
    ],
    date: "2024-01-03"
  },
  {
    id: 4,
    title: "Next.js 14: A New Era",
    content: [
      "Next.js 14 brings revolutionary features like Server Components and improved routing. These changes make building performant web applications easier than ever.",
      "The new App Router provides a more intuitive way to handle routing and layouts. It's a game-changer for complex applications.",
      "Server Actions and improved caching mechanisms show how Next.js continues to push web development forward."
    ],
    date: "2024-01-04"
  }
];

const blogPostsFavorites = [
  {
    id: 5,
    title: "Understanding Web Performance",
    content: [
      "Web performance is crucial for user experience and SEO. Understanding key metrics and optimization techniques is essential for modern web development.",
      "Tools like Lighthouse and Web Vitals help measure and improve performance. They provide valuable insights into areas that need optimization.",
      "Performance optimization is an ongoing process that requires constant monitoring and updates."
    ],
    date: "2023-12-15"
  },
  {
    id: 6,
    title: "The Art of Clean Code",
    content: [
      "Writing clean, maintainable code is a crucial skill for any developer. It makes collaboration easier and reduces technical debt.",
      "Following principles like DRY and SOLID helps create more robust and scalable applications.",
      "Regular code reviews and refactoring sessions help maintain code quality over time."
    ],
    date: "2023-12-20"
  }
];