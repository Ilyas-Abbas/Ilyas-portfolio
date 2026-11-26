export default function Footer() {
  return (
    <footer className="border-t border-ink/15">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} Ilyas Abbas</p>
        <p>Designed and built by hand with Next.js</p>
        <a href="#" className="text-ink hover:text-signal">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
