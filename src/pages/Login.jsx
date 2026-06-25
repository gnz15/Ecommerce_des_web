import { useState, useContext } from "react";
import { UserContext } from "../contexts/UserContext";

import {
  Container,
  TextField,
  Button,
  Typography,
} from "@mui/material";

function Login() {
  const { login } = useContext(UserContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      alert("Complete todos los campos");
      return;
    }
    
    login({
      nombre: "Usuario",
      email,
    });
    alert("Sesión iniciada");
  
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4">
        Login
      </Typography>

      <form onSubmit={handleSubmit}>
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

        <Button
          type="submit"
          variant="contained"
          sx={{ mt: 2 }}
        >
          Ingresar
        </Button>
      </form>
    </Container>
  );
}

export default Login;