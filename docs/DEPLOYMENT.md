# Hostinger • publikacja i powrót do poprzedniej wersji

1. Zweryfikuj gałąź i commit wydania. Zachowaj lokalny plik .env z VITE_WEB3FORMS_KEY. Brak wartości przełącza formularz na program pocztowy. Po zmianie wartości powtórz build.
2. Wykonaj [kontrolę wydania](TESTING.md). W PowerShellu w katalogu projektu utwórz archiwum poleceniem `tar.exe -a -c -f portfolio.zip -C dist .`. Poleceniem `tar.exe -tf portfolio.zip` sprawdź obecność index.html i .htaccess w katalogu głównym. Wyklucz .env, źródła i node_modules.
3. Przed zmianami pobierz kopię dotychczasowego public_html dla tomaszrymarczyk.pl wraz z plikami ukrytymi. Sprawdź archiwum i przechowuj je poza katalogiem publicznym. Porównaj lokalne reguły serwera z public/.htaccess.
4. Po zgodzie na publikację rozpakuj zawartość ZIP w public_html. Zachowaj niezwiązane pliki hostingu. Usuń przesłane archiwum i odśwież cache.
5. Zweryfikuj HTTPS, przekierowanie www, stronę 404, obie wersje językowe, formularz, poradnik i mapę. Zapisz wynik w [statusie](STATUS.md).
6. Przy awarii odtwórz poprzednie pliki i .htaccess z kopii. Porównaj listy plików obu wydań, aby zidentyfikować pozostałości. Wyczyść cache i powtórz kontrolę.
