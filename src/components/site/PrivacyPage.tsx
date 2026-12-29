"use client";

import Link from "next/link";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export function PrivacyPage() {
  const { lang, t } = useLanguage();

  const pl = (
    <>
      <p>
        Niniejsza polityka opisuje przetwarzanie danych na oficjalnej stronie kisieldominik.pl
        (formularz kontaktowy, zapis do powiadomień o koncertach, pliki techniczne).
      </p>
      <h2 className="mt-8 font-serif text-xl">Administrator</h2>
      <p className="mt-2">Dominik Kisiel, Gdańsk, Polska — kontakt: booking@kisieldominik.pl</p>
      <h2 className="mt-8 font-serif text-xl">Zakres danych</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        <li>Formularz bookingowy: imię, e-mail, treść wiadomości, opcjonalnie projekt i termin.</li>
        <li>Newsletter: adres e-mail i preferowany język (PL/EN).</li>
        <li>Logi serwera hostingowego (adres IP, znacznik czasu) — standardowo u dostawcy hostingu.</li>
      </ul>
      <h2 className="mt-8 font-serif text-xl">Cel i podstawa</h2>
      <p className="mt-2">
        Obsługa zapytań koncertowych i medialnych oraz wysyłka informacji o koncertach za zgodą
        (art. 6 ust. 1 lit. b i a RODO).
      </p>
      <h2 className="mt-8 font-serif text-xl">Okres przechowywania</h2>
      <p className="mt-2">
        Zapytania — do czasu zakończenia korespondencji lub żądania usunięcia; newsletter — do
        wypisania się z listy.
      </p>
      <h2 className="mt-8 font-serif text-xl">Odbiorcy danych</h2>
      <p className="mt-2">
        Stronę obsługują Vercel (hosting), Supabase (baza) i Resend (e-maile). Część tych dostawców działa także poza Europejskim Obszarem Gospodarczym (np. w USA). Przekazanie odbywa się wtedy na zasadach z RODO, np. na podstawie standardowych klauzul umownych. Nie sprzedajemy danych.
      </p>
      <h2 className="mt-8 font-serif text-xl">Spotify, YouTube i Bandcamp</h2>
      <p className="mt-2">
        Odtwarzacz Spotify ładuje się dopiero po Twoim kliknięciu, bo ta usługa zapisuje pliki cookies. Osadzone odtwarzacze YouTube i Bandcamp łączą się z ich serwerami, które widzą wtedy Twój adres IP i mogą zapisywać dane w przeglądarce po uruchomieniu nagrania. Te firmy są osobnymi administratorami.
      </p>
      <h2 className="mt-8 font-serif text-xl">Prawa</h2>
      <p className="mt-2">
        Przysługuje dostęp, sprostowanie, usunięcie, ograniczenie, przenoszenie danych, sprzeciw
        oraz skarga do PUODO.
      </p>
    </>
  );

  const en = (
    <>
      <p>
        This policy describes data processing on the official kisieldominik.pl website (contact
        form, concert notifications signup, technical logs).
      </p>
      <h2 className="mt-8 font-serif text-xl">Controller</h2>
      <p className="mt-2">Dominik Kisiel, Gdańsk, Poland — booking@kisieldominik.pl</p>
      <h2 className="mt-8 font-serif text-xl">Data we collect</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        <li>Booking form: name, email, message, optional project and date.</li>
        <li>Newsletter: email address and language preference (PL/EN).</li>
        <li>Hosting logs (IP, timestamp) as provided by the host.</li>
      </ul>
      <h2 className="mt-8 font-serif text-xl">Purpose and legal basis</h2>
      <p className="mt-2">
        Handling concert and media enquiries and sending concert updates with consent (GDPR Art. 6(1)
        (b) and (a)).
      </p>
      <h2 className="mt-8 font-serif text-xl">Retention</h2>
      <p className="mt-2">
        Enquiries — until the thread is closed or you request deletion; newsletter — until you
        unsubscribe.
      </p>
      <h2 className="mt-8 font-serif text-xl">Recipients</h2>
      <p className="mt-2">
        The site is run with Vercel (hosting), Supabase (database) and Resend (email). Some of them process data outside the EEA under GDPR safeguards. We do not sell data.
      </p>
      <h2 className="mt-8 font-serif text-xl">Spotify, YouTube and Bandcamp</h2>
      <p className="mt-2">
        The Spotify player loads only after you click it, because it stores cookies. Embedded YouTube and Bandcamp players connect to their servers, which then see your IP address and may store data when you play a recording. These companies are separate controllers.
      </p>
      <h2 className="mt-8 font-serif text-xl">Your rights</h2>
      <p className="mt-2">
        Access, rectification, erasure, restriction, portability, objection, and complaint to your
        supervisory authority.
      </p>
    </>
  );

  return (
    <div className="min-h-full bg-[var(--papier)]">
      <header className="border-b border-[var(--obramowanie)] bg-[var(--bialy)]">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4 sm:px-6">
          <Link
            href="/"
            className="focus-ring font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--tekst-pomocniczy)]"
          >
            ← Dominik Kisiel
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <h1 className="font-serif text-3xl font-medium">{t.privacy.title}</h1>
        <div className="mt-8 space-y-4 text-sm leading-relaxed text-[var(--tekst-pomocniczy)]">
          {lang === "pl" ? pl : en}
        </div>
      </main>
    </div>
  );
}