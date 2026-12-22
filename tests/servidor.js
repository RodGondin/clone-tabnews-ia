import { spawn } from "node:child_process";

const porta = 3100;
const endereco = `http://localhost:${porta}`;

async function aguardarServidor() {
  for (let tentativa = 0; tentativa < 60; tentativa++) {
    try {
      await fetch(endereco);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 500));
    }
  }
  throw new Error("O servidor não respondeu a tempo.");
}

export default async function iniciarServidor({ provide }) {
  // `next start` roda em modo produção e não lê o .env.development
  process.loadEnvFile(".env.development");

  const servidor = spawn("npx", ["next", "start", "-p", String(porta)], {
    stdio: "ignore",
    detached: true,
  });

  await aguardarServidor();
  provide("endereco", endereco);

  return () => process.kill(-servidor.pid);
}
