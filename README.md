# praktykasieci.pl

Blog **Praktyka sieci** (start: 5 stycznia 2027). Stronę buduje GitHub Pages (Jekyll, bez dodatkowych wtyczek)
z gałęzi `main`, domena w `CNAME`.

Wzór artykułu: [_szablony/artykul.md](_szablony/artykul.md).

## Jak to działa

- Dopóki w `_posts/` nie ma artykułu z `published: true`, strona główna jest w wersji „Już wkrótce”.
  Po dodaniu pierwszego sama pokazuje najnowsze artykuły (do trzech), a w menu pojawia się „Artykuły”.
- Przyszłych artykułów nie trzymamy w repozytorium (jest publiczne).
- Ustalenia: bez kategorii, bez zapowiedzi, jak często ukazują się artykuły, „← Strona główna” na każdej podstronie poza główną.
- Prywatność: czcionki i KaTeX (wzory) są hostowane lokalnie, bez połączeń z firmami trzecimi, zgodnie z polityką prywatności.

| Plik | Co zawiera |
| --- | --- |
| `_posts/` | artykuły |
| `assets/img/RRRR/MM/` | ryciny |
| `index.html`, `o-mnie/`, `artykuly/`, `404.html` | strony |
| `_layouts/`, `_includes/` | szablon strony i artykułu, pasek, menu, stopka, polityka prywatności |
| `assets/css/style.css` | wygląd całej strony |
| `assets/katex/`, `assets/js/wzory.js` | wzory, ładowane tylko przy `math: true` (KaTeX 0.15.3, licencja MIT) |
| `sitemap.xml` | mapa strony, uzupełnia się sama; przy zmianie „O mnie” popraw `lastmod` |

`404.html` to zwykła strona błędu bez przekierowania, bo przekierowanie zgłaszało w Search Console „Strona zawiera przekierowanie”.
Poprzednia wersja (przekierowanie całej domeny na modelesieci.pl) jest w historii gita.
