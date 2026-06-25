import { useState } from "react";

import {
  Container,
  TextField,
  Button,
  Typography,
} from "@mui/material";

function Contact() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [asunto, setAsunto] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nombre || !email || !asunto || !mensaje) {
      alert("Complete todos los campos");
      return;
    }

    alert("Mensaje enviado correctamente");

    setNombre("");
    setEmail("");
    setAsunto("");
    setMensaje("");
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Formulario de contacto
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
          label="Asunto"
          margin="normal"
          value={asunto}
          onChange={(e) => setAsunto(e.target.value)}
        />

        <TextField
          fullWidth
          multiline
          rows={4}
          label="Mensaje"
          margin="normal"
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
        />

        <Button
          type="submit"
          variant="contained"
          sx={{ mt: 2 }}
        >
          Enviar
        </Button>
      </form>
    </Container>
  );
}

export default Contact;