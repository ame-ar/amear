import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  root,
  publicDir: false,
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: resolve(root, "index.html"),
        manutencao: resolve(root, "servicos/manutencao/index.html"),
        limpezaHigienizacao: resolve(root, "servicos/limpeza-higienizacao/index.html"),
        instalacao: resolve(root, "servicos/instalacao/index.html"),
        pmocLaudoTecnico: resolve(root, "servicos/pmoc-laudo-tecnico/index.html")
      }
    }
  }
});
