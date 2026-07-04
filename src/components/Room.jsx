import FurnitureItem from "./FurnitureItem";
function Room({
  furniture,
  deleteFurniture,
  wallColor,
  floorColor,
  theme,
  addFurniture,
  updateFurniturePosition,
  draggingId,
  setDraggingId
}) {
  return (
    <div className="room">

      <div
        className={`wall ${theme.toLowerCase()}`}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const item = e.dataTransfer.getData("furniture");

          if (item) {
            const rect =
              e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            addFurniture(item, x, y);
          }
        }}


        style={{
          background: theme === "Light" ? wallColor : theme === "Dark"
            ? "#2d3436" : "#FFF8DC",
          color: theme === "Dark" ? "white" : "black"

        }}
      >
        <h2
          style={{
            position: "absolute",
            top: 10,
            left: 20
          }}
        >
          {theme} Room
        </h2>

        <div className="furniture-area">

          {furniture.length === 0 ? (
            <p>Click a furniture button to start designing.</p>
          ) : (
            furniture.map((item, index) => (
              <FurnitureItem
              key={item.id}
              item={item}
              index={index}
              deleteFurniture={deleteFurniture}
              updateFurniturePosition={updateFurniturePosition}
              draggingId={draggingId}
              setDraggingId={setDraggingId}
              />
            ))
          )}

        </div>

      </div>

      <div className="floor"



        style={{
          background: theme === "Luxury" ? "#A97142" : floorColor

        }}

      >

      </div>

    </div>
  );
}

export default Room;