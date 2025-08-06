// components/user/Text.js
import React, { useEffect, useState } from "react";
import { Typography, Slider, FormControl, FormLabel } from "@mui/material";
import { useNode } from "@craftjs/core";
import ContentEditable from "react-contenteditable";

export const Text = ({ text, fontSize, textAlign }) => {
  const {
    connectors: { connect, drag },
    hasSelectedNode,
    isActive,
    hasDraggedNode,
    actions: { setProp },
  } = useNode((node) => ({
    hasSelectedNode: node.events.selected,
    hasDraggedNode: node.events.dragged,
    isActive: node.events.selected,
  }));
  const [editable, setEditable] = useState(false);

  useEffect(() => {
    !hasSelectedNode && setEditable(false);
    hasSelectedNode && setEditable(true);
  }, [hasSelectedNode]);
  console.log("hasSelectedNode --- ", hasSelectedNode, editable);
  return (
    <div ref={(ref) => connect(drag(ref))}>
      <ContentEditable
        disabled={!editable}
        html={text}
        onChange={(e) =>
          setProp(
            (props) =>
              (props.text = e.target.value.replace(/<\/?[^>]+(>|$)/g, ""))
          )
        }
        tagName="p"
        style={{ fontSize: `${fontSize}px`, textAlign }}
      />
      {/* {hasSelectedNode && (
        <FormControl className="text-additional-settings" size="small">
          <FormLabel component="legend">Font size</FormLabel>
          <Slider
            defaultValue={fontSize}
            step={1}
            min={7}
            max={50}
            valueLabelDisplay="auto"
            onChange={(_, value) => {
              setProp((props) => (props.fontSize = value));
            }}
          />
        </FormControl>
      )} */}
    </div>
  );
};

const TextSettings = () => {
  const {
    actions: { setProp },
    fontSize,
  } = useNode((node) => ({
    fontSize: node.data.props.fontSize,
  }));

  return (
    <>
      <FormControl size="small" component="fieldset">
        <FormLabel component="legend">Font size</FormLabel>
        <Slider
          value={fontSize || 7}
          step={7}
          min={1}
          max={50}
          onChange={(_, value) => {
            setProp((props) => (props.fontSize = value));
          }}
        />
      </FormControl>
    </>
  );
};
Text.craft = {
  props: {
    text: "Hi",
    fontSize: 20,
  },
  rules: {
    canDrag: (node) => node.data.props.text != "Drag",
  },
  related: {
    settings: TextSettings,
  },
};
