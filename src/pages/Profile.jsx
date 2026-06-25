import { useContext } from "react";

import { UserContext } from "../contexts/UserContext";
import { CartContext } from "../contexts/CartContext";

import {
  Container,
  Typography,
  Button,
} from "@mui/material";

function Profile() {
  const { usuario, logout } = useContext(UserContext);
  const { cart } = useContext(CartContext);

  if (!usuario) {
    return (
      <Container sx={{ mt: 4 }}>
        <Typography variant="h5">
          No hay usuario logueado
        </Typography>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4">
        Perfil
      </Typography>

      <Typography sx={{ mt: 2 }}>
        Nombre: {usuario.nombre}
      </Typography>

      <Typography>
        Email: {usuario.email}
      </Typography>

      <Typography>
        Productos en carrito: {cart.length}
      </Typography>

      <Button
        variant="contained"
        color="error"
        sx={{ mt: 2 }}
        onClick={logout}
      >
        Cerrar sesión
      </Button>
    </Container>
  );
}

export default Profile;