import { useState } from "react";

const initialItems = ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5"];

function DragDropList() {
  const [items, setItems] = useState(initialItems);
  const [dragIndex, setDragIndex] = useState(null);

  const handleDragStart = (index) => {
    setDragIndex(index);
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (dragIndex === index) return;

    const newItems = [...items];
    const dragged = newItems.splice(dragIndex, 1)[0]; // xóa item đang kéo
    newItems.splice(index, 0, dragged);               // chèn vào vị trí mới
    setDragIndex(index);
    setItems(newItems);
  };

  const handleDragEnd = () => {
    setDragIndex(null);
  };

  return (
    <div style={{ padding: "24px", maxWidth: "400px" }}>
      {items.map((item, index) => (
        <div
          key={item}
          draggable
          onDragStart={() => handleDragStart(index)}
          onDragOver={(e) => handleDragOver(e, index)}
          onDragEnd={handleDragEnd}
          style={{
            padding: "12px 16px",
            marginBottom: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            backgroundColor: dragIndex === index ? "#e3f0ff" : "#f9f9f9",
            cursor: "grab",
            userSelect: "none",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          ☰ {item}
        </div>
      ))}
    </div>
  );
}

export default DragDropList;