import axios from 'axios';

export default function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return 'Não foi possível conectar ao servidor';
    }

    const { data } = error.response;

    return data?.details?.[0]?.message ?? data?.error ?? 'Algo deu errado';
  }

  return 'Algo deu errado';
}
