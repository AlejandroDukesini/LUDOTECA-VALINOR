export default function EmptyState() {
  return (
    <div
      style={{
        padding: "30px",
        textAlign: "center",
        borderRadius: "14px",
        border: "1px solid #7a5a2d",
        background: "linear-gradient(180deg, #2b2116 0%, #1a130d 100%)",
        color: "#f3e6c6",
      }}
    >
      <h3 style={{ marginBottom: "8px", color: "#fff2cf" }}>
        No se encontraron resultados
      </h3>
      <p>Cambia los filtros para ver más productos.</p>
    </div>
  );
}