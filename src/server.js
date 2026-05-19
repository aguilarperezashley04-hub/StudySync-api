import express from "express";

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Sistema de coordinación de grupos de estudio");
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});