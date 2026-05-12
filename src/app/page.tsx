export default function Home() {
  return (
    <main className="min-h-screen bg-black flex flex-col justify-center items-center px-4">
      <section className="w-full max-w-xl flex flex-col items-center gap-8">
        <header className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-2">
            WellLin
          </h1>
          <h2 className="text-lg md:text-xl text-gray-400 font-medium">
            前端与 AI 应用开发者
          </h2>
        </header>
        <p className="text-base md:text-lg text-gray-300 text-center max-w-md">
          热衷于构建令人愉悦的用户体验，探索前沿的 AI 应用与现代 Web 技术。
        </p>

        <div className="w-full flex flex-col items-center gap-4">
          <span className="uppercase text-xs tracking-widest text-gray-500">技术栈</span>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <TechBadge>TypeScript</TechBadge>
            <TechBadge>Next.js</TechBadge>
            <TechBadge>Python</TechBadge>
            <TechBadge>LLM API 接入</TechBadge>
          </div>
        </div>

        <a
          href="mailto:youremail@example.com"
          className="inline-block mt-6 px-8 py-3 rounded-full bg-white text-black font-semibold shadow hover:bg-gray-200 transition"
        >
          Contact Me
        </a>
      </section>
    </main>
  );
}

function TechBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="px-3 py-1 rounded-full border border-gray-700 bg-black text-gray-200 text-sm font-mono">
      {children}
    </span>
  );
}