import { useContext } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  Typography,
  Box,
} from "@mui/material";
import { Link } from "react-router-dom";

import { UserContext } from "../contexts/UserContext";
import { CartContext } from "../contexts/CartContext";

function Navbar() {
  const { usuario, logout } = useContext(UserContext);
  const { cart } = useContext(CartContext);

  return (
    <AppBar position="static">
      <Toolbar>

        <Typography sx={{ flexGrow: 1, fontWeight: "bold" }}>
          E-Commerce
        </Typography>

        <Button color="inherit" component={Link} to="/">
          Home
        </Button>

        <Button color="inherit" component={Link} to="/productos">
          Productos
        </Button>

        <Button color="inherit" component={Link} to="/contacto">
          Contacto
        </Button>

        <Button color="inherit" component={Link} to="/carrito">
          Carrito ({cart.length})
        </Button>

        <Button color="inherit" component={Link} to="/perfil">
          Perfil
        </Button>


        {usuario ? (
          <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
            <Typography sx={{ color: "white" }}>
              {usuario.nombre}
            </Typography>

            <Button color="inherit" onClick={logout}>
              Logout
            </Button>
          </Box>
        ) : (
          <>
            <Button color="inherit" component={Link} to="/login">
              Login
            </Button>

            <Button color="inherit" component={Link} to="/registro">
              Registro
            </Button>
          </>
        )}

      </Toolbar>
    </AppBar>
  );
}

export default Navbar;