import { useState } from "react";

import {
  Grid,
  Container,
  TextField,
  MenuItem,
  Button,
  Box,
} from "@mui/material";

import useProducts from "../hooks/useProducts";
import useCategories from "../hooks/useCategories";

import ProductCard from "../components/ProductCard";

function Products() {
  const { products, loading, error } = useProducts();
  const { categories } = useCategories();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  // PAGINADO
  const [page, setPage] = useState(1);
  const productsPerPage = 8;

  if (loading) return <h2>Cargando...</h2>;
  if (error) return <h2>Error</h2>;

  // FILTROS
  const filteredProducts = products.filter((product) => {
    const matchName = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "" ||
      product.category?.name === category;

    return matchName && matchCategory;
  });

  // PAGINADO LOGIC
  const indexOfLast = page * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirst,
    indexOfLast
  );

  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const nextPage = () => {
    if (page < totalPages) setPage(page + 1);
  };

  const prevPage = () => {
    if (page > 1) setPage(page - 1);
  };

  return (
    <Container sx={{ mt: 4 }}>
      {/* BUSCADOR */}
      <TextField
        fullWidth
        label="Buscar producto"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
        sx={{ mb: 3 }}
      />

      {/* CATEGORÍAS */}
      <TextField
        select
        fullWidth
        label="Categoría"
        value={category}
        onChange={(e) => {
          setCategory(e.target.value);
          setPage(1);
        }}
        sx={{ mb: 3 }}
      >
        <MenuItem value="">Todas</MenuItem>

        {categories.map((cat) => (
          <MenuItem key={cat.id} value={cat.name}>
            {cat.name}
          </MenuItem>
        ))}
      </TextField>

      {/* PRODUCTOS */}
      <Grid container spacing={3}>
        {currentProducts.map((product) => (
          <Grid item key={product.id}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>

      {/* PAGINADO */}
      <Box
        sx={{
          mt: 4,
          display: "flex",
          justifyContent: "center",
          gap: 2,
        }}
      >
        <Button
          variant="contained"
          onClick={prevPage}
          disabled={page === 1}
        >
          Anterior
        </Button>

        <Button variant="outlined" disabled>
          Página {page} de {totalPages}
        </Button>

        <Button
          variant="contained"
          onClick={nextPage}
          disabled={page === totalPages}
        >
          Siguiente
        </Button>
      </Box>
    </Container>
  );
}

export default Products;