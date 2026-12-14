import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isPrivateScreen } from '../src/lib/private-screen.ts';

const known = slug => slug === 'arroz-com-feijao';

test('private shell includes all main sections and authenticated nested screens', () => {
  for (const path of ['/', '/agua', '/receitas', '/compras', '/perfil', '/agua/configurar', '/preferencias', '/casal/progresso', '/receitas/arroz-com-feijao', '/receitas/meal-123456789012']) {
    assert.equal(isPrivateScreen(path, known), true, path);
  }
});

test('login and invalid URLs never mount the private shell', () => {
  for (const path of ['/login', '/cadastro', '/erro', '/receitas/inexistente', '/receitas/meal-1234567890123', '/receitas/meal-12/lixo', '/api/recipes']) {
    assert.equal(isPrivateScreen(path, known), false, path);
  }
});
