import { useEditor } from "@craftjs/core";
import React from "react";

const HoverEffect = () => {
  const { hoveredNodeName } = useEditor((state) => {
    const currentlyHoveredId = state.events.hovered;
    return {
      hoveredNodeName: state?.nodes[currentlyHoveredId]?.displayName,
    };
  });
  console.log("The component being hovered is: ", hoveredNodeName);
  return <div>HoverEffect</div>;
};

export default HoverEffect;
