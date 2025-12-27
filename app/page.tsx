export default function Home() {
  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-gray-800/50 animate-fade-in">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <p className="text-center text-sm md:text-base text-gray-300">
            <span className="text-appwrite font-medium">
              Your Developer Advocate
            </span>
            <span className="mx-2 text-gray-500">-</span>
            <span className="text-white">Emmanuella Ubokabasi</span>
          </p>
        </div>
      </nav>

      <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-black relative">
        {/* Dot pattern overlay */}
        <div
          className="fixed inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255, 255, 255, 0.4) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            backgroundPosition: "0 0",
          }}
        />
        <div className="relative z-10">
          {/* Hero Section */}
          <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 md:pt-32 md:pb-24">
            <div className="text-center mb-16">
              <div className="inline-block mb-6 animate-fade-in-up animate-delay-100">
                <span className="text-sm font-semibold text-appwrite bg-appwrite/20 border border-appwrite/30 px-4 py-2 rounded-full">
                  Powered by Appwrite
                </span>
              </div>
              {/* Profile Image */}
              <div className="mb-6 animate-fade-in-up animate-delay-150">
                <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto">
                  <img
                    src="/my%20picture.jpg"
                    alt="Emmanuella Ubokabasi Etop-Essien"
                    className="w-full h-full rounded-full object-cover object-center border-4 border-appwrite/30 shadow-lg shadow-appwrite/20 brightness-110 contrast-110"
                    style={{
                      objectPosition: "center top",
                    }}
                  />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight animate-fade-in-up animate-delay-200">
                Emmanuella Ubokabasi Etop-Essien
              </h1>
              <p
                className="text-xl md:text-2xl text-gray-300 mb-6 font-medium"
                style={{
                  textShadow:
                    "0 0 20px rgba(253, 54, 110, 0.3), 0 0 40px rgba(253, 54, 110, 0.2)",
                }}
              >
                <span className="inline-block animate-word-reveal animate-delay-300">
                  Developer Advocate
                </span>
                <span className="mx-2 text-gray-500">|</span>
                <span className="inline-block animate-word-reveal animate-delay-400">
                  Engineer
                </span>
                <span className="mx-2 text-gray-500">|</span>
                <span className="inline-block animate-word-reveal animate-delay-500">
                  Technical Educator
                </span>
              </p>
              <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed animate-fade-in-up animate-delay-400">
                I learn by building, teaching, and engaging with developer
                communities. Every project is an opportunity to deepen
                understanding and share knowledge that helps others build better
                software.
              </p>
            </div>
          </section>

          {/* Why Appwrite Section */}
          <section className="max-w-3xl mx-auto px-6 mb-16">
            <h2 className="text-3xl font-bold text-white mb-6 text-center tracking-tight animate-fade-in-up animate-delay-200">
              Why Appwrite
            </h2>
            <div className="bg-gray-800/50 rounded-xl shadow-sm p-8 border border-gray-700/50 hover:border-appwrite/50 hover:shadow-xl hover:shadow-appwrite/10 transition-all duration-500 animate-slide-in-from-left animate-delay-300">
              <p className="text-gray-300 leading-relaxed text-lg">
                I&apos;m drawn to tools that reduce friction for developers and
                enable them to focus on what matters most—building great
                products. Appwrite provides that! Appwrite aligns perfectly with
                my habit of learning deeply, building demos, and teaching
                publicly. I want to contribute not just as a user, but as a
                community-focused advocate who helps developers discover the
                power of appwrite&apos;s solutions. The opportunity to bridge
                the gap between complex infrastructure and developer experience
                is exactly where I thrive.
              </p>
            </div>
          </section>

          {/* Why I'm a Good Fit */}
          <section className="max-w-3xl mx-auto px-6 mb-16">
            <h2 className="text-3xl font-bold text-white mb-6 text-center tracking-tight animate-fade-in-up animate-delay-300">
              Why I&apos;m a Good Fit
            </h2>
            <div className="bg-gray-800/50 rounded-xl shadow-sm p-8 border border-gray-700/50 hover:border-appwrite/50 hover:shadow-xl hover:shadow-appwrite/10 transition-all duration-500 animate-slide-in-from-right animate-delay-400">
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-start animate-fade-in-up animate-delay-500">
                  <span className="text-appwrite mr-3 mt-1 font-bold text-xl animate-checkmark-pop animate-delay-500">
                    ✓
                  </span>
                  <span className="text-lg">
                    I&apos;m eager and willing to learn.I enjoying learning, I
                    build/explore and I teach.
                  </span>
                </li>
                <li className="flex items-start animate-fade-in-up animate-delay-600">
                  <span className="text-appwrite mr-3 mt-1 font-bold text-xl animate-checkmark-pop animate-delay-600">
                    ✓
                  </span>
                  <span className="text-lg">
                    I adapt quickly to new tools and ecosystems, with experience
                    in React, React Native, Go, and Next.js
                  </span>
                </li>
                <li className="flex items-start animate-fade-in-up animate-delay-700">
                  <span className="text-appwrite mr-3 mt-1 font-bold text-xl animate-checkmark-pop animate-delay-700">
                    ✓
                  </span>
                  <span className="text-lg">
                    I actively engage developer communities and share learnings
                    publicly through content creation
                  </span>
                </li>
                <li className="flex items-start animate-fade-in-up animate-delay-800">
                  <span className="text-appwrite mr-3 mt-1 font-bold text-xl animate-checkmark-pop animate-delay-800">
                    ✓
                  </span>
                  <span className="text-lg">
                    I bridge the gap between engineering and community,
                    translating technical concepts into accessible content
                  </span>
                </li>
                <li className="flex items-start animate-fade-in-up animate-delay-900">
                  <span className="text-appwrite mr-3 mt-1 font-bold text-xl animate-checkmark-pop animate-delay-900">
                    ✓
                  </span>
                  <span className="text-lg">
                    I&apos;ve led a GDG workshop and spoken at local tech
                    meetups, demonstrating my commitment to developer education
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* Technical Content */}
          <section className="max-w-3xl mx-auto px-6 mb-16">
            <h2 className="text-3xl font-bold text-white mb-6 text-center tracking-tight animate-fade-in-up animate-delay-400">
              Technical Content I&apos;ve Created
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <a
                href="https://www.youtube.com/@ubcodes/featured"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800/50 rounded-xl shadow-sm p-6 border border-gray-700/50 hover:border-appwrite hover:shadow-xl hover:shadow-appwrite/20 hover:-translate-y-2 transition-all duration-500 group animate-card-slide-up animate-delay-500"
              >
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-appwrite transition-colors">
                  Coffee Chat with Ubcodes
                </h3>
                <p className="text-gray-400 mb-4">
                  YouTube technical interview series exploring developer
                  journeys and technical insights.
                </p>
                <span className="text-appwrite font-medium group-hover:underline inline-flex items-center gap-1">
                  Watch on YouTube <span className="arrow-animate">→</span>
                </span>
              </a>

              <a
                href="https://www.youtube.com/watch?v=IhhR7D7G2B0"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800/50 rounded-xl shadow-sm p-6 border border-gray-700/50 hover:border-appwrite hover:shadow-xl hover:shadow-appwrite/20 hover:-translate-y-2 transition-all duration-500 group animate-card-slide-up animate-delay-600"
              >
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-appwrite transition-colors">
                  Next.js & GraphQL Crash Course
                </h3>
                <p className="text-gray-400 mb-4">
                  Comprehensive crash course covering Next.js fundamentals and
                  GraphQL integration patterns.
                </p>
                <span className="text-appwrite font-medium group-hover:underline inline-flex items-center gap-1">
                  Watch on YouTube <span className="arrow-animate">→</span>
                </span>
              </a>

              <a
                href="https://dev.to/ubcodes/how-i-built-a-search-engine-for-my-youtube-channel-using-elasticsearch-serverless-3b23"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800/50 rounded-xl shadow-sm p-6 border border-gray-700/50 hover:border-appwrite hover:shadow-xl hover:shadow-appwrite/20 hover:-translate-y-2 transition-all duration-500 group md:col-span-2 animate-card-slide-up animate-delay-700"
              >
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-appwrite transition-colors">
                  Search AI Demo & Technical Blog
                </h3>
                <p className="text-gray-400 mb-4">
                  Deep dive into building a search engine for a YouTube channel
                  using Elasticsearch Serverless, complete with technical
                  implementation details and lessons learned.
                </p>
                <span className="text-appwrite font-medium group-hover:underline inline-flex items-center gap-1">
                  Read on Dev.to <span className="arrow-animate">→</span>
                </span>
              </a>
            </div>
          </section>

          {/* Fun / Human Section */}
          <section className="max-w-3xl mx-auto px-6 mb-16">
            <h2 className="text-3xl font-bold text-white mb-6 text-center tracking-tight animate-fade-in-up animate-delay-500">
              Something Cool About Me
            </h2>
            <div className="bg-gray-800/50 rounded-xl shadow-sm p-8 border border-gray-700/50 hover:border-appwrite/50 hover:shadow-xl hover:shadow-appwrite/10 transition-all duration-500 animate-slide-in-from-left animate-delay-600">
              <p className="text-gray-300 leading-relaxed text-lg">
                When I&apos;m not coding or creating content, you&apos;ll find
                me drumming to my favorite tracks, playing competitive
                badminton, or diving into non-fiction books.
              </p>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 text-white py-12 animate-fade-in animate-delay-600">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="mb-6">
            <span className="text-2xl font-bold text-white">appwrite</span>
          </div>
          <p className="text-gray-400 mb-6">
            Built with ❤️ and deployed on{" "}
            <a
              href="https://appwrite.io/products/sites"
              target="_blank"
              rel="noopener noreferrer"
              className="text-appwrite hover:text-appwrite-light transition-colors font-medium"
            >
              Appwrite Sites
            </a>
          </p>
          <div className="flex justify-center gap-6">
            <a
              href="https://www.youtube.com/@ubcodes/featured"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-appwrite transition-colors font-medium"
            >
              YouTube
            </a>
            <a
              href="https://dev.to/ubcodes"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-appwrite transition-colors font-medium"
            >
              Dev.to
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
