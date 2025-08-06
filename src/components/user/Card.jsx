// components/user/Card.js
import React from "react";
import { Text } from "./Text";
import { Button } from "./Button";
import { Container } from "./Container";
import { Element, useEditor, useNode } from "@craftjs/core";
import {
  FormControl,
  FormLabel,
  Box,
  Typography,
  Select,
  MenuItem,
  InputLabel,
  Button as MaterialButton,
  IconButton,
  TextField,
  Slider,
} from "@mui/material";
import { HexColorPicker } from "react-colorful";
import { Delete as DeleteIcon, Image as ImageIcon } from "@mui/icons-material";

export const CardTop = ({ children }) => {
  const {
    connectors: { connect },
  } = useNode();
  return (
    <div ref={connect} className="text-only">
      {children}
    </div>
  );
};

CardTop.craft = {
  rules: {
    // Only accept Text
    canMoveIn: (incomingNodes) =>
      incomingNodes.every((incomingNode) => incomingNode.data.type === Text),
  },
};

export const CardBottom = ({ children }) => {
  const {
    connectors: { connect },
  } = useNode();
  return <div ref={connect}>{children}</div>;
};

CardBottom.craft = {
  rules: {
    // Only accept Buttons
    canMoveIn: (incomingNodes) =>
      incomingNodes.every((incomingNode) => incomingNode.data.type === Button),
  },
};

export const Card = ({
  background,
  padding = 20,
  backgroundImage,
  backgroundSize = "cover",
  backgroundPosition = "center",
  backgroundRepeat = "no-repeat",
  backgroundOpacity = 1,
}) => {
  return (
    <Container
      background={background}
      padding={padding}
      backgroundImage={backgroundImage}
      backgroundSize={backgroundSize}
      backgroundPosition={backgroundPosition}
      backgroundRepeat={backgroundRepeat}
      backgroundOpacity={backgroundOpacity}
    >
      <Element id="text" is="div" canvas>
        <Text text="Title" fontSize={20} />
        <Text text="Subtitle" fontSize={15} />
      </Element>
      <Element id="buttons" is="div" canvas>
        <Button size="small" variant="outlined">
          Learn more
        </Button>
      </Element>
    </Container>
  );
};

export const CardSettings = () => {
  const {
    background,
    padding,
    backgroundImage,
    backgroundSize,
    backgroundPosition,
    backgroundRepeat,
    backgroundOpacity,
    actions: { setProp },
  } = useNode((node) => ({
    background: node.data.props.background,
    padding: node.data.props.padding,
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
            id="card-background-image-upload"
            type="file"
            onChange={handleImageUpload}
          />
          <label htmlFor="card-background-image-upload">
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
    </div>
  );
};

Card.craft = {
  props: {
    background: "#ffffff",
    padding: 3,
    backgroundImage: "",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundOpacity: 1,
  },
  related: {
    settings: CardSettings,
  },
};
