# studio-site

Stüdyonun GitHub Pages sitesi: https://serkankutlu.github.io/studio-site/

- `c/`: oyunların PAYLAŞ düğmesinin ürettiği meydan okuma bağlantısı (`c/?g=<oyun>&s=<tohum>&p=<skor>`).
  Oyun telefonda kuruluysa oyunu o tohumla açar; değilse mağazaya gönderir ya da "yakında" der.
- `oyunlar.js`: oyun listesi. Yeni oyun ya da mağazaya çıkış (`yayinda: true`, iOS kimliği) burada güncellenir.
- Oyunun derin bağlantı şeması `studio-<gameId>`; Android'de manifestteki intent-filter, iOS'ta Player Settings →
  Supported URL schemes ile tanımlanır (`studio-core` → `Documentation~/paylasim.md`).
