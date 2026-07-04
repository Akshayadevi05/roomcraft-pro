function Sidebar({
  setWallColor,
  setFloorColor,
  setTheme,
  resetRoom,
}) {
  const handleDragStart = (e, furniture) => {
    e.dataTransfer.setData("furniture", furniture);
    e.dataTransfer.effectAllowed = "move";
  };

  return (
    <div className="sidebar">
      <h2>🛋 Furniture</h2>

      <div
        className="drag-item"
        draggable
        onDragStart={(e) => handleDragStart(e, "🛋 Sofa")}
      >
        🛋 Sofa
      </div>

      <div
        className="drag-item"
        draggable
        onDragStart={(e) => handleDragStart(e, "🪑 Chair")}
      >
        🪑 Chair
      </div>

      <div
        className="drag-item"
        draggable
        onDragStart={(e) => handleDragStart(e, "🛏 Bed")}
      >
        🛏 Bed
      </div>

      <div
        className="drag-item"
        draggable
        onDragStart={(e) => handleDragStart(e, "📺 TV")}
      >
        📺 TV
      </div>

      <div
        className="drag-item"
        draggable
        onDragStart={(e) => handleDragStart(e, "🌿 Plant")}
      >
        🌿 Plant
      </div>

      <hr />

      <h2>🎨 Wall Color</h2>

      <button onClick={() => setWallColor("#87CEEB")}>Blue</button>
      <button onClick={() => setWallColor("#90EE90")}>Green</button>
      <button onClick={() => setWallColor("#FFC0CB")}>Pink</button>
      <button onClick={() => setWallColor("#FFFFFF")}>White</button>

      <hr />

      <h2>🪵 Floor Color</h2>

      <button onClick={() => setFloorColor("#8B4513")}>Brown</button>
      <button onClick={() => setFloorColor("#808080")}>Gray</button>
      <button onClick={() => setFloorColor("#000000")}>Black</button>

      <hr />

      <h2>🌙 Theme</h2>

      <button onClick={() => setTheme("Light")}>Light</button>
      <button onClick={() => setTheme("Dark")}>Dark</button>
      <button onClick={() => setTheme("Luxury")}>Luxury</button>

      <hr />

      <h2>🧹 Reset Room</h2>

      <button onClick={resetRoom}>Reset Room</button>
    </div>
  );
}

export default Sidebar;