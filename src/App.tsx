import Header from "./components/layout/header";

function App() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-6 py-8">
        <h1 className="text-4xl">CleanWay</h1>
        <p className="mt-2">Limpieza profunda para un hogar más fresco</p>
        <div className="h-[200vh]" />
      </main>
    </>
  );
}

export default App;