// components/user/Image.js
import React, { useRef, useState } from "react";
import {
  FormControl,
  FormLabel,
  Slider,
  TextField,
  Button,
  Box,
  Typography,
} from "@mui/material";
import { useNode } from "@craftjs/core";

export const Image = ({ src, alt, width, height, objectFit, borderRadius }) => {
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

  const fileInputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFileUpload = (file) => {
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProp((props) => (props.src = e.target.result));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const handleImageClick = () => {
    if (hasSelectedNode && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div
      ref={(ref) => connect(drag(ref))}
      style={{
        position: "relative",
        display: "inline-block",
        // border: hasSelectedNode ? "2px dashed #1976d2" : "none",
        borderRadius: "4px",
        padding: hasSelectedNode ? "4px" : "0",
      }}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileInputChange}
        style={{ display: "none" }}
      />

      {src ? (
        <img
          src={src}
          alt={alt || "Draggable image"}
          onClick={handleImageClick}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          style={{
            ...(width && {
              width: typeof width === "number" ? `${width}px` : width,
            }),
            ...(height && {
              height: typeof height === "number" ? `${height}px` : height,
            }),
            maxWidth: "100%",
            objectFit: objectFit || "cover",
            borderRadius: `${borderRadius}px`,
            cursor: hasSelectedNode ? "pointer" : "default",
            opacity: dragOver ? 0.7 : 1,
            transition: "opacity 0.2s ease",
          }}
        />
      ) : (
        <Box
          onClick={handleImageClick}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          sx={{
            ...(width && {
              width: typeof width === "number" ? `${width}px` : width,
            }),
            ...(height && {
              height: typeof height === "number" ? `${height}px` : height,
            }),
            border: "2px dashed #ccc",
            borderRadius: `${borderRadius}px`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            backgroundColor: dragOver ? "#f5f5f5" : "#fafafa",
            transition: "background-color 0.2s ease",
            "&:hover": {
              backgroundColor: "#f0f0f0",
              borderColor: "#999",
            },
          }}
        >
          <Typography variant="body2" color="textSecondary" align="center">
            Click to upload or drag & drop an image here
          </Typography>
        </Box>
      )}
    </div>
  );
};

const ImageSettings = () => {
  const {
    actions: { setProp },
    src,
    alt,
    width,
    height,
    objectFit,
    borderRadius,
  } = useNode((node) => ({
    src: node.data.props.src,
    alt: node.data.props.alt,
    width: node.data.props.width,
    height: node.data.props.height,
    objectFit: node.data.props.objectFit,
    borderRadius: node.data.props.borderRadius,
  }));

  return (
    <Box sx={{ p: 2 }}>
      <FormControl fullWidth size="small" sx={{ mb: 2 }}>
        <FormLabel component="legend">Image URL</FormLabel>
        <TextField
          value={src || ""}
          onChange={(e) => setProp((props) => (props.src = e.target.value))}
          placeholder="Enter image URL"
          size="small"
        />
      </FormControl>

      <FormControl fullWidth size="small" sx={{ mb: 2 }}>
        <FormLabel component="legend">Alt Text</FormLabel>
        <TextField
          value={alt || ""}
          onChange={(e) => setProp((props) => (props.alt = e.target.value))}
          placeholder="Enter alt text"
          size="small"
        />
      </FormControl>

      <FormControl size="small" component="fieldset" sx={{ mb: 2 }}>
        <FormLabel component="legend">Width (px)</FormLabel>
        <Slider
          value={width || 200}
          step={10}
          min={50}
          max={800}
          valueLabelDisplay="auto"
          onChange={(_, value) => {
            setProp((props) => (props.width = value));
          }}
        />
      </FormControl>

      <FormControl size="small" component="fieldset" sx={{ mb: 2 }}>
        <FormLabel component="legend">Height (px)</FormLabel>
        <Slider
          value={height || 150}
          step={10}
          min={50}
          max={600}
          valueLabelDisplay="auto"
          onChange={(_, value) => {
            setProp((props) => (props.height = value));
          }}
        />
      </FormControl>

      <FormControl size="small" component="fieldset" sx={{ mb: 2 }}>
        <FormLabel component="legend">Border Radius (px)</FormLabel>
        <Slider
          value={borderRadius || 0}
          step={1}
          min={0}
          max={50}
          valueLabelDisplay="auto"
          onChange={(_, value) => {
            setProp((props) => (props.borderRadius = value));
          }}
        />
      </FormControl>

      <FormControl fullWidth size="small">
        <FormLabel component="legend">Object Fit</FormLabel>
        <TextField
          select
          value={objectFit || "cover"}
          onChange={(e) =>
            setProp((props) => (props.objectFit = e.target.value))
          }
          SelectProps={{
            native: true,
          }}
          size="small"
        >
          <option value="cover">Cover</option>
          <option value="contain">Contain</option>
          <option value="fill">Fill</option>
          <option value="scale-down">Scale Down</option>
          <option value="none">None</option>
        </TextField>
      </FormControl>
    </Box>
  );
};

Image.craft = {
  props: {
    src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80",
    alt: "Default image",
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: 0,
  },
  rules: {
    canDrag: () => true,
  },
  related: {
    settings: ImageSettings,
  },
};
