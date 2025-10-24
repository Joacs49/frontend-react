import { Upload, Download, X, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { cargarPlantillaExcel } from "../api/encuestaApi";

export default function CargarPlantilla() {
  const [file, setFile] = useState<File | null>(null);
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [version, setVersion] = useState("1.0");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) setFile(selectedFile);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !nombre.trim()) {
      setError("Por favor, selecciona un archivo y escribe un nombre.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await cargarPlantillaExcel(file, nombre, version);
      navigate("/plantillas");
    } catch (err: any) {
      setError(err.message || "Error al cargar la plantilla");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex flex-col gap-8 text-blue-100">
      <div className="bg-blue-950/60 p-5 rounded-xl border border-blue-900/40 shadow-md shadow-blue-900/20 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-sky-400 mb-1">
            Cargar Plantilla de Encuesta
          </h1>
          <p className="text-blue-300/70 text-sm">
            Importa una plantilla desde un archivo Excel (.xlsx)
          </p>
        </div>

        <button
          onClick={() => navigate("/plantillas")}
          className="flex items-center gap-2 bg-blue-900/40 border border-blue-800/50 text-sky-400 px-4 py-2 rounded-lg hover:bg-blue-900/60 hover:text-sky-300 transition-all shadow-md shadow-blue-900/20"
        >
          <ArrowLeft size={16} /> Volver a Plantillas
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-blue-950/60 p-5 rounded-xl border border-blue-900/40 shadow-sm shadow-blue-900/10">
            <h2 className="text-lg font-semibold text-sky-300 mb-3">
              Información de la Plantilla
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div>
                <label className="block text-blue-300/80 text-sm mb-1">
                  Nombre de la Plantilla *
                </label>
                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ej: DAMA-DMBOK v2.0"
                  className="w-full bg-blue-900/40 border border-blue-800/50 rounded-lg px-3 py-2 text-blue-100 placeholder-blue-400/50 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  required
                />
              </div>

              <div>
                <label className="block text-blue-300/80 text-sm mb-1">
                  Descripción
                </label>
                <textarea
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  placeholder="Describe el propósito de esta plantilla..."
                  className="w-full bg-blue-900/40 border border-blue-800/50 rounded-lg px-3 py-2 text-blue-100 placeholder-blue-400/50 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block text-blue-300/80 text-sm mb-1">
                  Versión
                </label>
                <input
                  type="text"
                  value={version}
                  onChange={(e) => setVersion(e.target.value)}
                  placeholder="1.0"
                  className="w-full bg-blue-900/40 border border-blue-800/50 rounded-lg px-3 py-2 text-blue-100 placeholder-blue-400/50 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </form>
          </div>

          <div className="bg-blue-950/60 p-5 rounded-xl border border-blue-900/40 shadow-sm shadow-blue-900/10">
            <h2 className="text-lg font-semibold text-sky-300 mb-3">
              Archivo Excel
            </h2>

            <label
              htmlFor="file-upload"
              className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-blue-800/40 rounded-xl py-10 hover:border-sky-500/60 transition cursor-pointer bg-blue-900/30"
            >
              <Upload className="text-sky-400" size={40} />
              <p className="text-blue-300/70 text-center">
                {file
                  ? `Archivo seleccionado: ${file.name}`
                  : "Arrastra tu archivo Excel aquí o haz clic para seleccionar"}
              </p>
              <input
                id="file-upload"
                type="file"
                accept=".xlsx"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {error && <p className="text-red-400 text-sm mt-2">{error}</p>}

            <div className="flex justify-between mt-4">
              <button
                type="submit"
                onClick={handleSubmit}
                disabled={loading}
                className={`px-5 py-2 rounded-lg font-semibold shadow-md shadow-blue-900/30 transition ${
                  loading
                    ? "bg-gray-600 text-gray-300 cursor-not-allowed"
                    : "bg-gradient-to-r from-sky-500 to-blue-600 text-white hover:from-sky-400 hover:to-blue-500"
                }`}
              >
                {loading ? "Cargando..." : "Cargar Plantilla"}
              </button>
              <button
                onClick={() => navigate("/plantillas")}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-blue-700/50 text-blue-300 hover:bg-blue-900/40 transition"
              >
                <X size={16} /> Cancelar
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="bg-blue-950/60 p-5 rounded-xl border border-blue-900/40">
            <h3 className="text-sky-300 font-semibold mb-2 text-sm">
              Formato del Archivo
            </h3>
            <ul className="text-blue-300/70 text-sm space-y-1">
              <li>• Sección</li>
              <li>• Código</li>
              <li>• Pregunta</li>
              <li>• Respuesta_1 a Respuesta_5</li>
              <li className="mt-2 text-blue-400/70">Opcionales:</li>
              <li>• Peso (numérico)</li>
              <li>• Descripción</li>
            </ul>
          </div>

          <div className="bg-blue-950/60 p-5 rounded-xl border border-blue-900/40">
            <h3 className="text-sky-300 font-semibold mb-2 text-sm">
              Validaciones
            </h3>
            <ul className="text-blue-300/70 text-sm space-y-1">
              <li>• Código único por pregunta</li>
              <li>• Todas las respuestas deben estar completas</li>
              <li>• Peso numérico si está presente</li>
              <li>• No se permiten secciones vacías</li>
            </ul>
          </div>

          <div className="bg-blue-950/60 p-5 rounded-xl border border-blue-900/40">
            <h3 className="text-sky-300 font-semibold mb-2 text-sm">Ejemplo</h3>
            <button className="flex items-center gap-2 bg-blue-800/50 hover:bg-blue-800/70 text-sky-400 px-3 py-2 rounded-lg w-full justify-center transition">
              <Download size={16} /> Descargar Plantilla de Ejemplo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
