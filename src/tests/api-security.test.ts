
import express from 'express';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import { describe, expect, it, vi } from 'vitest';

vi.mock('../services/BalancaService.js', () => ({
  default: {
    registrarPeso: vi.fn(),
    obterPesoAtual: vi.fn(() => ({
      peso_gramas: 125,
      atualizado_em: new Date().toISOString()
    }))
  }
}));

import authRoutes from '../routes/auth.routes';
import usuarioRoutes from '../routes/usuario.routes';
import parametrizacaoRoutes from '../routes/parametrizacao.routes';
import conferenciaRoutes from '../routes/conferencia.routes';
import balancaRoutes from '../routes/balanca.routes';

const app = express();

app.use(express.json({ limit: '20mb' }));
app.use('/api/auth', authRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/parametrizacao', parametrizacaoRoutes);
app.use('/api/conferencias', conferenciaRoutes);
app.use('/api/balanca', balancaRoutes);

const secret = process.env.JWT_SECRET || 'chave_secreta_padrao';

const token = (perfil: 'admin' | 'conferente' = 'conferente') =>
  jwt.sign(
    { id: 9001, nome: 'Usuario de Teste', perfil },
    secret,
    { expiresIn: '5m' }
  );

describe('API - disponibilidade e contratos públicos', () => {
  it('rejeita login sem e-mail e senha antes de consultar o banco', async () => {
    const response = await request(app).post('/api/auth/login').send({});

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('erro');
  });

  it('rejeita registro sem campos obrigatórios antes de consultar o banco', async () => {
    const response = await request(app)
      .post('/api/auth/registrar')
      .send({ nome: 'Teste' });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('erro');
  });

  it('rejeita peso ausente e peso não numérico', async () => {
    const ausente = await request(app)
      .post('/api/balanca/peso')
      .send({});

    const invalido = await request(app)
      .post('/api/balanca/peso')
      .send({ peso_gramas: 'abc' });

    expect(ausente.status).toBe(400);
    expect(invalido.status).toBe(400);
  });

  it('mantém a consulta de peso acessível sem JWT, conforme integração atual do ESP32/frontend', async () => {
    const response = await request(app).get('/api/balanca/peso');

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('peso_gramas');
    expect(response.body).toHaveProperty('atualizado_em');
  });
});

describe('API - autenticação JWT', () => {
  const protectedEndpoints = [
    ['get', '/api/usuarios'],
    ['post', '/api/usuarios'],
    ['get', '/api/parametrizacao/caixas'],
    ['get', '/api/parametrizacao/skus'],
    ['get', '/api/parametrizacao/icms'],
    ['get', '/api/conferencias/ativas'],
    ['get', '/api/conferencias/finalizadas'],
    ['get', '/api/conferencias/dashboard'],
    ['get', '/api/conferencias/historico-geral'],
    ['get', '/api/conferencias/1']
  ] as const;

  it.each(protectedEndpoints)(
    '%s %s responde 401 sem token',
    async (method, endpoint) => {
      const response = await (request(app) as any)[method](endpoint);

      expect(response.status).toBe(401);
      expect(response.body).toHaveProperty('erro');
    }
  );

  it('responde 401 quando o esquema Authorization não contém token', async () => {
    const response = await request(app)
      .get('/api/conferencias/ativas')
      .set('Authorization', 'Bearer');

    expect(response.status).toBe(401);
  });

  it('responde 403 para JWT inválido', async () => {
    const response = await request(app)
      .get('/api/conferencias/ativas')
      .set('Authorization', 'Bearer token.invalido.assinado');

    expect(response.status).toBe(403);
  });
});

describe('API - autorização por perfil', () => {
  const adminOnlyEndpoints = [
    ['get', '/api/usuarios'],
    ['post', '/api/conferencias/liberar-divergente'],
    ['post', '/api/conferencias/pacotes/1/aprovar-bloqueado'],
    ['post', '/api/conferencias/pacotes/1/cancelar-bloqueado'],
    ['post', '/api/conferencias/1/remover-ultima-remessa'],
    ['delete', '/api/conferencias/pacotes'],
    ['delete', '/api/conferencias/1']
  ] as const;

  it.each(adminOnlyEndpoints)(
    '%s %s bloqueia conferente com 403',
    async (method, endpoint) => {
      const response = await (request(app) as any)[method](endpoint)
        .set('Authorization', `Bearer ${token('conferente')}`)
        .send({});

      expect(response.status).toBe(403);
    }
  );
});

describe('API - validação e comportamento de entrada', () => {
  it('aceita apenas conteúdo JSON parseável para os endpoints que dependem do body', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .set('Content-Type', 'application/json')
      .send('{json quebrado');

    expect(response.status).toBe(400);
  });

  it('rejeita tentativa de conferência sem os campos obrigatórios antes de consultar o banco', async () => {
    const response = await request(app)
      .post('/api/conferencias/conferir')
      .set('Authorization', `Bearer ${token('conferente')}`)
      .send({});

    expect(response.status).toBe(400);
  });

  it('rejeita cadastro de caixa sem os campos obrigatórios', async () => {
    const response = await request(app)
      .post('/api/parametrizacao/caixas')
      .set('Authorization', `Bearer ${token('conferente')}`)
      .send({ codigo_sku: 'CX-TESTE' });

    expect(response.status).toBe(400);
  });

  it('rejeita cadastro de SKU com peso zero', async () => {
    const response = await request(app)
      .post('/api/parametrizacao/skus')
      .set('Authorization', `Bearer ${token('conferente')}`)
      .send({
        codigo_sku: 'SKU-TESTE',
        nome_produto: 'Produto teste',
        peso_unitario_gramas: 0
      });

    expect(response.status).toBe(400);
  });

  it('registra peso numérico negativo no serviço atualmente (achado para avaliação, sem corrigir)', async () => {
    const { default: BalancaService } = await import('../services/BalancaService.js');

    const response = await request(app)
      .post('/api/balanca/peso')
      .send({ peso_gramas: -10 });

    expect(response.status).toBe(200);
    expect(BalancaService.registrarPeso).toHaveBeenCalledWith(-10);
  });

  it('registra Infinity quando recebido como string numérica atualmente (achado para avaliação)', async () => {
    const { default: BalancaService } = await import('../services/BalancaService.js');

    const response = await request(app)
      .post('/api/balanca/peso')
      .send({ peso_gramas: 'Infinity' });

    expect(response.status).toBe(200);
    expect(BalancaService.registrarPeso).toHaveBeenCalledWith(
      Number.POSITIVE_INFINITY
    );
  });
});
