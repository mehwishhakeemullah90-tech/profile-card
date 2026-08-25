import ProfileCard from "./components/ProfileCard";

function App() {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-ink p-5">
      
      {/* Animated aurora background blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="animate-aurora absolute -left-24 -top-32 h-96 w-96 rounded-full bg-accent/40 blur-3xl" />

        <div className="animate-aurora absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-gold/30 blur-3xl [animation-delay:-5s]" />

        <div className="animate-aurora absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-purple-500/30 blur-3xl [animation-delay:-10s]" />
      </div>

      <ProfileCard />

    </div>
  );
}

export default App;
