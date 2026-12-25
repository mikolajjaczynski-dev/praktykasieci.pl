# Jak opublikować artykuł na praktykasieci.pl

Dodajesz dwa pliki (tekst i rycinę) i wysyłasz je na GitHub. Resztę strona robi sama:
adres artykułu, stronę główną, listę „Artykuły”, link w menu, czas czytania, `sitemap.xml` i podgląd linku.

Teksty i ryciny leżą na Dysku: `Mój dysk\Claude\blog\`. Repozytorium jest publiczne,
więc **artykuł kopiuj do niego dopiero w dniu publikacji**.

## Krok po kroku

1. **Pobierz aktualną wersję:** GitHub Desktop → repozytorium `praktykasieci.pl` → gałąź `main` → *Fetch / Pull origin*.
2. **Skopiuj tekst** z `blog\artykuly\` do `D:\repos\praktykasieci.pl\_posts\`.
   Nazwa pliku: `RRRR-MM-DD-krotki-tytul.md`, bez polskich znaków i spacji.
3. **Skopiuj rycinę** z `blog\assets\img\RRRR\MM\` do tego samego miejsca w repozytorium: `assets\img\RRRR\MM\`.
   Tylko tę, do której odwołuje się artykuł (`![…](/assets/img/…)`).
4. **W skopiowanym pliku** zmień `published: false` na `published: true`.
5. **Sprawdź listę poniżej.**
6. **Wyślij:** GitHub Desktop → wpisz opis, np. „Artykuł: strefy DMA” → *Commit to main* → *Push origin*.
7. **Po 1–3 minutach** otwórz https://praktykasieci.pl/ i kliknij artykuł. Obejrzyj go też na telefonie.
   Jeśli widzisz starą wersję, odśwież przez Ctrl+F5.

Bez GitHub Desktop: na github.com otwórz repozytorium → *Add file → Upload files*, przeciągnij foldery
`_posts` i `assets` z plikami w środku i kliknij *Commit changes*.

## Lista przed wysłaniem

- [ ] `published: true`
- [ ] Data w nazwie pliku i w polu `date` jest taka sama. Od niej zależy adres i kolejność na liście.
- [ ] Nie ma ramki **[Twój przykład – do uzupełnienia]** ani danych klienta.
- [ ] `math: true`, jeśli są wzory.
- [ ] We wzorach i w tekście nie ma `{{` ani `{%` obok siebie. Zamiast `{{v}^{2}}` pisz `{v^{2}}`.
      Jekyll czyta te znaki jako swoje polecenia i nie zbuduje strony.
- [ ] Ścieżka ryciny w tekście zgadza się z plikiem, także wielkością liter.
- [ ] Tytuł i `summary` są w porządku. Pierwsze ok. 200 znaków `summary` widać w Google i na LinkedIn.

## Nagłówek artykułu

Gotowy wzór: `_szablony/artykul.md`.

| Pole | Do czego służy |
| --- | --- |
| `title` | Tytuł, w cudzysłowie `"…"`. Wewnątrz używaj polskich „…”, nie `"`. |
| `date` | Data na stronie, np. `2027-02-02 07:00:00 +0100` (latem `+0200`). |
| `summary` | Ramka „W skrócie” oraz opis na liście i na stronie głównej. |
| `tags` | Etykiety pod artykułem. |
| `math` | `true` włącza wzory. |
| `published` | `false` = artykułu nie ma na stronie (ale plik w repozytorium każdy może przeczytać). |
| `aktualizacja` | Opcjonalnie: data ważnej poprawki dla Google, np. `2027-03-10`. |

`category` może zostać w pliku. Strona go nie pokazuje.

## Elementy tekstu

| Element | Zapis |
| --- | --- |
| Sekcja (numer 01, 02… dodaje się sam) | `## Tytuł` |
| Podtytuł | `### Tytuł` |
| Ramka niebieska (informacja) | akapit, a w wierszu tuż pod nim `{: .ramka-info}` |
| Ramka piaskowa (uwagi, typowe błędy) | akapit lub lista, a tuż pod nią `{: .uwaga}` |
| Rycina z podpisem | `![Opis dla niewidomych](/assets/img/2027/02/plik.png)` i w następnym wierszu `*Ryc. 1. Podpis.*` |
| Wzór w zdaniu | `$$Q$$` |
| Wzór w osobnym wierszu | `$$`, wzór, `$$` w trzech wierszach, z pustą linią przed i po |
| Kod | ```` ```python ````, ```` ```sql ````, ```` ```ini ```` |
| Kolumna liczb w tabeli | `---:` w wierszu pod nagłówkiem |

## Poprawka i wycofanie

- **Poprawka:** zmień plik w `_posts\` i wyślij jak wyżej. Nie zmieniaj nazwy ani daty, bo zmieni się adres i stare linki przestaną działać.
- **Ukrycie:** ustaw `published: false` i wyślij. Gdy nie ma żadnego artykułu, strona główna wraca do wersji „Już wkrótce”.

## Gdy artykuł się nie pojawia

1. Sprawdź `published: true` i nazwę pliku (`RRRR-MM-DD-….md` w folderze `_posts`).
2. Zajrzyj na https://github.com/mikolajjaczynski-dev/praktykasieci.pl/actions. Czerwony krzyżyk oznacza, że strona
   się nie zbudowała. Kliknij go: komunikat podaje plik i wiersz. Do czasu poprawki działa poprzednia wersja strony.
3. Najczęstsze przyczyny: `{{` we wzorze, cudzysłów `"` w tytule, brak wcięcia (dwie spacje) w `summary`.

## Po publikacji

- LinkedIn: przed wpisem wklej adres w https://www.linkedin.com/post-inspector/, żeby odświeżyć podgląd.
- Google Search Console: „Sprawdzenie adresu URL” → adres artykułu → „Poproś o zindeksowanie” (opcjonalnie).
