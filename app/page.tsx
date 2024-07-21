import AboutMe from "./components/AboutMe";
import Beach from "./components/Beach";
import Services from "./components/Services";
import Water from "./components/Water";

export default function Home() {
  return (
    <main className="min-h-screen">
      <div>
        <Beach />
        <Services />
        <Water />
        <AboutMe />
      </div>
    </main>
  );
}
