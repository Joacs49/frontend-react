import { useEffect, useState } from "react";

export function useConfiguracion() {
  const [nombreOrg, setNombreOrg] = useState("Mi Organización");
  const [emailAdmin, setEmailAdmin] = useState("admin@ejemplo.com");
  const [autoSave, setAutoSave] = useState(true);
  const [notificaciones, setNotificaciones] = useState(true);
  const [niveles, setNiveles] = useState([1, 2, 3, 4, 5]);

  useEffect(() => {
    const data = localStorage.getItem("configuracion");
    if (data) {
      const parsed = JSON.parse(data);
      setNombreOrg(parsed.nombreOrg || "Mi Organización");
      setEmailAdmin(parsed.emailAdmin || "admin@ejemplo.com");
      setAutoSave(parsed.autoSave ?? true);
      setNotificaciones(parsed.notificaciones ?? true);
      setNiveles(parsed.niveles || [1, 2, 3, 4, 5]);
    }
  }, []);

  const guardarCambios = () => {
    const config = {
      nombreOrg,
      emailAdmin,
      autoSave,
      notificaciones,
      niveles,
    };
    localStorage.setItem("configuracion", JSON.stringify(config));
  };

  const setNivel = (index: number, value: number) => {
    const nuevos = [...niveles];
    nuevos[index] = value;
    setNiveles(nuevos);
  };

  const guardarNiveles = guardarCambios;

  return {
    nombreOrg,
    setNombreOrg,
    emailAdmin,
    setEmailAdmin,
    autoSave,
    setAutoSave,
    notificaciones,
    setNotificaciones,
    niveles,
    setNivel,
    guardarCambios,
    guardarNiveles,
  };
}
