import { useState } from "react";
import { subirEvidencia } from "../../api/encuestaApi";
import type { EvidenciasUploaderProps } from "../../interfaces/evidenciasUploaderProps";

export default function EvidenciasUploader({ respuestaId }: EvidenciasUploaderProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [subiendo, setSubiendo] = useState(false);

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleUpload = async () => {
    setSubiendo(true);
    try {
      for (const file of files) {
        await subirEvidencia({
          respuesta_id: respuestaId,
          archivo: file,
        });
      }
      alert("✅ Evidencias subidas correctamente");
      setFiles([]);
    } catch (error) {
      console.error("Error al subir evidencia:", error);
      alert("❌ Error al subir evidencia");
    } finally {
      setSubiendo(false);
    }
  };

  return (
    <div className="bg-blue-950/60 border border-blue-900/40 p-4 rounded-xl text-blue-100 shadow-md shadow-blue-900/20 mt-4">
      <p className="text-sky-400 font-semibold mb-3">Evidencias</p>
      <label className="block cursor-pointer border border-sky-500/50 rounded-lg py-3 px-4 text-center hover:bg-sky-950/20 transition-all">
        <input
          type="file"
          multiple
          onChange={handleSelect}
          className="hidden"
        />
        Seleccionar archivos
      </label>

      {files.length > 0 && (
        <>
          <ul className="mt-3 text-sm text-blue-300">
            {files.map((f, i) => (
              <li key={i}>📎 {f.name}</li>
            ))}
          </ul>

          <button
            onClick={handleUpload}
            disabled={subiendo}
            className="mt-3 bg-sky-600 text-white px-4 py-1 rounded-lg text-sm disabled:opacity-50"
          >
            {subiendo ? "Subiendo..." : "Subir evidencias"}
          </button>
        </>
      )}
    </div>
  );
}
