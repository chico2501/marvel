import { buildAxiosError } from '../test/errors';
import api, {
  refreshSession,
  setAccessToken,
  setOnSessionExpired,
} from './api';

const originalAdapter = api.defaults.adapter;
const user = { id: '1', name: 'Ahri' };

// Troca a camada de rede do axios; os interceptors continuam sendo os reais.
let handler;
let requests;

const requestsTo = (url) => requests.filter((request) => request.url === url);

beforeEach(() => {
  requests = [];
  setAccessToken(null);
  setOnSessionExpired(null);

  api.defaults.adapter = async (config) => {
    requests.push({
      url: config.url,
      data: config.data,
      authorization: config.headers.Authorization,
    });
    const { status = 200, data = {} } = handler(config);

    if (status >= 400) {
      throw Object.assign(buildAxiosError(status, data), { config });
    }
    return { status, data, headers: {}, config };
  };
});

afterAll(() => {
  api.defaults.adapter = originalAdapter;
});

// API que só aceita o token "novo", entregue pelo refresh.
const expiredTokenApi = (config) => {
  if (config.url === '/auth/refresh') {
    return { data: { accessToken: 'novo', user } };
  }
  return config.headers.Authorization === 'Bearer novo'
    ? { data: { ok: true } }
    : { status: 401 };
};

describe('access token', () => {
  it('não envia Authorization sem token', async () => {
    handler = () => ({});

    await api.get('/auth/me');

    expect(requests[0].authorization).toBeUndefined();
  });

  it('envia o token no formato Bearer', async () => {
    handler = () => ({});
    setAccessToken('abc');

    await api.get('/auth/me');

    expect(requests[0].authorization).toBe('Bearer abc');
  });
});

describe('refreshSession', () => {
  it('devolve o usuário e guarda o novo token', async () => {
    handler = expiredTokenApi;

    await expect(refreshSession()).resolves.toEqual(user);
    await api.get('/auth/me');

    expect(requestsTo('/auth/me')[0].authorization).toBe('Bearer novo');
  });

  it('compartilha a requisição entre chamadas simultâneas', async () => {
    handler = expiredTokenApi;

    await Promise.all([refreshSession(), refreshSession()]);
    expect(requestsTo('/auth/refresh')).toHaveLength(1);

    await refreshSession();
    expect(requestsTo('/auth/refresh')).toHaveLength(2);
  });

  it('usa navigator.locks quando disponível', async () => {
    handler = expiredTokenApi;
    const request = jest.fn((_, callback) => callback());
    Object.defineProperty(navigator, 'locks', {
      value: { request },
      configurable: true,
    });

    try {
      await expect(refreshSession()).resolves.toEqual(user);
    } finally {
      delete navigator.locks;
    }

    expect(request).toHaveBeenCalledWith('auth-refresh', expect.any(Function));
  });
});

describe('resposta 401', () => {
  it('renova a sessão e repete a requisição com o mesmo corpo', async () => {
    handler = expiredTokenApi;
    setAccessToken('velho');

    const { data } = await api.post('/auth/password', { password: '12345678' });

    expect(data).toEqual({ ok: true });
    const [first, second] = requestsTo('/auth/password');
    expect(first.authorization).toBe('Bearer velho');
    expect(second.authorization).toBe('Bearer novo');
    expect(JSON.parse(second.data)).toEqual({ password: '12345678' });
  });

  it('faz um único refresh para várias requisições simultâneas', async () => {
    handler = expiredTokenApi;

    await Promise.all([api.get('/a'), api.get('/b')]);

    expect(requestsTo('/auth/refresh')).toHaveLength(1);
  });

  it('repete a requisição uma única vez', async () => {
    handler = (config) =>
      config.url === '/auth/refresh'
        ? { data: { accessToken: 'novo', user } }
        : { status: 401 };

    await expect(api.get('/auth/me')).rejects.toMatchObject({
      response: { status: 401 },
    });

    expect(requestsTo('/auth/me')).toHaveLength(2);
    expect(requestsTo('/auth/refresh')).toHaveLength(1);
  });

  it('não tenta renovar quando o próprio login falha', async () => {
    handler = () => ({ status: 401 });

    await expect(api.post('/auth/login')).rejects.toMatchObject({
      response: { status: 401 },
    });

    expect(requests).toHaveLength(1);
  });

  it('encerra a sessão quando o refresh devolve 401', async () => {
    handler = () => ({ status: 401 });
    const onSessionExpired = jest.fn();
    setOnSessionExpired(onSessionExpired);
    setAccessToken('velho');

    await expect(api.get('/auth/me')).rejects.toThrow();
    expect(onSessionExpired).toHaveBeenCalledTimes(1);

    handler = () => ({});
    await api.get('/publico');
    expect(requestsTo('/publico')[0].authorization).toBeUndefined();
  });

  it('mantém a sessão quando o refresh falha por outro motivo', async () => {
    handler = (config) => ({
      status: config.url === '/auth/refresh' ? 500 : 401,
    });
    const onSessionExpired = jest.fn();
    setOnSessionExpired(onSessionExpired);

    await expect(api.get('/auth/me')).rejects.toMatchObject({
      response: { status: 500 },
    });

    expect(onSessionExpired).not.toHaveBeenCalled();
  });
});

it('não renova a sessão em erros diferentes de 401', async () => {
  handler = () => ({ status: 500 });

  await expect(api.get('/auth/me')).rejects.toMatchObject({
    response: { status: 500 },
  });

  expect(requests).toHaveLength(1);
});
