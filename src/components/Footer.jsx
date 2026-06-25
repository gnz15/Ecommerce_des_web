import { Container, Typography, Box } from "@mui/material";

function Footer() {
  return (
    <Box
      sx={{
        mt: 6,
        py: 4,
        backgroundColor: "#1976d2",
        color: "white",
      }}
    >
      <Container>
        <Typography variant="h6">
          E-Commerce React
        </Typography>

        <Typography>
          Email: contacto@ecommerce.com
        </Typography>

        <Typography>
          Tel: +54 11 1234-5678
        </Typography>

        <Typography>
          Dirección: Buenos Aires, Argentina
        </Typography>

        <Typography>
          Redes: @ecommerce_fake
        </Typography>

        <Typography sx={{ mt: 2 }}>
          © 2026 E-Commerce - Todos los derechos reservados
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;