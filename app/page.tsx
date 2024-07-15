import Beach from "./components/Beach";
import Water from "./components/Water";

export default function Home() {
  return (
    <main className="min-h-screen">
      <div>
        {" "}
        <Beach />
        <Water />{" "}
      </div>
    </main>
  );
}
