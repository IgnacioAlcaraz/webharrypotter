import app from "./app";
import dotenv from "dotenv";

// Cargar variables de entorno
dotenv.config();

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`
  ################################################
  🛡️  Servidor Mágico corriendo en puerto: ${PORT} 🛡️
  ################################################
  `);
});
