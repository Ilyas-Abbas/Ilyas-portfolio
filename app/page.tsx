import AboutMe from "./components/AboutMe";
import Beach from "./components/Beach";
import GetInTouch from "./components/GetInTouch";
import Services from "./components/Services";
import Water from "./components/Water";

export default function Home() {
  return (
    <main className="min-h-screen">
      <div>
        <Beach />
        <div id="services">
          <Services />
        </div>
        <div id="works">
          <Water />
        </div>
        <div id="about">
          <AboutMe />
        </div>
      </div>
    </main>
  );
}
