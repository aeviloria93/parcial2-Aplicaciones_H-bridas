export default function Footer() {
  return (
    <footer className="w-full mt-10 py-6 bg-gray-900 border-t border-gray-700 text-gray-300 text-center text-sm">
      <p className="font-medium text-gray-200">
        Escuela Da Vinci — Aplicaciones Híbridas
      </p>

      <p className="mt-1 text-gray-400">
        Comisión <span className="font-semibold text-gray-300">DWN4AV</span> — Profesor:
        <span className="text-gray-200"> Cruz Jonathan</span>
      </p>

      <p className="mt-1 text-gray-400">
        Alumno: <span className="text-gray-200 font-semibold">Alejandro Rivera</span>
      </p>

      <p className="mt-2 text-gray-500">
        © Protec-Viotic — {new Date().getFullYear()}
      </p>
    </footer>
  );
}
