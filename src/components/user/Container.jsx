// components/user/Container.js
import React from "react";
import {
  Paper,
  FormControl,
  FormLabel,
  Slider,
  Box,
  TextField,
  Typography,
  Select,
  MenuItem,
  InputLabel,
  Button as MaterialButton,
  IconButton,
} from "@mui/material";
import { useNode } from "@craftjs/core";
import { HexColorPicker } from "react-colorful";
import { Delete as DeleteIcon, Image as ImageIcon } from "@mui/icons-material";

export const Container = ({
  background,
  padding = 0,
  children,
  minHeight,
  position,
  style,
  width,
  height,
  backgroundImage,
  backgroundSize = "cover",
  backgroundPosition = "center",
  backgroundRepeat = "no-repeat",
  backgroundOpacity = 1,
}) => {
  const {
    connectors: { connect, drag },
  } = useNode();

  const containerStyle = {
    ...style,
    background,
    padding: `${padding}px`,
    ...(minHeight && { minHeight: `${minHeight}` }),
    ...(position && { position: `${position}` }),
    ...(width && {
      width: typeof width === "number" ? `${width}px` : width,
    }),
    ...(height && {
      height: typeof height === "number" ? `${height}px` : height,
    }),
  };

  // Add background image styles if backgroundImage is set
  if (backgroundImage) {
    containerStyle.backgroundImage = `url(${backgroundImage})`;
    containerStyle.backgroundSize = backgroundSize;
    containerStyle.backgroundPosition = backgroundPosition;
    containerStyle.backgroundRepeat = backgroundRepeat;
    containerStyle.backgroundBlendMode =
      backgroundOpacity < 1 ? "multiply" : "normal";

    // If we have both background color and image, create a layered effect
    if (background && backgroundOpacity < 1) {
      containerStyle.background = `linear-gradient(rgba(255,255,255,${
        1 - backgroundOpacity
      }), rgba(255,255,255,${1 - backgroundOpacity})), url(${backgroundImage})`;
      containerStyle.backgroundColor = background;
    }
  }

  return (
    <Paper ref={(ref) => connect(drag(ref))} style={containerStyle}>
      {children}
    </Paper>
  );
};

export const ContainerSettings = () => {
  const {
    background,
    padding,
    width,
    height,
    backgroundImage,
    backgroundSize,
    backgroundPosition,
    backgroundRepeat,
    backgroundOpacity,
    actions: { setProp },
  } = useNode((node) => ({
    background: node.data.props.background,
    padding: node.data.props.padding,
    width: node.data.props.width,
    height: node.data.props.height,
    backgroundImage: node.data.props.backgroundImage,
    backgroundSize: node.data.props.backgroundSize,
    backgroundPosition: node.data.props.backgroundPosition,
    backgroundRepeat: node.data.props.backgroundRepeat,
    backgroundOpacity: node.data.props.backgroundOpacity,
  }));

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProp((props) => (props.backgroundImage = e.target.result));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUrlChange = (url) => {
    setProp((props) => (props.backgroundImage = url));
  };

  const removeBackgroundImage = () => {
    setProp((props) => (props.backgroundImage = ""));
  };

  return (
    <div>
      <FormControl fullWidth={true} margin="normal" component="fieldset">
        <FormLabel component="legend">Background Color</FormLabel>
        <HexColorPicker
          color={background || "#ffffff"}
          onChange={(color) => {
            setProp((props) => (props.background = color));
          }}
        />
      </FormControl>

      <Box sx={{ mt: 3, mb: 2 }}>
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
          Background Image
        </Typography>

        <Box sx={{ mb: 2 }}>
          <input
            accept="image/*"
            style={{ display: "none" }}
            id="background-image-upload"
            type="file"
            onChange={handleImageUpload}
          />
          <label htmlFor="background-image-upload">
            <MaterialButton
              variant="outlined"
              component="span"
              startIcon={<ImageIcon />}
              size="small"
              fullWidth
            >
              Upload Image
            </MaterialButton>
          </label>
        </Box>

        <TextField
          size="small"
          fullWidth
          label="Or enter image URL"
          value={backgroundImage || ""}
          onChange={(e) => handleImageUrlChange(e.target.value)}
          placeholder="https://example.com/image.jpg"
          sx={{ mb: 2 }}
        />

        {backgroundImage && (
          <Box sx={{ mb: 2, position: "relative" }}>
            <Box
              sx={{
                width: "100%",
                height: 80,
                backgroundImage: `url(${backgroundImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                borderRadius: 1,
                border: "1px solid #ddd",
              }}
            />
            <IconButton
              size="small"
              onClick={removeBackgroundImage}
              sx={{
                position: "absolute",
                top: 4,
                right: 4,
                backgroundColor: "rgba(255, 255, 255, 0.8)",
                "&:hover": {
                  backgroundColor: "rgba(255, 255, 255, 0.9)",
                },
              }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Box>
        )}

        {backgroundImage && (
          <>
            <FormControl fullWidth margin="normal" size="small">
              <InputLabel>Background Size</InputLabel>
              <Select
                value={backgroundSize || "cover"}
                label="Background Size"
                onChange={(e) =>
                  setProp((props) => (props.backgroundSize = e.target.value))
                }
              >
                <MenuItem value="cover">Cover</MenuItem>
                <MenuItem value="contain">Contain</MenuItem>
                <MenuItem value="auto">Auto</MenuItem>
                <MenuItem value="100% 100%">Stretch</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth margin="normal" size="small">
              <InputLabel>Background Position</InputLabel>
              <Select
                value={backgroundPosition || "center"}
                label="Background Position"
                onChange={(e) =>
                  setProp(
                    (props) => (props.backgroundPosition = e.target.value)
                  )
                }
              >
                <MenuItem value="center">Center</MenuItem>
                <MenuItem value="top">Top</MenuItem>
                <MenuItem value="bottom">Bottom</MenuItem>
                <MenuItem value="left">Left</MenuItem>
                <MenuItem value="right">Right</MenuItem>
                <MenuItem value="top left">Top Left</MenuItem>
                <MenuItem value="top right">Top Right</MenuItem>
                <MenuItem value="bottom left">Bottom Left</MenuItem>
                <MenuItem value="bottom right">Bottom Right</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth margin="normal" size="small">
              <InputLabel>Background Repeat</InputLabel>
              <Select
                value={backgroundRepeat || "no-repeat"}
                label="Background Repeat"
                onChange={(e) =>
                  setProp((props) => (props.backgroundRepeat = e.target.value))
                }
              >
                <MenuItem value="no-repeat">No Repeat</MenuItem>
                <MenuItem value="repeat">Repeat</MenuItem>
                <MenuItem value="repeat-x">Repeat X</MenuItem>
                <MenuItem value="repeat-y">Repeat Y</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth margin="normal" component="fieldset">
              <FormLabel component="legend">Image Opacity</FormLabel>
              <Slider
                value={backgroundOpacity || 1}
                min={0.1}
                max={1}
                step={0.1}
                onChange={(_, value) =>
                  setProp((props) => (props.backgroundOpacity = value))
                }
                valueLabelDisplay="auto"
                valueLabelFormat={(value) => `${Math.round(value * 100)}%`}
              />
            </FormControl>
          </>
        )}
      </Box>

      <FormControl fullWidth={true} margin="normal" component="fieldset">
        <FormLabel component="legend">Padding</FormLabel>
        <Slider
          value={padding || 0}
          min={0}
          max={100}
          step={1}
          onChange={(_, value) => setProp((props) => (props.padding = value))}
          valueLabelDisplay="auto"
        />
      </FormControl>

      <Box sx={{ mt: 2 }}>
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
          Dimensions
        </Typography>

        <FormControl fullWidth={true} margin="normal" component="fieldset">
          <FormLabel component="legend">Width (px or %)</FormLabel>
          <TextField
            size="small"
            value={width || ""}
            placeholder="e.g., 300 or 50%"
            onChange={(e) => {
              const value = e.target.value;
              setProp((props) => {
                if (value === "") {
                  props.width = undefined;
                } else if (!isNaN(value) && value !== "") {
                  props.width = parseInt(value);
                } else {
                  props.width = value;
                }
              });
            }}
            helperText="Enter number for pixels or include % for percentage"
          />
        </FormControl>

        <FormControl fullWidth={true} margin="normal" component="fieldset">
          <FormLabel component="legend">Height (px or %)</FormLabel>
          <TextField
            size="small"
            value={height || ""}
            placeholder="e.g., 200 or 30%"
            onChange={(e) => {
              const value = e.target.value;
              setProp((props) => {
                if (value === "") {
                  props.height = undefined;
                } else if (!isNaN(value) && value !== "") {
                  props.height = parseInt(value);
                } else {
                  props.height = value;
                }
              });
            }}
            helperText="Enter number for pixels or include % for percentage"
          />
        </FormControl>
      </Box>
    </div>
  );
};

Container.craft = {
  props: {
    background: "#ffffff",
    padding: 3,
    width: undefined,
    height: undefined,
    backgroundImage: "",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundOpacity: 1,
  },
  related: {
    settings: ContainerSettings,
  },
};
