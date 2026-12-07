import { useState } from "react";
import Documento from "./components/Documento";
import Editor from "./components/Editor";
import TopBar from "./components/TopBar";
import { MODOS } from "./data/modos";
import { crearVarsIniciales, ITEMS_EDICION_DEFAULT } from "./data/iniciales";
import { nombreDocumento, sumarPrecios } from "./lib/format";
import { crearItemVacio } from "./lib/items";

export default function App() {
  const [modo, setModo] = useState("presupuesto");
  const [vars, setVars] = useState(() => crearVarsIniciales());
  const [gruposActivos, setGruposActivos] = useState(["conceptos"]);
  const [items, setItems] = useState(ITEMS_EDICION_DEFAULT);
  const [showForm, setShowForm] = useState(true);
  const [msg, setMsg] = useState(null);
  const [printing, setPrinting] = useState(false);

  const setVar = (k, v) => setVars((s) => ({ ...s, [k]: v }));

  const toggleGrupo = (id) =>
    setGruposActivos((prev) => (prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]));

  const changeItem = (id, field, value) =>
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, [field]: value } : it)));
  const removeItem = (id) => setItems((prev) => prev.filter((it) => it.id !== id));
  const addItem = () => setItems((prev) => [...prev, crearItemVacio()]);

  // Solo el grupo "conceptos" suma al total; las opciones del catálogo son alternativas.
  const total = gruposActivos.includes("conceptos") ? sumarPrecios(items) : 0;

  const handlePDF = () => {
    setPrinting(true);
    setMsg('En el diálogo elegí "Guardar como PDF" y activá "Gráficos de fondo".');
    const tituloPrevio = document.title;
    document.title = nombreDocumento({
      modo: MODOS[modo].label,
      id: vars.id_documento,
      cliente: vars.razon_social_cliente,
      fecha: vars.fecha_documento,
    });
    setTimeout(() => {
      window.print();
      document.title = tituloPrevio;
      setPrinting(false);
      setTimeout(() => setMsg(null), 5000);
    }, 150);
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <TopBar
        modo={modo}
        onModo={setModo}
        msg={msg}
        showForm={showForm}
        onToggleForm={() => setShowForm((v) => !v)}
        onPDF={handlePDF}
        printing={printing}
      />

      <div className="print-wrap max-w-7xl mx-auto px-5 py-7 flex gap-6 items-start">
        {showForm && (
          <Editor
            modo={modo}
            vars={vars}
            onVar={setVar}
            gruposActivos={gruposActivos}
            onToggleGrupo={toggleGrupo}
            items={items}
            onItemChange={changeItem}
            onItemRemove={removeItem}
            onItemAdd={addItem}
          />
        )}
        <Documento modo={modo} vars={vars} gruposActivos={gruposActivos} items={items} total={total} />
      </div>
    </div>
  );
}
