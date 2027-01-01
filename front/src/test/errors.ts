// Erro no formato do axios. Sem status, simula falha de conexão.
export function buildAxiosError(status?: number, data?: unknown) {
  return Object.assign(new Error('Request failed'), {
    isAxiosError: true,
    response: status ? { status, data } : undefined,
  });
}
