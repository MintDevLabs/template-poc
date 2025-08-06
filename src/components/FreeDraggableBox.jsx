import React, { useRef, useState } from "react";
import { useNode } from "@craftjs/core";

export default function FreeDraggableBox({ children, top = 0, left = 0 }) {
  const {
    connectors: { connect },
    setProp,
  } = useNode();

  const ref = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    const startX = e.clientX;
    const startY = e.clientY;

    const startTop = top;
    const startLeft = left;

    const handleMouseMove = (e) => {
      const newTop = startTop + (e.clientY - startY);
      const newLeft = startLeft + (e.clientX - startX);

      setProp((props) => {
        props.top = newTop;
        props.left = newLeft;
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  return (
    <div
      ref={connect}
      onMouseDown={handleMouseDown}
      style={{
        position: "absolute",
        top,
        left,
        background: isDragging ? "#eee" : "#fff",
        border: "1px solid #888",
        padding: "10px",
        cursor: "move",
        userSelect: "none",
      }}
    >
      {children}
    </div>
  );
}

FreeDraggableBox.craft = {
  props: {
    top: 0,
    left: 0,
  },
  rules: {
    canDrag: () => false, // We use custom dragging logic
  },
};
