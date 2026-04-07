export const siteData = {
  name: "Kells Celtic Youths FC",
  shortName: "Kells Celtic",
  tagline: "Home of soccer in Kells and the surrounding parishes.",
  locationLabel: "Kells, Co. Meath",
  address: "Grange Glebe, Sedanrath, Kells, Co. Meath",
  email: "kellscelticyouths@gmail.com",
  facebook: "https://www.facebook.com/kellscelticyouths/",
  instagram: "https://www.instagram.com/kellsceltic/",
  clubforce: "https://play.clubforce.com/play_newa.asp?ll_id=2636#Anchor",
  mapEmbed: "https://www.google.com/maps?q=Grange+Glebe,+Sedanrath,+Kells,+Co.+Meath&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Grange+Glebe,+Sedanrath,+Kells,+Co.+Meath",
  hero: {
    eyebrow: "Youth football club in Kells, Co. Meath",
    title: "Football for Kells and the surrounding parishes.",
    description:
      "Get in touch with the club, follow the latest updates, and find your way to The Grange in Kells.",
    primaryCta: {
      label: "Email the Club",
      href: "mailto:kellscelticyouths@gmail.com"
    },
    secondaryCta: {
      label: "View Facebook",
      href: "https://www.facebook.com/kellscelticyouths/"
    }
  },
  highlights: [
    "Official Facebook & Instagram updates",
    "Club email available",
    "Based at Grange Glebe, Sedanrath",
    "Clubforce page linked from the official Facebook page"
  ],
  intro: {
    kicker: "Club information",
    title: "A local club with clear contact details and active online updates.",
    body:
      "Kells Celtic Youths FC is presented as the home of soccer in the town of Kells and the surrounding parishes. The club can be contacted by email, has active Facebook and Instagram pages, and is listed in Kells at Grange Glebe, Sedanrath."
  },
  cards: [
    {
      title: "Contact the club",
      description:
        "Use the club email for enquiries and direct communication.",
      actionLabel: "Send email",
      actionHref: "mailto:kellscelticyouths@gmail.com",
      image: "/images/action.jpg",
      badge: "Email"
    },
    {
      title: "Follow club updates",
      description:
        "Facebook and Instagram are the main official channels for news, fixtures, results and club posts.",
      actionLabel: "Open Instagram",
      actionHref: "https://www.instagram.com/kellsceltic/",
      image: "/images/huddle.jpg",
      badge: "Social"
    },
    {
      title: "Find The Grange",
      description:
        "The club is based at Grange Glebe, Sedanrath, Kells, making it easy to get directions before you travel.",
      actionLabel: "Get directions",
      actionHref: "https://www.google.com/maps/search/?api=1&query=Grange+Glebe,+Sedanrath,+Kells,+Co.+Meath",
      image: "/images/pitch.jpg",
      badge: "Location"
    }
  ],
  reasons: [
    {
      title: "Local club identity",
      text: "Official club messaging describes Kells Celtic Youths FC as the home of soccer in Kells and the surrounding parishes."
    },
    {
      title: "Easy to contact",
      text: "The club has a published email address and active social pages for keeping in touch."
    },
    {
      title: "Clear location",
      text: "The Grange at Grange Glebe, Sedanrath, Kells is consistently tied to the club across public listings and posts."
    },
    {
      title: "Online club page",
      text: "The official Facebook page links to a Clubforce page, giving the club an additional online touchpoint."
    }
  ],
  faq: [
    {
      question: "Where is Kells Celtic Youths FC based?",
      answer:
        "The club is listed at Grange Glebe, Sedanrath, Kells, Co. Meath."
    },
    {
      question: "How can I contact the club?",
      answer:
        "You can contact the club by email at kellscelticyouths@gmail.com."
    },
    {
      question: "Where can I follow club updates?",
      answer:
        "Official updates are available on the club's Facebook page and Instagram account."
    },
    {
      question: "Is there an online club page beyond social media?",
      answer:
        "Yes. The official Facebook page links to a Clubforce page associated with the club."
    }
  ]
} as const;
