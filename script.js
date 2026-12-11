// Visitor counts for the Pulse dashboard (NEW_site-visit). Cookieless and
// stored nowhere in the browser: each page view sends its path and referring
// site, and a click on a store button says which button. Skipped for anyone
// who asks sites not to track them (Global Privacy Control or Do Not Track),
// for automated browsers and off orbichat.io.
(() => {
  try {
    const endpoint =
      "https://kgsysdwkclmquduxxifd.functions.eu-central-1.nhost.run/v1/NEW_site-visit";
    const host = window.location.hostname.replace(/^www\./, "");
    const optedOut =
      navigator.globalPrivacyControl === true ||
      navigator.doNotTrack === "1" ||
      window.doNotTrack === "1";
    if (host !== "orbichat.io" || optedOut || navigator.webdriver) return;

    const send = (body) => {
      fetch(endpoint, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        credentials: "omit",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({ path: window.location.pathname, ...body }),
      }).catch(() => {});
    };

    const params = new URLSearchParams(window.location.search);
    send({
      referrer: document.referrer,
      source: params.get("utm_source") || params.get("ref") || "",
    });

    const buttons = [
      ["apps.apple.com", "app_store"],
      ["play.google.com", "google_play"],
      ["web.orbichat.io", "orbi_web"],
    ];
    document.addEventListener(
      "click",
      (event) => {
        const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
        if (!link) return;
        let linkHost = "";
        try {
          linkHost = new URL(link.href).hostname;
        } catch {
          return;
        }
        const button = buttons.find(([name]) => linkHost === name);
        if (button) send({ click: button[1] });
      },
      { capture: true },
    );
  } catch {
    // Counting must never break the page.
  }
})();

const LANGUAGE_STORAGE_KEY = "orbiPreferredLanguage";
const supportedLanguages = ["en", "da"];

const translations = {
  en: {
    meta: {
      title: "Orbi Chat – Private chat & event app",
      description:
        "Orbi (Orbi Chat) is a free, privacy-first chat and event app from Denmark. Message friends, plan events and remember birthdays, with no ads or feeds.",
      ogDescription:
        "Message friends, organize events, remember birthdays, and stay connected without feeds, ads, or distractions.",
      twitterDescription:
        "A free, privacy-first app for messaging friends, planning events, and staying connected without social media noise.",
    },
    nav: {
      primary: "Primary",
      mobilePrimary: "Mobile Primary",
      why: "Why Orbi?",
      features: "Features",
      roadmap: "Roadmap",
      faq: "FAQ",
      contact: "Contact us",
      join: "Join Orbi",
      web: "Log in",
      webBeta: "Beta",
    },
    language: {
      label: "Language",
    },
    menu: {
      open: "Open menu",
      close: "Close menu",
    },
    hero: {
      title: 'Replace Messenger <span class="hero-gradient">with Orbi</span>',
      text:
        'A calmer, <span class="hero-accent">Danish alternative</span> to Messenger, WhatsApp and similar apps – you get the familiar <span class="hero-accent">chat experience</span>, but also the <span class="hero-accent">practical parts</span> of social media, like <span class="hero-accent">events</span> and <span class="hero-accent">birthdays</span> – with more on the way.',
      pointsLabel: "All the practical stuff",
      pointFeeds: "No feeds",
      pointAds: "No ads",
      pointDistractions: "No distractions",
    },
    store: {
      appStoreAlt: "Download on the App Store",
      googlePlayAlt: "Get it on Google Play",
      betaLabel: "Beta version",
      betaText: "Orbi is still being tested and improved.",
    },
    principles: {
      eyebrow: "Why Orbi?",
      title: "Let's keep communication simple",
      text: "Orbi is built around a few core principles:",
      privateTitle: "Ad-free & private",
      privateText:
        "Orbi uses as little personal data as possible and avoids ad-driven product choices, advertising tracking, and targeting.<br><br>An ad-free experience with end-to-end encrypted messaging.",
      europeTitle: "European tech",
      europeText:
        'Choosing Orbi means supporting a small Danish startup building communication tools rooted in European values and privacy standards.<br><br>Our servers are in Frankfurt with the Swedish company Nhost and run on AWS. We are working on a fully European setup.',
      attentionTitle: "Not another attention platform",
      attentionText:
        "Orbi is not built to maximize screen time. No algorithmic feeds, no endless scrolling, and no design patterns made to compete for your attention.",
    },
    features: {
      eyebrow: "Features",
      title: "Features explained",
      messagingChipTop: "End-to-end encryption",
      messagingChipBottom: "Danish/European alternative",
      messagingTitle: "Chat like you're used to",
      messagingCallout1Title: "Effortless messaging",
      messagingCallout1Text:
        "Send encrypted one-to-one and group messages with reactions, pins, voice messages, photos, files, and more.",
      messagingCallout2Title: "Dedicated event chats",
      messagingCallout2Text:
        "Create group chats for your events to keep conversations, photos, and updates in one place.",
      eventsChipTop: "Everything at a glance",
      eventsChipBottom: "See who's attending",
      eventsTitle: "Your event hub",
      eventsPoint1Title: "Remind guests to respond",
      eventsPoint1Text:
        "Never wonder who's coming. Send gentle reminders to guests who haven't responded yet.",
      eventsPoint2Title: "Invite groups & reuse guest lists",
      eventsPoint2Text:
        "Quickly invite entire chat groups or reuse guest lists from past events to save time.",
      eventsPoint3Title: "Auto-sync with your device calendar",
      eventsPoint3Text:
        "Keep your schedule organized by automatically syncing events to your device's calendar.",
      birthdayChipTop: "🎂 Today's birthdays",
      birthdayChipBottom: "🎉 Friendly reminders",
      birthdayTitle: "Never miss a birthday",
      birthdayText:
        "See who is celebrating right on your profile page and get a gentle reminder when it's time to reach out. Orbi keeps birthdays visible, personal, and easy to act on.",
      tagsChipTop: "Filter chats",
      tagsChipBottom: "Create your own",
      tagsTitle: "Find the right chats faster",
      tagsText:
        "Create tags for work, clubs, teams, friend groups, and everything in between. Filter the chats page by what matters right now, so conversations stay easy to find.",
      backupChipTop: "6-digit PIN",
      backupChipBottom: "Restore safely",
      backupTitle: "Recover encrypted chats",
      backupText:
        "If you lose your phone, log out, or switch to a new device, your backup PIN helps you restore your account and access encrypted chats.",
      friendsChipTop: "Add friends first",
      friendsChipBottom: "No stranger DMs",
      friendsTitle: "Friend-based connections",
      friendsText:
        "People can't contact you directly unless you're friends. Send or accept a request first, then message safely with people you choose to connect with.",
      appearanceChipTop: "Light mode",
      appearanceChipBottom: "Dark mode",
      appearanceTitle: "Light or dark, your choice",
      appearanceText:
        "Switch between light and dark mode whenever you like. Orbi keeps chats, events, and comments readable in whichever look feels best.",
    },
    carousel: {
      prev: "Show previous feature",
      next: "Show next feature",
      navigation: "Feature navigation",
      feature1: "Feature 1",
      feature2: "Feature 2",
      feature3: "Feature 3",
      feature4: "Feature 4",
      feature5: "Feature 5",
      feature6: "Feature 6",
      feature7: "Feature 7",
    },
    roadmap: {
      eyebrow: "Roadmap",
      title: "What we're building next",
      text: "Orbi is growing step by step. These are the features we are working on right now.",
      status: "In development",
      videoTitle: "Video calls",
      videoText:
        "Video calls with friends and groups, built with the same focus on privacy as our audio calls.",
      webStatus: "Beta – try it now",
      webTitle: "Orbi on the web",
      webText:
        "Use Orbi in the browser on your computer, with your chats and events in sync with the app.",
      webLink: "Open Orbi on the web →",
      webPhoneNote:
        "Open web.orbichat.io on your computer, then link it with the Orbi app on your phone.",
      publicTitle: "Public groups and events",
      publicText:
        "Open groups and events that people can discover and join, for clubs, associations, and local communities.",
      note: 'We don\'t have release dates yet. Have an idea for Orbi? <a href="#contact">Get in touch</a>.',
    },
    faq: {
      eyebrow: "FAQ",
      title: "Frequently asked questions",
      whatQuestion: "What is Orbi?",
      whatAnswer:
        "Orbi is a private chat and event app built for staying in touch without the clutter. You can message friends, plan events, share updates, and keep the practical parts of your social life in one place.",
      chatQuestion: "How is Orbi different from other chat apps?",
      chatAnswer:
        "Orbi is not just a chat app. It is a European, Danish-built communication platform with practical tools like events and birthdays already included, and more practical communication tools coming in the future.",
      socialQuestion: "How is Orbi different from social media?",
      socialAnswer:
        "Orbi is not built around feeds, followers, algorithms, or endless scrolling. It is made for direct communication: talking with people you choose, planning things together, and staying connected without distractions.",
      messagesQuestion: "Who can message me on Orbi?",
      messagesAnswer:
        "You decide who can reach you. Friends can message you directly. Anyone else can only send you a message request: one short text message, without photos, files, or calls. You can accept the request to start chatting or delete it, and they cannot write again until you accept. If you are added to a group chat, people in that group can message you there.",
      freeQuestion: "Is Orbi free to use?",
      freeAnswer: "Yes. Orbi is completely free to use.",
      webQuestion: "Can I use Orbi on my computer?",
      webAnswer:
        'Yes, with Orbi Web (beta). Open <a href="https://web.orbichat.io">web.orbichat.io</a> in your browser, then on your phone go to Settings → Orbi on your computer → Scan code, and unlock your chats with your backup PIN. Your phone stays in charge of your account, and you can sign the browser out from it at any time.',
      privateQuestion: "Is Orbi private?",
      privateAnswer:
        "Yes. Orbi does not sell personal data, personally identifiable information, or access to individual profiles. We do not use your personal data for advertising or targeting.",
      encryptionQuestion: "Does Orbi use end-to-end encryption?",
      encryptionAnswer:
        'Yes. Your messages and calls in Orbi are end-to-end encrypted. That includes photos, videos, voice messages and files you share in the chat. <a href="privacy/#service-providers">Read more in our privacy policy</a>.',
      eventsQuestion: "How do events work in Orbi?",
      eventsAnswer:
        "Events give plans their own place outside messy chat threads. You can create an event, invite friends, add details like time and location, track who is going, and keep event updates easy to find.",
      invitesQuestion: "Can I invite people who are not on Orbi yet?",
      invitesAnswer:
        "Yes. You can invite people to events by SMS, or share a QR code for a group or an open event. Without Orbi, the code leads to a page where they can get the app.",
      accessQuestion: "What happens if I lose access to my account?",
      accessAnswer:
        "Orbi uses a 6-digit backup PIN to help you restore access to your account and encrypted chats on a new device.",
      behindQuestion: "Who is behind Orbi?",
      behindAnswer:
        'Orbi is built by a small Danish startup. Our core backend is hosted in Frankfurt, Germany, by Nhost (Sweden) on AWS. <a href="about/">Read more about the founder</a>.',
      usTechQuestion: "Does Orbi use American tech?",
      usTechAnswer:
        'Yes, some. It is hard to build a fully European chat app that can compete with the big players and work just as well without American services. As Orbi grows and has more resources, we will move to European alternatives wherever we can. <a href="privacy/#service-providers">See our providers</a>.',
    },
    footer: {
      terms: "Terms of service",
      privacy: "Privacy policy",
      support: "Get support",
      web: "Orbi Web",
      about: "About the founder",
      contactButton: "Contact us",
      text: "A small startup from Denmark building a calmer way to chat and plan together.",
    },
  },
  da: {
    meta: {
      title: "Orbi Chat – Privat chat- og eventapp",
      description:
        "Orbi (Orbi Chat) er en gratis, privatlivsfokuseret chat- og eventapp fra Danmark. Skriv med venner, planlæg events og husk fødselsdage – uden reklamer og feeds.",
      ogDescription:
        "Skriv med venner, planlæg events, husk fødselsdage og hold kontakten uden feeds, reklamer eller distraktioner.",
      twitterDescription:
        "En gratis, privatlivsfokuseret app til beskeder, events og kontakt uden støjen fra sociale medier.",
    },
    nav: {
      primary: "Primær",
      mobilePrimary: "Mobil primær",
      why: "Hvorfor Orbi?",
      features: "Funktioner",
      roadmap: "Roadmap",
      faq: "FAQ",
      contact: "Kontakt os",
      join: "Kom med i Orbi",
      web: "Log ind",
      webBeta: "Beta",
    },
    language: {
      label: "Sprog",
    },
    menu: {
      open: "Åbn menu",
      close: "Luk menu",
    },
    hero: {
      title: 'Erstat Messenger <span class="hero-gradient">med Orbi</span>',
      text:
        'Et roligere, <span class="hero-accent">dansk alternativ</span> til Messenger, WhatsApp og lignende – du får den velkendte <span class="hero-accent">chatoplevelse</span>, men også de <span class="hero-accent">praktiske dele</span> fra sociale medier, som <span class="hero-accent">events</span> og <span class="hero-accent">fødselsdage</span> – med mere på vej.',
      pointsLabel: "Alt det praktiske",
      pointFeeds: "Uden feeds",
      pointAds: "Uden reklamer",
      pointDistractions: "Uden distraktioner",
    },
    store: {
      appStoreAlt: "Hent i App Store",
      googlePlayAlt: "Hent den på Google Play",
      betaLabel: "Betaversion",
      betaText: "Orbi bliver stadig testet og forbedret.",
    },
    principles: {
      eyebrow: "Hvorfor Orbi?",
      title: "Lad os holde kommunikation enkel",
      text: "Orbi bygger på nogle få kerneprincipper:",
      privateTitle: "Reklamefri og privat",
      privateText:
        "Orbi bruger så få personlige data som muligt og undgår annoncebaserede produktvalg, annonceringssporing og målretning.<br><br>En reklamefri oplevelse med end-to-end-krypterede beskeder.",
      europeTitle: "Europæisk teknologi",
      europeText:
        'Når du vælger Orbi, støtter du en lille dansk startup, der bygger kommunikationsværktøjer med afsæt i europæiske værdier og privatlivsstandarder.<br><br>Vores servere står i Frankfurt hos svenske Nhost og kører på AWS. Vi arbejder på en fuldt europæisk løsning.',
      attentionTitle: "Ikke endnu en opmærksomhedsplatform",
      attentionText:
        "Orbi er ikke bygget til at maksimere skærmtid. Ingen algoritmiske feeds, ingen endeløs scrolling og ingen designgreb, der er skabt til at konkurrere om din opmærksomhed.",
    },
    features: {
      eyebrow: "Funktioner",
      title: "Funktioner forklaret",
      messagingChipTop: "End-to-end-kryptering",
      messagingChipBottom: "Dansk/europæisk alternativ",
      messagingTitle: "Chat som du plejer",
      messagingCallout1Title: "Nem beskedudveksling",
      messagingCallout1Text:
        "Send krypterede beskeder en-til-en og i grupper med reaktioner, pins, talebeskeder, billeder, filer og mere.",
      messagingCallout2Title: "Dedikerede eventchats",
      messagingCallout2Text:
        "Opret gruppechats til dine events, så samtaler, billeder og opdateringer er samlet ét sted.",
      eventsChipTop: "Alt ved hånden",
      eventsChipBottom: "Se hvem der deltager",
      eventsTitle: "Dit eventoverblik",
      eventsPoint1Title: "Mind gæster om at svare",
      eventsPoint1Text:
        "Slip for at gætte på, hvem der kommer. Send venlige påmindelser til gæster, der ikke har svaret endnu.",
      eventsPoint2Title: "Inviter grupper og genbrug gæstelister",
      eventsPoint2Text:
        "Inviter hurtigt hele chatgrupper, eller genbrug gæstelister fra tidligere events for at spare tid.",
      eventsPoint3Title: "Synkroniser automatisk med din kalender",
      eventsPoint3Text:
        "Hold styr på din kalender ved automatisk at synkronisere events med kalenderen på din enhed.",
      birthdayChipTop: "🎂 Dagens fødselsdage",
      birthdayChipBottom: "🎉 Venlige påmindelser",
      birthdayTitle: "Glem aldrig en fødselsdag",
      birthdayText:
        "Se hvem der har fødselsdag direkte på din profilside, og få en venlig påmindelse, når det er tid til at række ud. Orbi gør fødselsdage synlige, personlige og nemme at handle på.",
      tagsChipTop: "Filtrer chats",
      tagsChipBottom: "Lav dine egne",
      tagsTitle: "Find de rigtige chats hurtigere",
      tagsText:
        "Opret tags til arbejde, klubber, hold, vennegrupper og alt derimellem. Filtrer chatsiden efter det, der er vigtigt lige nu, så samtaler er nemme at finde.",
      backupChipTop: "6-cifret PIN",
      backupChipBottom: "Gendan sikkert",
      backupTitle: "Gendan krypterede chats",
      backupText:
        "Hvis du mister din telefon, logger ud eller skifter til en ny enhed, hjælper din backup-PIN dig med at gendanne din konto og få adgang til krypterede chats.",
      friendsChipTop: "Tilføj venner først",
      friendsChipBottom: "Ingen fremmede DM'er",
      friendsTitle: "Forbindelser baseret på venner",
      friendsText:
        "Folk kan ikke kontakte dig direkte, medmindre I er venner. Send eller accepter først en anmodning, og skriv derefter trygt med de personer, du selv vælger at forbinde dig med.",
      appearanceChipTop: "Lyst tema",
      appearanceChipBottom: "Mørkt tema",
      appearanceTitle: "Lyst eller mørkt – du vælger",
      appearanceText:
        "Skift mellem lyst og mørkt tema, når du har lyst. Orbi holder chats, events og kommentarer læsbare i det udtryk, der passer dig bedst.",
    },
    carousel: {
      prev: "Vis forrige funktion",
      next: "Vis næste funktion",
      navigation: "Funktionsnavigation",
      feature1: "Funktion 1",
      feature2: "Funktion 2",
      feature3: "Funktion 3",
      feature4: "Funktion 4",
      feature5: "Funktion 5",
      feature6: "Funktion 6",
      feature7: "Funktion 7",
    },
    roadmap: {
      eyebrow: "Roadmap",
      title: "Det bygger vi på nu",
      text: "Orbi udvikles skridt for skridt. Det er de funktioner, vi arbejder på lige nu.",
      status: "Under udvikling",
      videoTitle: "Videoopkald",
      videoText:
        "Videoopkald med venner og grupper, bygget med samme fokus på privatliv som vores lydopkald.",
      webStatus: "Beta – prøv den nu",
      webTitle: "Orbi på nettet",
      webText:
        "Brug Orbi i browseren på din computer, med dine chats og events synkroniseret med appen.",
      webLink: "Åbn Orbi på nettet →",
      webPhoneNote:
        "Åbn web.orbichat.io på din computer, og forbind den med Orbi-appen på din telefon.",
      publicTitle: "Offentlige grupper og events",
      publicText:
        "Åbne grupper og events, som andre kan finde og deltage i, for eksempel klubber, foreninger og lokale fællesskaber.",
      note: 'Vi har ingen udgivelsesdatoer endnu. Har du en idé til Orbi? <a href="#contact">Skriv til os</a>.',
    },
    faq: {
      eyebrow: "FAQ",
      title: "Ofte stillede spørgsmål",
      whatQuestion: "Hvad er Orbi?",
      whatAnswer:
        "Orbi er en privat chat- og eventapp, der gør det nemt at holde kontakt uden støj. Du kan skrive med venner, planlægge events, dele opdateringer og samle de praktiske dele af dit sociale liv ét sted.",
      chatQuestion: "Hvordan adskiller Orbi sig fra andre chatapps?",
      chatAnswer:
        "Orbi er ikke bare en chatapp. Det er en europæisk, danskbygget kommunikationsplatform med praktiske værktøjer som events og fødselsdage allerede inkluderet, og flere praktiske kommunikationsværktøjer på vej.",
      socialQuestion: "Hvordan adskiller Orbi sig fra sociale medier?",
      socialAnswer:
        "Orbi er ikke bygget omkring feeds, følgere, algoritmer eller endeløs scrolling. Appen er lavet til direkte kommunikation: at tale med de mennesker, du vælger, planlægge ting sammen og holde kontakt uden distraktioner.",
      messagesQuestion: "Hvem kan skrive til mig på Orbi?",
      messagesAnswer:
        "Du bestemmer, hvem der kan få fat i dig. Dine venner kan skrive direkte til dig. Alle andre kan kun sende dig en beskedanmodning: én kort tekstbesked uden billeder, filer eller opkald. Du kan acceptere anmodningen og begynde at chatte eller slette den, og de kan ikke skrive igen, før du accepterer. Hvis du bliver tilføjet til en gruppechat, kan personer i den gruppe skrive til dig der.",
      freeQuestion: "Er Orbi gratis at bruge?",
      freeAnswer: "Ja. Orbi er helt gratis at bruge.",
      webQuestion: "Kan jeg bruge Orbi på computeren?",
      webAnswer:
        'Ja, med Orbi Web (beta). Åbn <a href="https://web.orbichat.io">web.orbichat.io</a> i din browser, og gå på telefonen til Indstillinger → Orbi på computeren → Scan kode. Lås derefter dine chats op med din backup-PIN. Din telefon styrer stadig din konto, og du kan altid logge browseren ud derfra.',
      privateQuestion: "Er Orbi privat?",
      privateAnswer:
        "Ja. Orbi sælger ikke persondata, personhenførbare oplysninger eller adgang til individuelle profiler. Vi bruger ikke dine persondata til annoncering eller målretning.",
      encryptionQuestion: "Bruger Orbi end-to-end-kryptering?",
      encryptionAnswer:
        'Ja. Dine beskeder og opkald i Orbi er end-to-end-krypterede. Det gælder også billeder, videoer, talebeskeder og filer, du deler i chatten. <a href="privacy/#service-providers">Læs mere i vores privatlivspolitik</a>.',
      eventsQuestion: "Hvordan fungerer events i Orbi?",
      eventsAnswer:
        "Events giver planer deres eget sted uden for rodede chattråde. Du kan oprette et event, invitere venner, tilføje detaljer som tid og sted, følge med i hvem der kommer og holde eventopdateringer nemme at finde.",
      invitesQuestion: "Kan jeg invitere personer, der endnu ikke bruger Orbi?",
      invitesAnswer:
        "Ja. Du kan invitere til events via sms eller dele en QR-kode til en gruppe eller et åbent event. Uden Orbi fører koden til en side, hvor man kan hente appen.",
      accessQuestion: "Hvad sker der, hvis jeg mister adgang til min konto?",
      accessAnswer:
        "Orbi bruger en 6-cifret backup-PIN til at hjælpe dig med at gendanne adgang til din konto og dine krypterede chats på en ny enhed.",
      behindQuestion: "Hvem står bag Orbi?",
      behindAnswer:
        'Orbi er bygget af en lille dansk startup. Vores centrale backend er hostet i Frankfurt, Tyskland, hos Nhost (Sverige) på AWS. <a href="about/da/">Læs mere om stifteren</a>.',
      usTechQuestion: "Bruger Orbi amerikansk teknologi?",
      usTechAnswer:
        'Ja, noget. Det er svært at bygge en helt europæisk chatapp, der kan måle sig med de store spillere og fungere lige så godt uden amerikanske tjenester. Efterhånden som Orbi vokser og får flere ressourcer, skifter vi til europæiske alternativer, hvor vi kan. <a href="privacy/#service-providers">Se vores udbydere</a>.',
    },
    footer: {
      terms: "Servicevilkår",
      privacy: "Privatlivspolitik",
      support: "Få support",
      web: "Orbi Web",
      about: "Om stifteren",
      contactButton: "Kontakt os",
      text: "En lille startup fra Danmark, der bygger en roligere måde at chatte og planlægge sammen på.",
    },
  },
};

let currentLanguage = detectInitialLanguage();

function getTranslation(language, key) {
  return key.split(".").reduce((value, part) => {
    if (!value || typeof value !== "object") return undefined;
    return value[part];
  }, translations[language]);
}

function detectInitialLanguage() {
  try {
    const storedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (supportedLanguages.includes(storedLanguage)) {
      return storedLanguage;
    }
  } catch (error) {
    // localStorage may be unavailable in private browsing or strict environments.
  }

  try {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return timeZone === "Europe/Copenhagen" ? "da" : "en";
  } catch (error) {
    return "en";
  }
}

function setMetaContent(selector, content) {
  const element = document.querySelector(selector);
  if (element && content) {
    element.setAttribute("content", content);
  }
}

// The accented words in the hero text share one gradient, in the colours of
// the headline's "med Orbi": each word shows the colours of the place it
// sits, orange on the left, then purple, and blue from three quarters of the
// text's width. Across the full width the words were almost never blue;
// across only the short "med Orbi" line they were mostly blue.
const HERO_GRADIENT_SPAN = 0.75;

function syncHeroGradient() {
  const text = document.querySelector(".hero-copy .hero-text");
  if (!text) return;
  const frame = text.getBoundingClientRect();
  document.querySelectorAll(".hero-copy .hero-accent").forEach((word) => {
    const offset = frame.left - word.getBoundingClientRect().left;
    word.style.backgroundSize = `${frame.width * HERO_GRADIENT_SPAN}px 100%`;
    word.style.backgroundPosition = `${offset}px 0`;
  });
}

function applyLanguage(language, shouldStore = false) {
  const nextLanguage = supportedLanguages.includes(language) ? language : "en";
  currentLanguage = nextLanguage;
  // Only a page whose text is translated here takes its language, title and
  // description from these tables. A page written in one language, such as
  // the privacy policy or either founder page, keeps its own.
  const translatesInPlace = document.querySelector("[data-i18n], [data-i18n-html]") !== null;
  if (translatesInPlace) {
    document.documentElement.lang = nextLanguage;
  }

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = getTranslation(nextLanguage, element.dataset.i18n);
    if (typeof value === "string") {
      element.textContent = value;
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const value = getTranslation(nextLanguage, element.dataset.i18nHtml);
    if (typeof value === "string") {
      element.innerHTML = value;
    }
  });

  document.querySelectorAll("[data-i18n-attr]").forEach((element) => {
    element.dataset.i18nAttr.split(",").forEach((pair) => {
      const [attribute, key] = pair.split(":").map((part) => part && part.trim());
      const value = getTranslation(nextLanguage, key);
      if (attribute && typeof value === "string") {
        element.setAttribute(attribute, value);
      }
    });
  });

  document.querySelectorAll(".menu-toggle").forEach((toggle) => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    const label = getTranslation(nextLanguage, isOpen ? "menu.close" : "menu.open");
    if (label) {
      toggle.setAttribute("aria-label", label);
    }
  });

  document.querySelectorAll("[data-language-option]").forEach((button) => {
    const isActive = button.dataset.languageOption === nextLanguage;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  if (translatesInPlace) {
    const meta = translations[nextLanguage].meta;
    document.title = meta.title;
    setMetaContent('meta[name="description"]', meta.description);
    setMetaContent('meta[property="og:title"]', meta.title);
    setMetaContent('meta[property="og:description"]', meta.ogDescription);
    setMetaContent('meta[name="twitter:title"]', meta.title);
    setMetaContent('meta[name="twitter:description"]', meta.twitterDescription);
  }

  syncHeroGradient();

  if (shouldStore) {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
    } catch (error) {
      // Ignore storage failures; the selector still works for this session.
    }
  }
}

// A page that exists as its own document per language, like the founder page,
// gives each switch button the path to that language's document. Switching
// then moves between the two documents instead of swapping text in place.
function languageDocument(language) {
  const button = document.querySelector(
    `[data-language-option="${language}"][data-language-href]`,
  );
  if (!button) return null;
  const target = new URL(button.dataset.languageHref, window.location.href);
  return target.pathname === window.location.pathname ? null : target.href;
}

function rememberLanguage(language) {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch (error) {
    // Ignore storage failures; the switch still works for this visit.
  }
}

document.querySelectorAll("[data-language-option]").forEach((button) => {
  button.addEventListener("click", () => {
    const language = button.dataset.languageOption;
    const target = languageDocument(language);
    if (target) {
      rememberLanguage(language);
      window.location.href = target;
      return;
    }
    applyLanguage(language, true);
  });
});

applyLanguage(currentLanguage);
window.addEventListener("resize", syncHeroGradient);
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(syncHeroGradient);
}

// Someone who chose Danish on the front page lands on the Danish document
// here too. `replace` keeps the back button pointing where they came from.
const preferredDocument = languageDocument(currentLanguage);
if (preferredDocument) {
  window.location.replace(preferredDocument);
}

const track = document.querySelector("[data-carousel-track]");
const slides = track ? Array.from(track.children) : [];
const prevButton = document.querySelector("[data-carousel-prev]");
const nextButton = document.querySelector("[data-carousel-next]");
const dots = Array.from(document.querySelectorAll("[data-carousel-dot]"));
const viewport = document.querySelector(".carousel-viewport");

let currentSlide = 0;
let touchStartX = 0;
let touchStartY = 0;

function updateCarousel(index) {
  if (!track || !slides.length) return;

  currentSlide = (index + slides.length) % slides.length;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;

  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === currentSlide);
  });

  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === currentSlide);
  });
}

if (prevButton) {
  prevButton.addEventListener("click", () => updateCarousel(currentSlide - 1));
}

if (nextButton) {
  nextButton.addEventListener("click", () => updateCarousel(currentSlide + 1));
}

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    updateCarousel(Number(dot.dataset.carouselDot || 0));
  });
});

if (viewport && slides.length > 1) {
  viewport.addEventListener(
    "touchstart",
    (event) => {
      const touch = event.touches[0];
      if (!touch) return;
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
    },
    { passive: true }
  );

  viewport.addEventListener(
    "touchend",
    (event) => {
      const touch = event.changedTouches[0];
      if (!touch) return;

      const deltaX = touch.clientX - touchStartX;
      const deltaY = touch.clientY - touchStartY;

      if (Math.abs(deltaX) < 40 || Math.abs(deltaX) < Math.abs(deltaY)) {
        return;
      }

      updateCarousel(deltaX > 0 ? currentSlide - 1 : currentSlide + 1);
    },
    { passive: true }
  );
}

const revealTargets = document.querySelectorAll("[data-reveal]");
const navShells = Array.from(document.querySelectorAll(".nav-shell"));
const siteHeader = document.querySelector(".site-header");
const brandLogo = document.querySelector(".brand img[data-logo-color][data-logo-white]");
const darkLogoSections = Array.from(document.querySelectorAll(".feature-band, .faq-band"));

if (siteHeader && brandLogo && !document.body.classList.contains("legal-body")) {
  let headerLogoOnDark = null;
  let pendingHeaderCheck = false;

  const updateHeaderLogo = () => {
    pendingHeaderCheck = false;

    const headerBounds = siteHeader.getBoundingClientRect();
    const probeY = Math.min(headerBounds.bottom + 10, window.innerHeight - 8);
    const isDarkSection = darkLogoSections.some((section) => {
      const bounds = section.getBoundingClientRect();
      return bounds.top <= probeY && bounds.bottom >= probeY;
    });

    if (isDarkSection === headerLogoOnDark) return;

    headerLogoOnDark = isDarkSection;
    brandLogo.src = isDarkSection
      ? brandLogo.dataset.logoWhite || brandLogo.src
      : brandLogo.dataset.logoColor || brandLogo.src;
  };

  const requestHeaderLogoUpdate = () => {
    if (pendingHeaderCheck) return;
    pendingHeaderCheck = true;
    window.requestAnimationFrame(updateHeaderLogo);
  };

  window.addEventListener("scroll", requestHeaderLogoUpdate, { passive: true });
  window.addEventListener("resize", requestHeaderLogoUpdate);
  window.addEventListener("load", requestHeaderLogoUpdate);
  requestHeaderLogoUpdate();
}

if ("IntersectionObserver" in window && revealTargets.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.2,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealTargets.forEach((target) => observer.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}

navShells.forEach((shell) => {
  const toggle = shell.querySelector(".menu-toggle");
  const closeTargets = shell.querySelectorAll("[data-menu-close]");

  if (!toggle) return;

  const setMenuState = (isOpen) => {
    shell.classList.toggle("menu-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute(
      "aria-label",
      getTranslation(currentLanguage, isOpen ? "menu.close" : "menu.open") ||
        (isOpen ? "Close menu" : "Open menu")
    );
  };

  toggle.addEventListener("click", () => {
    setMenuState(!shell.classList.contains("menu-open"));
  });

  closeTargets.forEach((target) => {
    target.addEventListener("click", () => setMenuState(false));
  });

  // A tap or click anywhere outside the open menu closes it.
  document.addEventListener("click", (event) => {
    if (shell.classList.contains("menu-open") && !shell.contains(event.target)) {
      setMenuState(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 919) {
      setMenuState(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuState(false);
    }
  });
});

updateCarousel(0);
