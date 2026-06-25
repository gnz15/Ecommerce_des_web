import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
} from "@mui/material";

import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Card
      sx={{
        maxWidth: 300,
        transition: "0.3s",
        "&:hover": {
          transform: "scale(1.03)",
          boxShadow: 6,
        },
      }}
    >
      <CardMedia
        component="img"
        height="200"
        image={
          product.images && product.images.length > 0
            ? product.images[0]
            : "https://via.placeholder.com/300x200?text=Sin+Imagen"
        }
        alt={product.title}
      />

      <CardContent sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
          {product.title}
        </Typography>

        <Typography variant="h6">
          ${product.price}
        </Typography>

        <Button
          component={Link}
          to={`/producto/${product.id}`}
          variant="contained"
          fullWidth
          sx={{ mt: 2 }}
        >
          Ver detalle
        </Button>
      </CardContent>
    </Card>
  );
}

export default ProductCard;