import { project } from "@/lib/project";
import type { Meta, ProcurementQuestion } from "../en/types";
import { legal, legalDisclaimer } from "./legal-facts";
import { buttons, company, links, maintenanceHours, maintenancePlans, prices } from "./shared";

const meta: Meta = {
  title: "Wykonawca stron dla nauki: zamówienia i ochrona danych",
  description: "Dane wykonawcy, ceny, hosting, dane osobowe, umowa powierzenia, dostępność, aktualizacje, prawa i zakończenie współpracy. Do przekazania lub druku.",
  path: "/procurement",
};

/** Section and question ids are permanent: people put them in emails. */
type ProcurementSection = { id: string; title: string; questions: ProcurementQuestion[] };

export const procurementShort = {
  supplier: {
    question: "Z kim zawieramy umowę?",
    answer: `${company.legalName}, ${company.city}, ${company.country}. Nr w rejestrze ${company.registerNumber}.`,
    href: "/procurement#supplier-details",
  },
  prices: {
    question: "Ile to kosztuje?",
    answer: `Strona projektu kosztuje od ${prices.project}, Strona instytutu od ${prices.institute}, Platforma od ${prices.platform}. Wszystkie ceny są cenami netto.`,
    href: "/procurement#prices",
  },
  accessibility: {
    question: "Według jakiego standardu dostępności powstaje strona?",
    answer: legal.wcagReference.text,
    href: "/procurement#accessibility-standard",
  },
};

const [care, carePlus] = maintenancePlans;

const sections: ProcurementSection[] = [
  {
    id: "supplier",
    title: "Wykonawca",
    questions: [
      {
        id: "supplier-details",
        question: procurementShort.supplier.question,
        short: `${company.legalName} (osaühing), estońska spółka z ograniczoną odpowiedzialnością. Interface Lab to jej marka.`,
        facts: [
          { label: "Rejestr", value: `${company.registerName}, nr ${company.registerNumber}` },
          { label: "Data rejestracji", value: company.registeredOn },
          { label: "Adres", value: `${company.street}, ${company.city}, ${company.country}` },
          { label: "Reprezentacja", value: `${company.representative}, ${company.representativeRole.toLowerCase()}` },
          { label: "E-mail", value: company.email },
        ],
      },
      {
        id: "team",
        question: "Kto wykonuje prace?",
        short: "Projektuje, buduje i testuje nasz własny zespół. Gdy potrzebna jest jeszcze jedna specjalizacja, włączamy odpowiednią osobę. Oferta podaje osobę kontaktową, podział odpowiedzialności i ewentualnych podwykonawców.",
        answer: [
          { type: "p", text: `Umowę zawierają Państwo wyłącznie z ${company.legalName}. Sprawdzamy pracę osób z zewnątrz i odpowiadamy za nią jak za własną.` },
          { type: "p", text: "Podział odpowiedzialności w ofercie obejmuje projekt graficzny, programowanie i testy dostępności." },
        ],
      },
      {
        id: "references",
        question: "Jakie referencje ma Interface Lab?",
        short:
          project?.texts.referencesShort ??
          "Nie możemy ujawniać nazw klientów. Dotychczas pracowaliśmy w obszarze badań finansowanych ze środków publicznych: projektowanie i tworzenie strony, system CMS i materiały prezentacyjne.",
        answer: [
          { type: "p", text: project?.texts.referencesDetail ?? "Prace obejmowały:" },
          {
            type: "list",
            items: [
              "Projektowanie i tworzenie strony internetowej",
              "Kod w serwisie GitHub z historią wersji, wdrożenie przez Vercel",
              "Sanity jako system CMS, skonfigurowany dla osób redagujących",
              "Broszura prezentacyjna z szablonem",
            ],
          },
          { type: "p", text: `Spółka jest zarejestrowana od ${company.registeredOn} Nie możemy wykazać obrotów za wcześniejsze lata i nie powołujemy się na żadne certyfikaty. Jeśli Państwa procedura wymaga jednego lub drugiego, nie spełniamy warunków.` },
        ],
      },
      {
        id: "insurance",
        question: "Czy Interface Lab ma ubezpieczenie?",
        short: `Nie. ${company.legalName} nie ma obecnie ubezpieczenia odpowiedzialności cywilnej z tytułu prowadzonej działalności. Jeśli jest wymagane, prosimy o informację przed przygotowaniem oferty.`,
      },
    ],
  },
  {
    id: "prices-and-payment",
    title: "Ceny i płatność",
    questions: [
      {
        id: "prices",
        question: procurementShort.prices.question,
        short: procurementShort.prices.answer,
        answer: [
          {
            type: "table",
            caption: "Inne ceny, netto",
            head: ["Pozycja", "Cena"],
            rows: [
              ["Przegląd techniczny istniejącej strony", prices.review],
              ["Prace poza uzgodnionym zakresem", `${prices.hourly} za godzinę`],
              ["Utrzymanie, Care", `${prices.careMonth} miesięcznie (${prices.careYear} rocznie)`],
              ["Utrzymanie, Care Plus", `od ${prices.carePlusMonth} miesięcznie (od ${prices.carePlusYear} rocznie)`],
            ],
          },
          { type: "p", text: ["Oferta podaje stałą cenę, z projektem graficznym i wykonaniem jako osobnymi pozycjami. Cena obejmuje, w zakresie określonym w ofercie: redakcję i tłumaczenie tekstów, przeniesienie starych treści, dostępne pliki PDF i nasz audyt dostępności. Nie obejmuje: zdjęć, wideo, płatnych obrazów i czcionek, niemieckiego języka migowego i tekstów łatwych do czytania, tekstów prawnych oraz opłat za hosting, domenę i licencje. ", { label: "Porównanie trzech wariantów", href: "/pricing#compare" }] },
        ],
      },
      {
        id: "apps",
        question: "Czy tworzą Państwo także aplikacje mobilne?",
        short: "Tak, na Androida i iOS, jeśli wymaga ich Państwa projekt internetowy. Wyceniamy je osobno.",
        answer: [
          { type: "p", text: "Wielu projektom wystarcza dobra strona. Aplikacja może mieć sens przy pracy offline, korzystaniu z czujników lub regularnych zadaniach dla uczestników." },
          { type: "p", text: "Konta w Apple i Google powinny należeć do Państwa organizacji, a nie do nas. Apple pobiera 99 dolarów rocznie, a Google 25 dolarów jednorazowo. Apple może zwolnić z opłaty niektóre instytucje publiczne i edukacyjne oraz organizacje non-profit. Każdy sklep sam decyduje, czy przyjmie aplikację." },
          { type: "p", text: "Podmioty publiczne muszą z reguły zapewnić dostępność także swoich aplikacji i opublikować osobną deklarację dostępności. Nasza oferta na aplikację określa, jak ją testujemy." },
          { type: "p", text: "Aplikacja może zbierać dane osobowe, a powiadomienia push przechodzą zwykle przez Apple lub Google. Dlatego warto wcześnie zaangażować inspektora ochrony danych." },
          { type: "p", text: "Oba sklepy regularnie podnoszą wymagania techniczne. Warto zaplanować aktualizacje po uruchomieniu i ustalić, co stanie się z aplikacją po zakończeniu projektu. Nasze plany utrzymania dotyczą stron internetowych. Opiekę nad aplikacją uzgadniamy osobno." },
        ],
      },
      {
        id: "vat",
        question: "Czy cena zawiera VAT?",
        short: `Nie. Wszystkie ceny są cenami netto. ${company.legalName} nie ma obecnie numeru VAT.`,
        answer: [
          { type: "p", text: "Oferta pokazuje, jak rozlicza się VAT w przypadku Państwa organizacji i kraju." },
        ],
      },
      {
        id: "payment",
        question: "Kiedy płacimy?",
        short: "Podmioty publiczne i projekty finansowane z dotacji płacą po odbiorze każdego etapu. Organizacje prywatne płacą 70% przed uruchomieniem, w tym zaliczkę.",
        answer: [
          { type: "p", text: "Podmioty publiczne i projekty finansowane z dotacji: 40% za projekt graficzny, 40% za wykonanie i 20% po uruchomieniu." },
          { type: "p", text: "Organizacje prywatne: 30% przy zamówieniu, 40% po akceptacji projektu graficznego i 30% przy uruchomieniu." },
          { type: "p", text: legal.advancePayment.text },
        ],
      },
      {
        id: "timeline",
        question: "Ile to trwa?",
        short: "Pisemna oferta zawiera harmonogram dopasowany do Państwa terminu uruchomienia.",
        answer: [
          { type: "p", text: "Najbardziej wpływają na niego dwie rzeczy: kiedy otrzymamy teksty i zdjęcia oraz jak szybko Państwa partnerzy udzielają akceptacji." },
        ],
      },
      {
        id: "scope-changes",
        question: "Co, jeśli zmieni się zakres?",
        short: `Zmiany najpierw wyceniamy na piśmie, po ${prices.hourly} netto za godzinę. Bez Państwa pisemnej zgody zakres i cena pozostają bez zmian.`,
      },
      {
        id: "defects",
        question: "Co, jeśli wynik nie jest zgodny z ofertą?",
        short: "Interface Lab bezpłatnie usuwa wady swojej pracy przez co najmniej 30 dni po uruchomieniu.",
        answer: [
          { type: "p", text: "Dokładny okres podaje oferta. Zawiera ona także kryteria odbioru, według których sprawdzają obie strony. Państwa uprawnienia ustawowe pozostają nienaruszone." },
        ],
      },
      {
        id: "cancellation",
        question: "Czy można zrezygnować w trakcie projektu?",
        short: "Tak. Koszt zależy od etapu i od Państwa planu płatności.",
        answer: [
          { type: "p", text: `Podmioty publiczne i projekty finansowane z dotacji płacą za odebrane etapy oraz za godziny już przepracowane przy kolejnym, po ${prices.hourly} za godzinę.` },
          { type: "p", text: `Jeśli inna organizacja prywatna zrezygnuje przed akceptacją projektu graficznego, zatrzymujemy 30% wpłacone przy zamówieniu. Niczego więcej nie fakturujemy. Po akceptacji fakturujemy wszystkie godziny przepracowane od zamówienia, po ${prices.hourly} za godzinę, i odliczamy wszystko, co Państwo zapłacili, łącznie z zaliczką. Łącznie nigdy nie płacą Państwo więcej niż uzgodniona cena.` },
          { type: "p", text: `Przykład: Strona projektu kosztuje ${prices.project} netto, a Państwo wpłacili 1350 € zaliczki. Rezygnują Państwo po akceptacji projektu graficznego, przed drugą płatnością. Przepracowaliśmy 40 godzin, czyli 3400 €. Odliczamy 1350 €, a Państwo płacą 2050 €.` },
        ],
      },
    ],
  },
  {
    id: "data-protection",
    title: "Hosting i dane osobowe",
    questions: [
      {
        id: "hosting",
        question: "Gdzie znajduje się hosting strony?",
        short: "Na serwerach dostawcy, którego wybieramy wspólnie z Państwem. Jeśli strona musi pozostać w UE, korzystamy z dostawcy europejskiego.",
        answer: [
          { type: "p", text: "Jeśli hosting w UE nie jest wymagany, dobrym wyborem jest Cloudflare. Chroni przed atakami przeciążeniowymi i szyfruje każde połączenie. Dostarcza podstrony z centrów danych w ponad 300 miastach, dlatego ładują się szybko także u partnerów w innych krajach. Ma certyfikat ISO 27001. Cloudflare jest firmą amerykańską, a dane mogą być przetwarzane poza UE." },
          { type: "p", text: "Jeśli obowiązujące Państwa zasady wymagają hostingu w UE, korzystamy z europejskiego dostawcy z centrum danych w UE albo z Państwa własnych serwerów. Oferta podaje dostawcę i lokalizację, więc znają Państwo jedno i drugie przed podpisaniem umowy." },
          { type: "p", text: "Dotyczy to hostingu. System CMS, kopia zapasowa kodu i narzędzie AI mogą przetwarzać dane poza UE. Jeśli obowiązujące Państwa zasady to wykluczają, prosimy o informację przed przygotowaniem oferty, abyśmy mogli sprawdzić inne możliwości." },
          { type: "p", text: "Konto hostingowe i domena są zarejestrowane na Państwa: my je zakładamy, a Państwo akceptują umowę. Tam działa strona. GitHub przechowuje tylko kopię zapasową kodu." },
        ],
      },
      {
        id: "subprocessors",
        question: "Kto jeszcze przetwarza dane?",
        short: "Dostawcy hostingu i systemu CMS, których wybieramy wspólnie z Państwem, GitHub jako kopia zapasowa kodu oraz Anthropic, którego narzędzie AI pomaga przy tekstach. Oferta wymienia wszystkie te firmy.",
        answer: [
          { type: "p", text: "Tak wygląda to zwykle w wariantach Strona projektu i Strona instytutu. Oferta wymienia dostawców dla Państwa strony." },
          {
            type: "table",
            caption: "Typowi dostawcy",
            head: ["Usługa", "Firma", "Miejsce przetwarzania danych"],
            rows: [
              ["Strona i dzienniki serwera", "Wybrana wspólnie z Państwem", "Podane w ofercie, w UE, jeśli Państwo tego wymagają"],
              ["System zarządzania treścią (CMS)", "Wybrana wspólnie z Państwem, na przykład Sanity US Inc., USA", "W przypadku Sanity: Belgia (główne) i USA, z kopiami w pamięci podręcznej w innych krajach"],
              ["Kopia zapasowa i historia wersji kodu", "GitHub, Inc., USA", "USA i inne kraje"],
              ["Pomoc AI przy wyszukiwaniu informacji i tekstach (Claude)", "Anthropic, USA lub Irlandia, zależnie od umowy", "Podane w ofercie"],
              ["Comiesięczny eksport treści, z planem utrzymania", "Podana w ofercie", "UE"],
            ],
          },
          { type: "p", text: "GitHub przechowuje kopię zapasową kodu ze wszystkimi wcześniejszymi wersjami, a nasz zespół tam nad nim pracuje. GitHub nie otrzymuje danych o osobach odwiedzających stronę. Zapisuje imiona, nazwiska i adresy e-mail osób pracujących nad kodem oraz teksty, które są jego częścią. Oferta określa, czyje konto GitHub jest używane i jaka umowa obowiązuje." },
          { type: "p", text: "Sanity jest jedną z możliwości wyboru systemu CMS. Możemy też użyć innego lub zbudować własny dla Państwa projektu. Wybór może zmienić cenę, a oferta go wskazuje." },
          { type: "p", text: "Jeśli wybiorą Państwo Sanity, stroną umowy według standardowych warunków jest Sanity US Inc., San Francisco. Sanity podaje, że jego baza treści działa obecnie w Belgii, w Google Cloud. Jako miejsce przetwarzania wymienia też Stany Zjednoczone, a niektórzy jego dostawcy mają siedzibę w USA. Jego umowa powierzenia zawiera standardowe klauzule umowne UE." },
          { type: "p", text: "Sanity przechowuje treści strony, w tym publikowane przez Państwa imiona, nazwiska lub zdjęcia, oraz konta osób redagujących. Na standardowej stronie odwiedzający nie łączą się z Sanity: treści, obrazy i pliki są kopiowane na Państwa hosting podczas budowania strony. Jeśli strona potrzebuje bezpośredniego połączenia, oferta to wskazuje." },
          { type: "p", text: ["Konto Sanity należy do Państwa i to Państwo akceptują jego umowę. ", { label: "Lista dalszych podmiotów przetwarzających, z których korzysta Sanity (po angielsku)", href: "https://www.sanity.io/legal/third-party-sub-processors" }] },
          { type: "p", text: "Na standardowej stronie występują te dane osobowe:" },
          {
            type: "table",
            caption: "Dane osobowe w standardowych wariantach Strona projektu i Strona instytutu",
            head: ["Dane", "Cel", "Odbiorca"],
            rows: [
              ["Adres IP i czas dostępu", "Dostarczenie strony i bezpieczeństwo", "Dostawca hostingu"],
              ["Dane z formularza kontaktowego", "Odpowiedź na zapytanie", "Dostawca hostingu, w razie potrzeby usługa pocztowa, a następnie Państwa skrzynka"],
              ["Publikowane przez Państwa imiona, nazwiska, zdjęcia i dane kontaktowe", "Treść Państwa strony", "System CMS, dostawca hostingu oraz Anthropic, jeśli AI jest używana przy tekstach, które je zawierają"],
              ["Imiona, nazwiska, adresy e-mail i adresy IP osób redagujących", "Logowanie do systemu CMS", "System CMS"],
            ],
          },
          { type: "p", text: "Platforma może przetwarzać więcej danych. Ich listę ustalamy z Państwem przed rozpoczęciem projektu graficznego." },
        ],
      },
      {
        id: "ai",
        question: "Czy Interface Lab używa AI?",
        short: "Tak. Używamy Claude, narzędzia amerykańskiej firmy Anthropic, aby szybciej wyszukiwać informacje i pisać szkice. Nasz zespół nadaje kierunek i sprawdza każdy tekst.",
        answer: [
          { type: "p", text: "Wyznaczamy kierunek, sprawdzamy fakty w źródłach i redagujemy teksty. Nic nie trafia do internetu bez Państwa zgody." },
          { type: "p", text: "Oferta określa, jaka umowa obowiązuje i gdzie są przetwarzane dane. Jeśli nie chcą Państwo, aby AI była używana przy Państwa tekstach, prosimy o informację przed przygotowaniem oferty. Może to zmienić cenę." },
        ],
      },
      {
        id: "processor-contract",
        question: "Czy jest umowa powierzenia danych (AV-Vertrag)?",
        short: "Tak. Interface Lab podpisuje ją, zanim uzyska dostęp do danych osobowych, które przetwarza w Państwa imieniu. Mogą Państwo przysłać własny wzór.",
        answer: [
          { type: "p", text: legal.processorContract.text },
          { type: "p", text: "Konta u zewnętrznych dostawców, na przykład konto hostingowe, są zarejestrowane na Państwa. Ich standardowe umowy powierzenia akceptują Państwo sami, przez internet." },
        ],
      },
      {
        id: "cookies",
        question: "Czy strona wymaga banera cookie?",
        short: "Nie w wersji, którą dostarczamy domyślnie: bez analityki, bez osadzonych filmów i map, bez czcionek z innych adresów.",
        answer: [
          { type: "p", text: legal.cookieConsent.text },
          { type: "p", text: "Jeśli chcą Państwo usługi, która wymaga zgody, informujemy o tym przed jej wbudowaniem, aby decyzję mógł podjąć Państwa inspektor ochrony danych." },
        ],
      },
    ],
  },
  {
    id: "accessibility",
    title: "Dostępność",
    questions: [
      {
        id: "accessibility-standard",
        question: procurementShort.accessibility.question,
        short: procurementShort.accessibility.answer,
        answer: [
          { type: "p", text: "Poziom jest taki sam w każdym wariancie." },
          { type: "p", text: legal.enMoreThanWcag.text },
        ],
      },
      {
        id: "accessibility-testing",
        question: "Jak przebiegają testy i co otrzymujemy?",
        short: "Testujemy ręcznie i za pomocą narzędzia, a Państwo otrzymują pisemny raport. Jest to nasz własny audyt, a nie audyt niezależny.",
        answer: [
          { type: "p", text: "Każdy typ podstrony testujemy za pomocą klawiatury, czytnika ekranu i narzędzia automatycznego, przy powiększeniu 400% i pod kątem kontrastu." },
          { type: "p", text: "Raport podaje datę, podstrony, metodę i otwarte kwestie. Mogą go Państwo wykorzystać w swojej deklaracji dostępności." },
          { type: "p", text: "Każdy wariant obejmuje nasz audyt. Jeśli potrzebują Państwo audytu niezależnego podmiotu, jest to osobna pozycja." },
          { type: "p", text: ["Własnej strony nie testowaliśmy jeszcze z prawdziwym czytnikiem ekranu. Wszystkie otwarte kwestie wymienia jej ", { label: "deklaracja dostępności", href: "/accessibility" }, "."] },
        ],
      },
      {
        id: "accessibility-your-part",
        question: "Co pozostaje po naszej stronie?",
        short: "Publikują Państwo deklarację dostępności i odpowiadają za treści dodane później.",
        answer: [
          { type: "p", text: "Nowe obrazy, tabele i pliki PDF mogą tworzyć nowe bariery. Nasze szkolenie obejmuje ten temat." },
          { type: "p", text: legal.signLanguage.text },
          { type: "p", text: ["Nasza cena nie obejmuje tych objaśnień. ", { label: "Jakie przepisy o dostępności obowiązują", href: "/guides/website-accessibility-rules" }] },
        ],
      },
    ],
  },
  {
    id: "security",
    title: "Bezpieczeństwo i utrzymanie",
    questions: [
      {
        id: "updates",
        question: "Kto instaluje aktualizacje?",
        short: "Interface Lab, do 30. dnia po uruchomieniu. Potem wybierają Państwo: plan utrzymania, własny dział IT lub pojedyncze zlecenia.",
        answer: [
          { type: "p", text: `Państwa dział IT pracowałby według naszej pisemnej instrukcji. Pojedyncze zlecenia kosztują ${prices.hourly} za godzinę, a między nimi nikt nie monitoruje strony.` },
          { type: "p", text: "Prosimy wskazać osobę odpowiedzialną przed uruchomieniem. Strona bez aktualizacji staje się zagrożeniem dla bezpieczeństwa." },
          {
            type: "table",
            caption: "Plany utrzymania, netto",
            head: ["Pozycja", care.name, carePlus.name],
            rows: [
              ["Cena", `${care.price} ${care.unit}. ${care.perYear}.`, `${carePlus.prefix} ${carePlus.price} ${carePlus.unit}. ${carePlus.perYear}.`],
              ["Aktualizacje", "Cztery rundy w roku oraz krytyczne poprawki bezpieczeństwa", "Co miesiąc oraz krytyczne poprawki bezpieczeństwa"],
              ...care.terms.map((term, i) => [term.label, term.value, carePlus.terms[i].value]),
              ["Prace dodatkowe", `${prices.hourly} za godzinę, najpierw uzgodnione na piśmie`, `${prices.hourly} za godzinę, najpierw uzgodnione na piśmie`],
            ],
          },
          { type: "p", text: maintenanceHours },
          { type: "p", text: [{ label: "Co obejmuje każdy plan", href: "/pricing#maintenance" }] },
        ],
      },
      {
        id: "backups",
        question: "Kto przechowuje kopie zapasowe?",
        short: "Kopie strony wykonuje dostawca hostingu, zgodnie z ofertą. GitHub przechowuje kod. Treści w systemie CMS wymagają osobnego eksportu.",
        answer: [
          { type: "p", text: "Oferta określa, jak często dostawca hostingu wykonuje kopie i jak długo je przechowuje. GitHub przechowuje każdą wcześniejszą wersję kodu, ale nie treści z systemu CMS." },
          { type: "p", text: "Nasze plany utrzymania obejmują comiesięczny eksport treści, a ostatnie dwanaście eksportów przechowujemy w UE. Bez planu treści musi eksportować Państwa zespół, chyba że oferta przewiduje inną kopię zapasową." },
        ],
      },
      {
        id: "incidents",
        question: "Co dzieje się w razie incydentu bezpieczeństwa?",
        short: "Gdy dowiemy się o incydencie, który dotyczy Państwa strony lub jej danych, bez zbędnej zwłoki wysyłamy Państwu e-mail.",
        answer: [
          { type: "p", text: "Informujemy, co wiemy, co robimy i o czym muszą Państwo zdecydować. Szczegóły zawiera umowa powierzenia." },
        ],
      },
    ],
  },
  {
    id: "ownership",
    title: "Prawa i przekazanie",
    questions: [
      {
        id: "rights",
        question: "Do kogo należą kod i projekt graficzny?",
        short: "Do Państwa: z ostatnią płatnością przenosimy autorskie prawa majątkowe do tego, co dla Państwa tworzymy. Niektóre części, takie jak oprogramowanie open source, zachowują własne warunki.",
        answer: [
          { type: "p", text: `Do ostatniej płatności wyniki prac należą do ${company.legalName}. Mogą Państwo korzystać ze strony od jej uruchomienia.` },
          { type: "p", text: "Własne warunki zachowują też zakupione czcionki i obrazy, a także system CMS, jeśli jest usługą w abonamencie. Oferta wymienia te części." },
        ],
      },
      {
        id: "handover",
        question: "Co otrzymujemy?",
        short: "Kod, pliki projektu graficznego, konta, instrukcję, raport dostępności i szkolenie. Na tej podstawie prace może kontynuować inny wykonawca.",
        answer: [
          { type: "p", text: "Kod źródłowy przekazujemy z historią zmian. Konta hostingu, domeny i ewentualnego systemu CMS w abonamencie są zarejestrowane na Państwa. Jeśli system CMS budujemy my, otrzymują Państwo jego kod. Instrukcja jest pisemna i obejmuje redagowanie oraz aktualizowanie strony. Szkolenie jest przeznaczone dla osób redagujących." },
        ],
      },
      {
        id: "continuity",
        question: "Co, jeśli Interface Lab zakończy działalność?",
        short: "Państwa strona nie działa na naszych serwerach. Hosting i domena są zarejestrowane na Państwa, a prace może przejąć inny wykonawca.",
        answer: [
          { type: "p", text: "Kod i instrukcję otrzymują Państwo przy przekazaniu, a treści można wyeksportować z systemu CMS. Technologię dobieramy do każdego projektu, na przykład Next.js lub Astro. Oferta ją wskazuje, więc inny wykonawca wie, z czym będzie pracować." },
          { type: "p", text: "To samo dotyczy sytuacji, gdy chcą Państwo zakończyć współpracę z nami. Usuwają Państwo nasze dostępy i nie potrzebują naszej zgody." },
          { type: "p", text: "Jesteśmy młodą spółką, więc to pytanie jest zasadne. Przekazanie warto przeprowadzić w całości przy uruchomieniu, nawet jeśli zamawiają Państwo u nas utrzymanie." },
        ],
      },
    ],
  },
  {
    id: "documents",
    title: "Dokumenty",
    questions: [
      {
        id: "available-documents",
        question: "Jakie dokumenty możemy otrzymać?",
        short: "Pisemną ofertę po pierwszej rozmowie. Dane naszej spółki są jawne w estońskim rejestrze handlowym.",
        answer: [
          { type: "p", text: [`W rejestrze należy szukać numeru ${company.registerNumber}. Publicznie dostępne są także: `, links.legalNotice, ", ", links.privacy, " i ", { label: "deklaracja dostępności", href: "/accessibility" }, " tej strony."] },
        ],
      },
      {
        id: "missing-question",
        question: "Brakuje Państwa pytania?",
        short: ["Prosimy napisać na adres ", links.email, " lub przysłać własną listę kontrolną. Wypełnimy ją, także przy wymaganiach, których nie spełniamy."],
      },
    ],
  },
];

export const procurement = {
  meta,
  title: "Zamówienia i ochrona danych",
  lead: "Ktoś w Państwa organizacji chce zamówić u nas stronę? Tu są odpowiedzi dla działu zamówień, ochrony danych, IT i dostępności.",
  companyLine: `${company.legalName}, nr w rejestrze ${company.registerNumber}`,
  updated: "2026-12-28",
  actions: {
    email: {
      label: buttons.emailPage,
      subject: "Interface Lab: informacje dla działu zamówień i ochrony danych",
      /** Add the canonical address after this sentence. */
      body: "Ta strona odpowiada na pytania o cenę, hosting, dane osobowe, dostępność i przekazanie strony internetowej tworzonej przez Interface Lab:",
    },
    copyLink: buttons.copyLink,
    print: buttons.print,
  },
  sections,
  disclaimer: legalDisclaimer,
  printFooter: `Pytania: ${company.email}`,
};
