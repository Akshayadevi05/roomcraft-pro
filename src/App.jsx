import "./App.css";
import { useState, useEffect } from "react";

import Header from "../src/components/Header";
import Sidebar from "../src/components/Sidebar";
import Room from "../src/components/Room";

function App() {
  const [furniture, setFurniture] = useState([]);
  const [wallColor, setWallColor] = useState("#ffffff");
  const [floorColor, setFloorColor] = useState("#d2b48c");
  const [theme, setTheme] = useState("Light");
  const [draggingId, setDraggingId] = useState(null);

  const addFurniture = (name, x = 40, y = 40) => {
    const newFurniture = {
      id: Date.now(),
      name,
      x,
      y
    };
    setFurniture((prev) => [...prev, newFurniture]);
  };
  const deleteFurniture = (index) => {
    const updatedFurniture = furniture.filter((item, i) => i !== index);
    setFurniture(updatedFurniture);
  };

  const updatedFurniturePosition = (id, x, y) => {
    setFurniture((prev) =>
      prev.map((item) => 
         item.id === id 
            ? {...item, x, y}
          : item
        )
      );
  };

  const resetRoom = () => {
    setFurniture([]);
    setWallColor("#ffffff");
    setFloorColor("#8B4513");
    setTheme("Light");
  }

  return (
    <div>
      <Header />
      <div className="container">

        <Sidebar
          setWallColor={setWallColor}
          setFloorColor={setFloorColor}
          setTheme={setTheme}
          resetRoom={resetRoom}
        />

        <Room
          furniture={furniture}
          deleteFurniture={deleteFurniture}
          wallColor={wallColor}
          floorColor={floorColor}
          theme={theme}
          addFurniture={addFurniture}
          updatedFurniturePosition={updatedFurniturePosition}
          draggingId={draggingId}
          setDraggingId={setDraggingId}
        />

      </div>

    </div>
  );
}

export default App;