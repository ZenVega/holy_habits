export type SectionType = {
  title: string;
  id: string;
  blocks: string[];
  image?: ImageType;
  cta?: CtaType;
};

// A button shown below a section's text. Opens `href` in a new tab.
export type CtaType = {
  label: string;
  href: string;
  // Optional small text under the button.
  note?: string;
};

export type ImageType = {
  src: string;
  alt?: string;
  // Show the whole image at its natural aspect ratio instead of cropping it
  // to the default 3:4 frame.
  uncropped?: boolean;
};

export type SectionId =
  "about" | "yoga" | "coaching" | "oils" | "offers" | "move" | "contact";

export const content: Record<SectionId, SectionType> = {
  about: {
    title: "I like to move it",
    id: "about",
    image: {
      src: "/images/fotos/about.jpeg",
      alt: "portrait of woman",
    },
    blocks: [
      "Ich bin Nuria und was irgendwann mit einer Yogastunde begonnen hat, ist zu einer Leidenschaft und heute zu meinem Beruf geworden. Neben meinen Yoga- und Movementangeboten, sowie meiner Expertise in der Anwendung von ätherischen Ölen, vereine ich in meinen Coachings, die körperliche mit der mentalen Ebene und suche mit Dir zusammen einen ganzheitlichen Weg zu mehr Wohlbefinden.",

      "Die meisten Menschen buchen eine erste Yogastunde, weil sie ein körperliches Anliegen haben. Rückenschmerzen, Stress, innere Unruhe...<br/>Auch der Wunsch ätherische Öle zu benutzen oder ein Coaching zu buchen, entspringt meist einer Situation, die sich nicht gut anfühlt oder verändert werden möchte.<br/>Sobald sich diese Tools in den Alltag integrieren, wir spüren, wie gut Bewegung, Selbstbestimmtheit und Klarheit tut, werden aus Notwendigkeiten gute Angewohnheiten. <br/>holy habits.",
    ],
  },
  yoga: {
    title: "Yoga",
    id: "yoga",
    image: {
      src: "/images/fotos/yoga.jpeg",
      alt: "woman doing stretches",
    },
    blocks: [
      "Yoga kann das Leben grundlegend verändern- und zwar im Positiven. Schon nach der ersten Stunde merkst Du, dass Yoga einfach gut tut. Wir werden körperlich und mental flexibler, entwickeln mehr Kraft und Durchhaltevermögen;<br/>die bewusste Atmung bringt Ruhe und Klarheit. — Doch Yoga ist mehr als Körperarbeit — Die Grundlage jeder Yogapraxis ist Achtsamkeit. Wir lernen, den Fokus nach innen zu richten und wahrzunehmen, was eigentlich gerade in uns vorgeht und was unsere eigentlichen Bedürfnisse sind.",
    ],
  },
  coaching: {
    title: "Coaching",
    id: "coaching",
    blocks: [
      "Unsere Situation, unser Glück, unser Leben ist fundamental davon abhängig, WIE wir die Welt sehen.<br/>Wo Bewusstsein hinfließt, kann Veränderung passieren.<br/>Coaching ist eine Möglichkeit, den Zusammenhang zwischen körperlichen Empfindungen und psychischen Herausforderungen klarer zu machen. Als Coach kann ich zuhören, spiegeln, sortieren. Wir können gemeinsam beginnen zu hinterfragen, Verhaltensweisen und Glaubenssätze zu erforschen, um deren Ursprung zu finden und einen neuen, klaren und lösungsorientierten Blick auf die Situation zu legen.<br/>Ich unterstütze Deinen Prozess des Bewusstwerdens.",
    ],
  },
  oils: {
    title: "Oils",
    id: "oils",
    image: {
      src: "/images/fotos/oils.jpeg",
      alt: "woman presenting a small bottle",
    },
    blocks: [
      "Ätherische Öle sind ein wunderbares Werkzeug, um tiefer zu gehen. Sie können Momente unterstreichen oder klarer werden lassen, egal ob in der Yogapraxis oder im Alltag.<br/>Öle könne sanfte Wegweiser sein und gleichzeitig eine kraftvolle Unterstützung, wenn man die (Aus)Richtung ein wenig verloren hat.<br/>Für mich war es eine schöne Erkenntnis, dass ich mit Ölen meinen Alltag mitunter positiver und leichter gestalten, meinen Körper besser wahrnehmen kann, wodurch ich meine Gesundheit und mein Wohlbefinden unterstütze.<br/>Die Entdeckung von ätherischen Ölen ist für mich so wertvoll, deshalb liebe ich es, dieses Wissen zu teilen und diesen duftigen Raum auch für andere zu öffnen.",
    ],
  },
  offers: {
    title: "Offers",
    id: "offers",
    image: {
      src: "/images/fotos/nuria_front.jpg",
      alt: "woman smiling from the front",
    },
    blocks: [
      "To connect with our bodies is to learn<br/>to trust ourselves,<br/>and from that comes power.<br/>-Mirka Knast-",
      "Ich unterrichte regelmäßig in verschiedenen Sportstudios in Diez und Elz. Wenn Du eine Probestunde besuchen möchtest, <a href='mailto:nuria@holyhabits.club?subject=Probestunde'>schreib mir gern</a>.<br/>Darüber hinaus biete ich Einzelstunden an, die bei Dir zu Hause oder in einem der Studios stattfinden können.<br/>Wenn Du Yoga in der Tiefe kennenlernen möchtest, intensiv arbeiten oder ein bestimmtes Anliegen hast, sind Einzelstunden eine großartige Möglichkeit der Zusammenarbeit.<br/>60 min/ 95 EUR, 10er Karte 900 EUR<br/><br/>Holy Habits ist zertifiziert über die Prüfstelle für Prävention, sodass in diesem Rahmen auch Präventionskurse abgerechnet werden können.",
    ],
  },
  move: {
    title: "MOVE! Simple can be beautiful",
    id: "move",
    image: {
      src: "/images/fotos/move.PNG",
      alt: "MOVE! Simple can be beautiful",
      uncropped: true,
    },
    blocks: [
      "Mit MOVE! Simple can be beautiful wird es leicht, Bewegung in deinen Alltag zu integrieren.",
      "Fünf kompakte Videos, einfach zu üben für jedes Level.",
      "Du übst ganz in deinem eigenen Tempo, entsprechend Deiner Bedürfnisse – einzeln oder nacheinander.",
      "Ein kurzer Energy-Booster, eine kleine Auszeit oder eine ausgiebigere Praxis: Du entscheidest, was dir gerade guttut.",
      "Als Bonus gibt es die Desk Therapy: eine kurze Sequenz, die deinen Schulter- und Nackenbereich entspannt und mobilisiert.",
      "1. your daily dose of MOBILITY<br/>2. your daily dose of FLEXIBILITY<br/>3. your daily dose of STRENGTH<br/>4. your daily FLOW<br/>5. your daily dose of PEACE<br/><br/>Bonus: Desk Therapy",
      "So kann Schritt für Schritt eine Routine entstehen, die sich gut anfühlt und zu dir passt: dein HOLY HABIT.",
    ],
    cta: {
      label: "Mit PayPal bezahlen",
      href: "https://www.paypal.com/ncp/payment/5TSV47ZPR2L54",
      note: "Im Anschluss erhältst du den Link zu deinen Videos.",
    },
  },
  contact: {
    title: "Contact & Impressum",
    id: "contact",
    blocks: [
      "Du hast Fragen? Oder möchtest gerne mit mir arbeiten? <br/> Ich freue mich über Deine Nachricht:",
    ],
  },
};
