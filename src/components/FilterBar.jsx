import FilterDropdown from "./FilterDropdown";
import ColorFilter from "./ColorFilter";
import "../style/Filter.css";

export default function FilterBar({ filters, setFilters }) {
  // VALORES DE LA LISTA PERSONALIZADA DE RAREZA CON ICONOS
  const rarezaOptions = [
    { value: "comun", label: "COMÚN" },
    { value: "poco-comun", label: "INFRECUENTE" },
    { value: "rara", label: "MÍTICA" },
    { value: "epica", label: "RARA MÍTICA" },
    { value: "legendaria", label: "FOIL" },
    { value: "especiales", label: "ESPECIALES" },
  ];

  // VALORES DE LA LISTA PERSONALIZADA DE TIPO DE CARTA
  const tipoOptions = [
    { value: "reliquia", label: "RELIQUIA" },
    { value: "kit", label: "KIT DE INICIO" },
    { value: "dados", label: "DADOS" },
    { value: "sobres", label: "SOBRES" },
  ];

  const handleNombreChange = (e) => {
    setFilters((prev) => ({
      ...prev,
      nombre: e.target.value,
    }));
  };

  // const handleTipoChange = (value) => {
  //   setFilters((prev) => ({
  //     ...prev,
  //     tipo: value,
  //   }));
  // };

  // const handleRarezaChange = (value) => {
  //   setFilters((prev) => ({
  //     ...prev,
  //     rareza: value,
  //   }));
  // };

  // const handleColorsChange = (newColors) => {
  //   setFilters((prev) => ({
  //     ...prev,
  //     selectedColors: newColors,
  //   }));
  // };

  return (
    <div className="filter-bar">
      {/* FILTRO POR NOMBRE */}
      <div>
        <label className="dropdown-label">FILTRAR POR NOMBRE</label>
        <input
          className="filter-input"
          placeholder="[Ingresa Nombre...]"
          value={filters.nombre}
          onChange={handleNombreChange}
        />
      </div>

      {/* FILTRO POR COLORES */}
      {/* <ColorFilter
        selectedColors={filters.selectedColors}
        setSelectedColors={handleColorsChange}
      /> */}

      {/* FILTRO POR TIPO DE CARTA */}
      {/* <FilterDropdown
        label="TIPO DE CARTA"
        placeholder="Seleccionar tipo"
        options={tipoOptions}
        value={filters.tipo}
        onChange={handleTipoChange}
      /> */}

      {/* FILTRO POR RAREZA */}
      {/* <FilterDropdown
        label="RAREZA"
        placeholder="Seleccionar rareza"
        options={rarezaOptions}
        value={filters.rareza}
        onChange={handleRarezaChange}
      /> */}
    </div>
  );
}