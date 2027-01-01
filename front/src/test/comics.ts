export function buildComic(id: number, title: string) {
  return {
    id,
    title,
    thumbnail: { path: `http://img.test/${id}`, extension: 'jpg' },
  };
}
