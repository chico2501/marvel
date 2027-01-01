import { buildAxiosError } from '../test/errors';
import getErrorMessage from './getErrorMessage';

describe('getErrorMessage', () => {
  it('avisa quando não há resposta do servidor', () => {
    expect(getErrorMessage(buildAxiosError())).toBe(
      'Não foi possível conectar ao servidor'
    );
  });

  it('prioriza a mensagem do primeiro detalhe de validação', () => {
    const error = buildAxiosError(400, {
      error: 'Dados inválidos',
      details: [{ message: 'E-mail inválido' }, { message: 'Senha curta' }],
    });

    expect(getErrorMessage(error)).toBe('E-mail inválido');
  });

  it.each([
    ['sem details', { error: 'Credenciais inválidas' }],
    ['com details vazio', { error: 'Credenciais inválidas', details: [] }],
  ])('usa o campo error %s', (_, data) => {
    expect(getErrorMessage(buildAxiosError(401, data))).toBe(
      'Credenciais inválidas'
    );
  });

  it.each([
    ['resposta sem corpo', buildAxiosError(500)],
    ['erro que não é do axios', new Error('falhou')],
    ['valor indefinido', undefined],
  ])('usa a mensagem genérica para %s', (_, error) => {
    expect(getErrorMessage(error)).toBe('Algo deu errado');
  });
});
