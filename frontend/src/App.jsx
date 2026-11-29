import Header from "./components/Header";
import UrlForm from "./components/UrlForm";

function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-12">
      <div className="w-full max-w-3xl rounded-3xl bg-white p-6 shadow-2xl sm:p-10 lg:p-12">
        <Header />
        <UrlForm />
      </div>
    </main>
  );
}

export default App;