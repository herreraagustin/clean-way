import Header from "./components/layout/header";
import Footer from "./components/layout/footer";

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
        <h1 className="text-4xl">CleanWay</h1>
        <p className="mt-2">Limpieza profunda para un hogar más fresco</p>
      </main>
      <Footer />
    </div>
  );
}

export default App;