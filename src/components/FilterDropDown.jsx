import { useState, useRef, useEffect } from "react";

//EFECTO DE LA LISTA AL EXPANDIRSE
export default function FilterDropdown({
  label,
  placeholder = "Seleccionar",
  options = [],
  value,
  onChange,
  renderOption,
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selected = options.find((opt) => opt.value === value);

  return (
    <div className="dropdown" ref={ref}>
      <label className="dropdown-label">{label}</label>
      {/* CONVIERTE EL MENÚ QUE SALGA DE UN BOTÓN */}
      <button
        type="button"
        className="dropdown-trigger"
        onClick={() => setOpen(!open)}
      >
        <span className="dropdown-value">
          {selected ? (
            renderOption ? renderOption(selected) : selected.label
          ) : (
            placeholder
          )}
        </span>
        <span className={`dropdown-arrow ${open ? "open" : ""}`}>▾</span>
      </button>

          {/* MUESTRA EL CONTENIDO DE LA LISTA */}
      {open && (
        <div className="dropdown-menu">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              className="dropdown-item"
              onClick={() => {
                onChange(option.value);
                setOpen(false);
              }}
            >
              {renderOption ? renderOption(option) : option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}