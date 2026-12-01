const mongoose = require("mongoose");

// Versão de teste: um único banco (só guarda a configuração e o histórico do Anti-Raid).
async function connectDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("[DATABASE] Conectado ao MongoDB com sucesso.");
  } catch (err) {
    console.error("[DATABASE] Erro ao conectar no MongoDB:", err);
    process.exit(1);
  }
}

module.exports = { connectDatabase };
