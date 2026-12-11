import { useEffect, useState } from "react";
import Documento from "./components/Documento";
import Editor from "./components/Editor";
import TopBar from "./components/TopBar";
import { crearVarsIniciales, ITEMS_EDICION_DEFAULT } from "./data/iniciales";
import { detectLang, LangContext, tx } from "./i18n/lang";
import { T } from "./i18n/translations";
import { calcularPago, nombreDocumento, sumarPrecios } from "./lib/format";
import { crearItemVacio } from "./lib/items";

// En pantallas angostas el editor arranca cerrado para que se vea primero el documento.
const editorAbiertoPorDefecto = () => typeof window === "undefined" || window.innerWidth >= 1024;

export default function App({ initialLang }) {
  const [lang, setLang] = useState(() => initialLang ?? detectLang());
  const [modo, setModo] = useState("presupuesto");
  const [vars, setVars] = useState(() => crearVarsIniciales());
  const [gruposActivos, setGruposActivos] = useState(["conceptos"]);
  const [items, setItems] = useState(ITEMS_EDICION_DEFAULT);
  const [showForm, setShowForm] = useState(editorAbiertoPorDefecto);
  const [msg, setMsg] = useState(null);
  const [printing, setPrinting] = useState(false);

  const t = T[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setVar = (k, v) => setVars((s) => ({ ...s, [k]: v }));

  const toggleGrupo = (id) =>
    setGruposActivos((prev) => (prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]));

  const changeItem = (id, field, value) =>
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, [field]: value } : it)));
  const removeItem = (id) => setItems((prev) => prev.filter((it) => it.id !== id));
  const addItem = () => setItems((prev) => [...prev, crearItemVacio()]);

  // Solo el grupo "conceptos" suma al total; las opciones del catálogo son alternativas.
  const total = gruposActivos.includes("conceptos") ? sumarPrecios(items) : 0;
  const pago = calcularPago(total, vars.monto_pagado, modo);

  const handlePDF = () => {
    setPrinting(true);
    setMsg(t.topbar.pdfTip);
    const tituloPrevio = document.title;
    document.title = nombreDocumento({
      modo: t.modes[modo].label,
      id: vars.id_documento,
      cliente: tx(vars.razon_social_cliente, lang),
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
    <LangContext.Provider value={{ lang, t }}>
      <div className="min-h-screen bg-slate-100">
        <TopBar
          modo={modo}
          onModo={setModo}
          msg={msg}
          showForm={showForm}
          onToggleForm={() => setShowForm((v) => !v)}
          onPDF={handlePDF}
          printing={printing}
          onLang={setLang}
        />

        <div className="print-wrap max-w-7xl mx-auto px-3 sm:px-5 py-5 sm:py-7 flex flex-col lg:flex-row gap-5 lg:gap-6 items-stretch lg:items-start">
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
          <Documento modo={modo} vars={vars} gruposActivos={gruposActivos} items={items} total={total} pago={pago} />
        </div>
      </div>
    </LangContext.Provider>
  );
}
