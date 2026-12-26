// Gera mock-api/db.json e capas SVG em mock-api/images com dados de exemplo
// no mesmo formato da API da Marvel (que está fora do ar).
const fs = require('fs');
const path = require('path');

const PORT = process.env.MOCK_API_PORT || 3001;
const imagesDir = path.join(__dirname, 'images');
fs.mkdirSync(imagesDir, { recursive: true });

const comics = [
  ['Amazing Spider-Man (2018) #1', 'Peter Parker volta ao básico: aluguel atrasado, um novo emprego e um vilão misterioso pelas ruas de Nova York.', '#c62828'],
  ['Avengers (2018) #1', 'Os Vingadores se reúnem diante de uma ameaça antiga que desperta no fundo da Terra.', '#1565c0'],
  ['Captain America (2018) #1', 'Steve Rogers enfrenta um país dividido e precisa decidir o que o escudo ainda representa.', '#283593'],
  ['Black Panther (2018) #1', 'T\'Challa acorda longe de Wakanda, sem memória, no meio de uma guerra entre as estrelas.', '#4a148c'],
  ['Thor (2018) #1', 'O novo Rei de Asgard tenta reconstruir os Dez Reinos depois da guerra.', '#37474f'],
  ['Iron Man (2020) #1', 'Tony Stark deixa a tecnologia de ponta de lado e volta a construir armaduras com as próprias mãos.', '#b71c1c'],
  ['X-Men (2019) #1', 'Na ilha de Krakoa, os mutantes constroem uma nova nação e um novo futuro.', '#f9a825'],
  ['Hulk (2021) #1', 'Bruce Banner transforma o Hulk em uma nave e parte para longe da Terra.', '#2e7d32'],
  ['Doctor Strange (2018) #1', 'Sem conseguir usar magia na Terra, Stephen Strange busca respostas no espaço.', '#00695c'],
  ['Captain Marvel (2019) #1', 'Carol Danvers volta a Nova York e encontra um velho inimigo à sua espera.', '#ad1457'],
  ['Daredevil (2019) #1', 'Depois de um acidente trágico, Matt Murdock questiona se deve continuar como Demolidor.', '#880e4f'],
  ['Fantastic Four (2018) #1', 'A primeira família da Marvel está de volta, e o universo nunca mais será o mesmo.', '#0277bd'],
];

const escapeXml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const svg = (title, color) => {
  const words = title.split(' ');
  const lines = [];
  let cur = '';
  words.forEach((w) => {
    if ((cur + ' ' + w).trim().length > 16) {
      lines.push(cur.trim());
      cur = w;
    } else cur += ` ${w}`;
  });
  if (cur.trim()) lines.push(cur.trim());
  const text = lines
    .map(
      (l, i) =>
        `<text x="150" y="${200 + i * 34}" font-family="Arial, sans-serif" font-size="26" font-weight="bold" fill="#fff" text-anchor="middle">${escapeXml(l)}</text>`
    )
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450"><rect width="300" height="450" fill="${color}"/><rect x="12" y="12" width="276" height="426" fill="none" stroke="#fff" stroke-width="4"/><text x="150" y="80" font-family="Arial, sans-serif" font-size="22" fill="#fff" text-anchor="middle" letter-spacing="4">EXEMPLO</text>${text}</svg>`;
};

const db = {
  comics: comics.map(([title, description, color], i) => {
    const id = 1001 + i;
    fs.writeFileSync(path.join(imagesDir, `comic-${id}.svg`), svg(title, color));
    return {
      id,
      title,
      description,
      thumbnail: {
        path: `http://localhost:${PORT}/images/comic-${id}`,
        extension: 'svg',
      },
    };
  }),
};

fs.writeFileSync(path.join(__dirname, 'db.json'), JSON.stringify(db, null, 2));
console.log(`Gerados ${db.comics.length} comics em mock-api/db.json`);
