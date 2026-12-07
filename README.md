# praktykasieci.pl

Strona „już wkrótce” bloga **Praktyka sieci** (start: 5 stycznia 2027). Jeden plik `index.html`
z licznikiem sprawdzanym w przeglądarce, czcionki hostowane lokalnie w `fonts/` (bez Google Fonts, RODO).
Obrazek podglądu linku (`og-image.png`, 1200×630) i rozwijana „Polityka prywatności” jak na modelesieci.pl.

- `o-mnie/index.html` – podstrona „O mnie” (tekst z `o-mnie.md`). Link w pasku; na telefonie pod menu (hamburger, bez JavaScriptu). Na stronie głównej krótka sekcja „O autorze”.
- `sitemap.xml` (strona główna i „O mnie”) i `robots.txt` dla Google Search Console. Dodając podstronę, dopisz ją do `sitemap.xml` i zmień `lastmod`.
- `404.html` to zwykła strona błędu 404 (z `noindex`, bez przekierowania) z linkami do strony głównej i „O mnie”. Przekierowanie skryptem zgłaszało w Search Console „Strona zawiera przekierowanie”.
- W repozytorium nie ma treści przyszłych artykułów. Pełna strona bloga zostanie wgrana w dniu startu.

Publikowana przez GitHub Pages (gałąź main, katalog główny), domena w `CNAME`.
Poprzednia wersja (przekierowanie całej domeny na modelesieci.pl) jest w historii gita.
