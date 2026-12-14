import Button from "./components/ui/button";

function App() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <h1 className="text-4xl">CleanWay</h1>
      <p className="mt-2">Limpieza profunda para un hogar mas fresco</p>

      <div className="mt-6 flex gap-4">
        <Button>Agregar al carrito</Button>
        <Button variant ="secondary">Explorar catalogo</Button>
        <Button variant="ghost">Ajustes</Button>
        <Button disabled>Agostado</Button>
      </div>

      <div className="mt-4">
        <Button fullWidth onClick={() => alert("¡hola!")}>Boton ancho con click</Button>
      </div>
    </div>
  );
  
}
export default App;
