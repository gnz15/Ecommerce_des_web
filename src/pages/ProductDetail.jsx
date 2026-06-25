import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { Container, Typography, Button } from "@mui/material";

function ProductDetail() {
  const { id } = useParams();
  console.log("ID:", id);
  const { agregarProducto } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://api.escuelajs.co/api/v1/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <h2>Cargando producto...</h2>;

  if (!product) return <h2>Producto no encontrado</h2>;

  return (
    <Container sx={{ mt: 4 }}>
      <img
        src={
          product.images?.[0] ||
          "https://via.placeholder.com/400"
        }
        alt={product.title}
        width="400"
      />

      <Typography variant="h4" sx={{ mt: 2 }}>
        {product.title}
      </Typography>

      <Typography variant="body1" sx={{ mt: 2 }}>
        {product.description}
      </Typography>

      <Typography variant="h5" sx={{ mt: 2 }}>
        ${product.price}
      </Typography>

      <Typography sx={{ mt: 1 }}>
        Categoría: {product.category?.name}
      </Typography>

      <Button
        variant="contained"
        sx={{ mt: 3 }}
        onClick={() => agregarProducto(product)}
      >
        Agregar al carrito
      </Button>
    </Container>
  );
}

export default ProductDetail;