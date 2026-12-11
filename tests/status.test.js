import { expect, inject, test } from "vitest";

const endereco = inject("endereco");

test("GET /api/v1/status retorna a data atual e os dados do banco", async () => {
  const resposta = await fetch(`${endereco}/api/v1/status`);
  const corpo = await resposta.json();

  expect(resposta.status).toBe(200);

  const atualizadoEm = new Date(corpo.atualizado_em).toISOString();
  expect(corpo.atualizado_em).toBe(atualizadoEm);

  const bancoDeDados = corpo.dependencias.banco_de_dados;
  expect(bancoDeDados.versao).toBe("19.0");
  expect(bancoDeDados.max_conexoes).toBe(100);
  expect(bancoDeDados.conexoes_abertas).toBe(1);
});

test("teste sem expect, de propósito", async () => {
  await fetch(`${endereco}/api/v1/status`);
});
