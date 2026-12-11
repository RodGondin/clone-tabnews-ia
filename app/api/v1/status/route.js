import { consultar } from "@/infra/database";

export async function GET() {
  const versao = await consultar("SHOW server_version;");
  const maxConexoes = await consultar("SHOW max_connections;");
  const conexoesAbertas = await consultar({
    text: "SELECT count(*)::int AS total FROM pg_stat_activity WHERE datname = $1;",
    values: [process.env.POSTGRES_DB],
  });

  return Response.json({
    atualizado_em: new Date().toISOString(),
    dependencias: {
      banco_de_dados: {
        versao: "18.0", // errado de propósito
        max_conexoes: Number(maxConexoes.rows[0].max_connections),
        conexoes_abertas: conexoesAbertas.rows[0].total,
      },
    },
  });
}
