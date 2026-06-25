import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";

import {
  Container,
  Typography,
  Button,
} from "@mui/material";

function Cart() {
  const {
    cart,
    eliminarProducto,
    vaciarCarrito,
    total,
  } = useContext(CartContext);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4">
        Carrito
      </Typography>

      {cart.length === 0 ? (
        <Typography sx={{ mt: 2 }}>
          El carrito está vacío
        </Typography>
      ) : (
        <>
          {cart.map((product) => (
            <div
              key={product.id}
              style={{
                marginTop: "20px",
                padding: "10px",
                borderBottom: "1px solid #ccc",
              }}
            >
              <Typography variant="h6">
                {product.title}
              </Typography>

              <Typography>
                Precio: ${product.price}
              </Typography>

              <Button
                color="error"
                onClick={() =>
                  eliminarProducto(product.id)
                }
              >
                Eliminar
              </Button>
            </div>
          ))}

          <Typography
            variant="h5"
            sx={{ mt: 3 }}
          >
            Total: ${total}
          </Typography>

          <Button
            variant="contained"
            color="error"
            sx={{ mt: 2 }}
            onClick={vaciarCarrito}
          >
            Vaciar carrito
          </Button>
        </>
      )}
    </Container>
  );
}

export default Cart;