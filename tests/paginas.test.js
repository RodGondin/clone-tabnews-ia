import { expect, inject, test } from "vitest";

const endereco = inject("endereco");

test("a página inicial retorna 200 e mostra Em Construção", async () => {
  const resposta = await fetch(endereco);
  const html = await resposta.text();

  expect(resposta.status).toBe(200);
  expect(html).toContain("Em Construção");
});

test("um endereço inexistente retorna 404", async () => {
  const resposta = await fetch(`${endereco}/pagina-que-nao-existe`);

  expect(resposta.status).toBe(404);
});
