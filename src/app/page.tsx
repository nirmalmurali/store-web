"use client";

import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  Stack,
  Chip,
} from "@mui/material";
import { ShoppingCart, Favorite, Settings } from "@mui/icons-material";

export default function Home() {
  return (
    <Container maxWidth="lg">
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          py: 8,
        }}
      >
        <Typography
          variant="h2"
          component="h1"
          gutterBottom
          fontWeight="bold"
          textAlign="center"
        >
          Welcome to Store Web
        </Typography>

        <Typography
          variant="h5"
          color="text.secondary"
          paragraph
          textAlign="center"
          sx={{ mb: 4 }}
        >
          Next.js 16 + TypeScript + Material-UI (MUI)
        </Typography>

        <Stack direction="row" spacing={2} sx={{ mb: 6 }}>
          <Chip label="Next.js 16" color="primary" />
          <Chip label="TypeScript" color="secondary" />
          <Chip label="MUI v7" color="success" />
          <Chip label="React 19" color="info" />
        </Stack>

        <Stack direction="row" spacing={2} sx={{ mb: 6 }}>
          <Button variant="contained" startIcon={<ShoppingCart />} size="large">
            Shop Now
          </Button>
          <Button variant="outlined" startIcon={<Favorite />} size="large">
            Wishlist
          </Button>
          <Button variant="text" startIcon={<Settings />} size="large">
            Settings
          </Button>
        </Stack>

        <Box
          sx={{
            display: "grid",
            gap: 3,
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            width: "100%",
          }}
        >
          <Card elevation={3}>
            <CardContent>
              <Typography variant="h6" gutterBottom color="primary">
                🚀 Fast Performance
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Built with Next.js 16 and optimized for speed with the latest
                features.
              </Typography>
            </CardContent>
          </Card>

          <Card elevation={3}>
            <CardContent>
              <Typography variant="h6" gutterBottom color="primary">
                🎨 Beautiful UI
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Powered by Material-UI v7 with customizable themes and
                components.
              </Typography>
            </CardContent>
          </Card>

          <Card elevation={3}>
            <CardContent>
              <Typography variant="h6" gutterBottom color="primary">
                💪 Type Safe
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Full TypeScript support for better developer experience and code
                quality.
              </Typography>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ mt: 6, textAlign: "center" }}>
          <Typography variant="body2" color="text.secondary">
            Edit{" "}
            <code
              style={{
                backgroundColor: "#f5f5f5",
                padding: "2px 6px",
                borderRadius: "4px",
              }}
            >
              src/app/page.tsx
            </code>{" "}
            to get started
          </Typography>
        </Box>
      </Box>
    </Container>
  );
}
