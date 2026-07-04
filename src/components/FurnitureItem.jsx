import { useState } from "react";
function FurnitureItem({
    item,
    index,
    deleteFurniture,
    updateFurniturePosition
}){
    const [dragging, setDragging] = useState(false);
      const handelMouseDown=() => {
        setDragging(true);
      };
      const handleMouseUp=() => {
        setDragging(false);
      };
      const handelMouseMove=(e)=>{
        if(!dragging) return;
        updateFurniturePosition(
            item.id,
            e.clientX-170,
            e.clientY-120
        );
      };
    return(
        <div className="furniture-card"
              style={{
                      left: `${item.x}px`,
                      top: `${item.y}px`
              }}
              onMouseDown={handelMouseDown}
              onMouseMove={handelMouseMove}
              onMouseUp={handleMouseUp}
              
              >
                <span className="furniture-icon">
                    {item.name}
                </span>
                <button onClick={()=>deleteFurniture(index)}>
                    ❌
                </button>
              </div>
    );
}

export default FurnitureItem;