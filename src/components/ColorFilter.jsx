// LISTA COLORES
const colores = [
  { id: "amarillo", icon: "./filter/amarilla.png" },
  { id: "verde", icon: "./filter/verde.png" },
  { id: "rojo", icon: "./filter/rojo.png" },
  { id: "azul", icon: "./filter/azul.png" },
  { id: "morado", icon: "./filter/morado.png" },
];

// EXPORTAR LA IMAGEN SEGÚN EL COLOR DE LOS ITEMS DE LA LISTA
export default function ColorFilter({ selectedColors, setSelectedColors }) {
  const toggleColor = (id) => {
    if (selectedColors.includes(id)) {
      setSelectedColors(selectedColors.filter((c) => c !== id));
    } else {
      setSelectedColors([...selectedColors, id]);
    }
  };

  return (
    <div className="color-filter">
      <label className="dropdown-label">COLOR</label>
      <div className="color-box">
        {colores.map((color) => (
          <button
            key={color.id}
            type="button"
            className={`color-gem ${selectedColors.includes(color.id) ? "active" : ""}`}
            onClick={() => toggleColor(color.id)}
          >
            <img src={color.icon} alt={color.id} />
          </button>
        ))}
      </div>
    </div>
  );
}