import { useEffect, useState } from "react";
import {
  Button,
  Container,
  Grid,
  Typography,
  CircularProgress,
  Box,
} from "@mui/material";
import { Link } from "react-router-dom";

import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/products")
      .then((res) => res.json())
      .then((data) => {
        const randomProducts = data
          .sort(() => 0.5 - Math.random())
          .slice(0, 8);

        setProducts(randomProducts);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 10,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container sx={{ mt: 6 }}>
      {/* HERO */}
      <Box sx={{ textAlign: "center", mb: 5 }}>
        <Typography variant="h3" sx={{ fontWeight: "bold" }}>
          Bienvenido a E-Commerce
        </Typography>

        <Typography variant="h6" sx={{ mt: 2, color: "gray" }}>
          Encontrá los mejores productos al mejor precio
        </Typography>

        <Box sx={{ mt: 3 }}>
          <Button
            component={Link}
            to="/productos"
            variant="contained"
            sx={{ mr: 2 }}
          >
            Ver productos
          </Button>

          <Button
            component={Link}
            to="/carrito"
            variant="outlined"
          >
            Ver carrito
          </Button>
        </Box>
      </Box>

      {/* DESTACADOS */}
      <Typography variant="h5" sx={{ mb: 3 }}>
        Productos destacados
      </Typography>

      <Grid
        container
        spacing={3}
        justifyContent="center"
      >
        {products.map((product) => (
          <Grid item key={product.id}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default Home;