import { catalogToCsv } from './csv.js';

const button = document.getElementById('download-csv');
const status = document.getElementById('csv-status');

button.addEventListener('click', async () => {
  button.disabled = true;
  status.textContent = 'Preparando CSV…';
  let url;
  try {
    const response = await fetch('./logos-parana.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error('Catálogo indisponível');
    const csv = catalogToCsv(await response.json());
    url = URL.createObjectURL(new Blob([csv], { type:'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'logos-parana.csv';
    document.body.append(link);
    link.click();
    link.remove();
    status.textContent = 'CSV preparado com sucesso.';
  } catch {
    status.textContent = 'Não foi possível baixar o CSV. Tente novamente.';
  } finally {
    if (url) setTimeout(() => URL.revokeObjectURL(url), 1000);
    button.disabled = false;
  }
});
button.disabled = false;
