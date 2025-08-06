// pages/index.js
import React from "react";
import { Typography, Paper, Grid, Box, Divider } from "@mui/material";

import { Toolbox } from "./components/Toolbox";
import { SettingsPanel } from "./components/SettingsPanel";

import { Container } from "./components/user/Container";
import { Button } from "./components/user/Button";
import { Card, CardBottom, CardTop } from "./components/user/Card";
import { Text } from "./components/user/Text";

import { Editor, Frame, Element } from "@craftjs/core";
import { Topbar } from "./components/Topbar";
import { Image } from "./components/user/Image";
import { Layers } from "@craftjs/layers";

export default function App() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "grey.50" }}>
      <Paper
        elevation={2}
        sx={{
          mb: 3,
          borderRadius: 0,
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        }}
      >
        <Typography
          variant="h4"
          align="center"
          sx={{
            py: 3,
            color: "white",
            fontWeight: 600,
            letterSpacing: "0.5px",
          }}
        >
          Page Editor Studio
        </Typography>
      </Paper>

      <Editor resolver={{ Card, Button, Text, Container, Image }}>
        {/* <HoverEffect /> */}
        <Topbar />
        <Grid container spacing={3} sx={{ px: 2, maxWidth: "100%", margin: 0 }}>
          <Grid item xs={12} md={8} width={"75vw"}>
            <Paper
              elevation={3}
              sx={{
                minHeight: "calc(100vh - 200px)",
                borderRadius: 2,
                overflow: "hidden",
                background: "#fff",
              }}
            >
              <Box
                sx={{
                  bgcolor: "primary.main",
                  color: "white",
                  px: 2,
                  py: 1.5,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 500 }}>
                  Canvas
                </Typography>
              </Box>
              <Divider />
              <Box sx={{ p: 2, overflow: "auto" }} minHeight={"50vh"}>
                <Frame>
                  <Element
                    // style={{ minHeight: "100%" }}
                    is={Container}
                    padding={5}
                    background="#eee"
                    minHeight={"100vh"}
                    // position="relative"
                    canvas
                  >
                    <Card
                      backgroundImage={
                        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80"
                      }
                    />
                    {/* <FreeDraggableBox top={100} left={100}>
                      // 🔥 Drag Me Anywhere //{" "}
                    </FreeDraggableBox> */}
                    <Button size="small" variant="outlined">
                      {/* Click */}
                      <Text size="small" text="Click" />
                    </Button>
                    <Text size="small" text="Hi world!" />
                    <Element
                      is={Container}
                      padding={6}
                      style={{ marginTop: 10 }}
                      background="#999"
                      canvas
                    >
                      <Text size="small" text="It's me again!" />
                      <Text size="small" text="It's me again2 !" />
                    </Element>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-around",
                      }}
                    >
                      <Element
                        is={Container}
                        padding={6}
                        style={{
                          marginTop: 20,
                          minHeight: "20vh",
                          boxShadow: "none",
                          width: "30%",
                          border: "1px dashed black",
                        }}
                        background="#eee"
                        canvas
                      >
                        {/* <Text size="small" text="It's me again!" />
                      <Text size="small" text="It's me again2 !" /> */}
                      </Element>
                      <Element
                        is={Container}
                        padding={6}
                        style={{
                          marginTop: 20,
                          minHeight: "20vh",
                          boxShadow: "none",
                          width: "30%",
                          border: "1px dashed black",
                        }}
                        background="#eee"
                        canvas
                      >
                        {/* <Text size="small" text="It's me again!" />
                      <Text size="small" text="It's me again2 !" /> */}
                      </Element>
                      <Element
                        is={Container}
                        padding={6}
                        style={{
                          marginTop: 20,
                          minHeight: "20vh",
                          boxShadow: "none",
                          width: "30%",
                          border: "1px dashed black",
                        }}
                        background="#eee"
                        canvas
                      >
                        {/* <Text size="small" text="It's me again!" />
                      <Text size="small" text="It's me again2 !" /> */}
                      </Element>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-around",
                      }}
                    >
                      <Element
                        is={Container}
                        padding={6}
                        style={{
                          marginTop: 20,
                          minHeight: "20vh",
                          boxShadow: "none",
                          width: "40%",
                          border: "1px dashed black",
                        }}
                        background="#eee"
                        canvas
                      >
                        <Image
                          height={"100%"}
                          alt="Mountain"
                          width={"100%"}
                          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80"
                        />
                        {/* <Text size="small" text="It's me again!" />
                      <Text size="small" text="It's me again2 !" /> */}
                      </Element>
                      <Element
                        is={Container}
                        padding={6}
                        style={{
                          marginTop: 20,
                          minHeight: "20vh",
                          boxShadow: "none",
                          width: "40%",
                          border: "1px dashed black",
                        }}
                        background="#eee"
                        canvas
                      >
                        {/* <Text size="small" text="It's me again!" />
                      <Text size="small" text="It's me again2 !" /> */}
                      </Element>
                    </div>
                  </Element>
                </Frame>
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4} width={"20vw"}>
            <Paper
              elevation={3}
              sx={{
                height: "calc(100vh - 200px)",
                borderRadius: 2,
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  bgcolor: "secondary.main",
                  color: "white",
                  px: 2,
                  py: 1.5,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 500 }}>
                  Tools & Settings
                </Typography>
              </Box>
              <Divider />
              <Box sx={{ height: "calc(100% - 60px)", overflow: "auto" }}>
                <Box sx={{ p: 2 }}>
                  <Typography
                    variant="subtitle2"
                    sx={{
                      mb: 2,
                      fontWeight: 600,
                      color: "text.secondary",
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                    }}
                  >
                    Toolbox
                  </Typography>
                  <Toolbox />
                </Box>
                <Divider sx={{ mx: 2 }} />
                <Box sx={{ p: 2 }}>
                  <Typography
                    variant="subtitle2"
                    sx={{
                      mb: 2,
                      fontWeight: 600,
                      color: "text.secondary",
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                    }}
                  >
                    Settings
                  </Typography>
                  <SettingsPanel />
                </Box>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Editor>
    </Box>
  );
}

/*

Every element that is rendered in <Frame /> is managed by an object in the editor's internal state called a Node which describes the element, its events, and props among other things.

Whether an element is draggable or droppable (or neither) depends on the type of Node that manages it.

If the Node is a Canvas, then it's droppable
If the Node is an immediate child of a Canvas, then it's draggable.
By default, every element inside the <Frame /> will have a non-Canvas Node automatically defined for it
*/
