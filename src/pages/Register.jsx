import { useState, useContext } from "react";
import { UserContext } from "../contexts/UserContext";

import {
  Container,
  TextField,
  Button,
  Typography,
} from "@mui/material";

function Register() {
  const { registro } = useContext(UserContext);

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmar, setConfirmar] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nombre || !email || !password || !confirmar) {
      alert("Complete todos los campos");
      return;
    }

    if (password !== confirmar) {
      alert("Las contraseñas no coinciden");
      return;
    }

    registro({
      nombre,
      email,
    });

    alert("Usuario registrado");
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4">
        Registro
      </Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Nombre"
          margin="normal"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <TextField
          fullWidth
          label="Email"
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <TextField
          fullWidth
          label="Confirmar Password"
          type="password"
          margin="normal"
          value={confirmar}
          onChange={(e) => setConfirmar(e.target.value)}
        />

        <Button
          type="submit"
          variant="contained"
          sx={{ mt: 2 }}
        >
          Registrarse
        </Button>
      </form>
    </Container>
  );
}

export default Register;