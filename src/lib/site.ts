/**
 * Single source of truth for organization facts.
 * A backend manager can change any value here without touching a component.
 */

export const site = {
  name: "Partners in Literacy Haiti",
  shortName: "PILH",
  ein: "87-0904773",
  taxStatus: "501(c)(3)",
  founded: 2011,
  incorporated: 2021,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haiti-literacy.org",

  email: "administrator@haiti-literacy.org",
  strategyEmail: "leedashton@gmail.com",

  addresses: {
    mail: {
      line1: "P.O. Box 90057",
      city: "Indianapolis",
      region: "IN",
      postal: "46290-0057",
      country: "USA",
    },
  },

  social: {
    facebook: "https://www.facebook.com/haitiliteracy",
    instagram: "https://www.instagram.com/haitiliteracy/",
    youtube: "https://www.youtube.com/@PartnersInLiteracyHaiti",
    linkedin:
      "https://www.linkedin.com/company/partners-in-literacy-haitihttps-haiti-literacy-org",
    x: "https://twitter.com/haiti_literacy",
  },

  candid:
    "https://app.candid.org/profile/9982325/partners-in-literacy-haiti-87-0904773",

  /**
   * Giving rails.
   * Zeffy passes one hundred percent of every gift to PILH, so it is the
   * default checkout. Givebutter stays available for campaigns and for donors
   * who prefer it.
   */
  giving: {
    zeffyForm:
      "https://www.zeffy.com/en-US/donation-form/d4139250-67f3-4545-86ad-85f830b28d93",
    zeffyEmbed:
      "https://www.zeffy.com/embed/donation-form/d4139250-67f3-4545-86ad-85f830b28d93",
    givebutter: "https://givebutter.com/WSWj3X",
  },
} as const;

/**
 * Direct link to the Zeffy donation form, optionally with the amount filled in.
 * Every Donate button and priced gift on the site goes straight here so donors,
 * especially on phones, land on the secure form in one tap.
 */
export function zeffyLink(amount?: number): string {
  return amount ? `${site.giving.zeffyForm}?amount=${amount}` : site.giving.zeffyForm;
}

/** Headline numbers. Update these once and the whole site follows. */
export const impact = [
  { value: 3000, suffix: "+", key: "books" },
  { value: 5, suffix: "", key: "libraries" },
  { value: 98, suffix: "", key: "schools" },
  { value: 3800, suffix: "+", key: "students" },
] as const;

/** Giving tiers. Amounts in whole US dollars. */
export const tiers = [
  { id: "books", amount: 15, recurring: true, image: "/img/books-double.webp" },
  { id: "circle", amount: 50, recurring: true, image: "/img/young-readers.webp" },
  { id: "training", amount: 100, recurring: false, image: "/img/teacher-training.webp" },
  { id: "librarian", amount: 250, recurring: true, image: "/img/beverly-stephen.webp" },
] as const;

/** Libraries PILH has mentored. AS is all services, PS is partial services. */
export const libraries = [
  {
    id: "duplan",
    name: "Duplan Methodist Community Library",
    department: "Ouest",
    service: "AS",
    year: 2022,
    image: "/img/duplan-1.webp",
  },
  {
    id: "cange",
    name: "Cange Community Library",
    department: "Centre",
    service: "AS",
    year: 2011,
    image: "/img/cange-library.webp",
  },
  {
    id: "lachapelle",
    name: "La Chapelle Community Library",
    department: "Artibonite",
    service: "PS",
    year: 2016,
    image: "/img/lachapelle-library.webp",
  },
  {
    id: "ravine",
    name: "Ravine Sèche Library Center",
    department: "Artibonite",
    service: "PS",
    year: 2020,
    image: "/img/ravine-seche.webp",
  },
  {
    id: "summits",
    name: "Summits Education Library System",
    department: "Centre",
    service: "PS",
    year: 2018,
    image: "/img/cange-plateau.webp",
  },
] as const;

/**
 * Board and leadership, mirrored from the Mission Control board roster.
 * group sets the section on the board page; order within a group is the order here.
 * linkedin: personal profile when known, otherwise the PILH company page.
 */
export const boardGroups = ["officers", "members", "leadership", "honor"] as const;

export const board = [
  { id: "yvan", name: "Dr. Yvan Demosthenes", role: "chair", group: "officers", image: "/img/board-yvan.webp", linkedin: "https://www.linkedin.com/in/yvandemosthenes/", personal: true },
  { id: "dan", name: "Dan Linginfelter", role: "treasurer", group: "officers", image: "/img/board-dan.webp", linkedin: "https://www.linkedin.com/in/linginfelterarts/", personal: true },
  { id: "dell", name: "Dell Gerve", role: "social", group: "members", image: "/img/board-dell.webp", linkedin: "https://www.linkedin.com/company/partners-in-literacy-haitihttps-haiti-literacy-org", personal: false },
  { id: "jacques", name: "Jacques M. Jean", role: "technology", group: "members", image: "/img/board-jacques.webp", linkedin: "https://www.linkedin.com/in/jacques-m-jean/", personal: true },
  { id: "lee", name: "Rev. Mr. Lee Ashton DMG", role: "member", group: "members", image: "/img/board-lee.webp", linkedin: "https://www.linkedin.com/company/partners-in-literacy-haitihttps-haiti-literacy-org", personal: false },
  { id: "aubrey", name: "Aubrey Dasque", role: "marketing", group: "members", image: "/img/board-aubrey.webp", linkedin: "https://www.linkedin.com/company/partners-in-literacy-haitihttps-haiti-literacy-org", personal: false },
  { id: "michelle", name: "Michele Lamarre", role: "fundraising", group: "members", image: "/img/board-michelle.webp", linkedin: "https://www.linkedin.com/company/partners-in-literacy-haitihttps-haiti-literacy-org", personal: false },
  { id: "farah", name: "Farah Lamarre", role: "fundraising", group: "members", image: "/img/board-farah.webp", linkedin: "https://www.linkedin.com/in/farah-lamarre-3312288/", personal: true },
  { id: "paul", name: "Paul Pierre", role: "member", group: "members", image: "/img/board-paul.webp", linkedin: "https://www.linkedin.com/company/partners-in-literacy-haitihttps-haiti-literacy-org", personal: false },
  { id: "fatima", name: "Fatima-Iram Din", role: "executive", group: "leadership", image: "/img/board-fatima.webp", linkedin: "https://www.linkedin.com/company/partners-in-literacy-haitihttps-haiti-literacy-org", personal: false },
  { id: "sara", name: "Dr. Sara Currie Mansbach", role: "founder", group: "honor", image: "/img/board-sara.webp", linkedin: "https://www.linkedin.com/in/dr-sara-mansbach-294a5815/", personal: true },
  { id: "lisa", name: "Lisa Bodenheimer", role: "secretaryRetired", group: "honor", image: "/img/board-lisa.webp", linkedin: "https://www.linkedin.com/company/partners-in-literacy-haitihttps-haiti-literacy-org", personal: false },
] as const;

/** Annual reports hosted on the current site until they are re-uploaded. */
export const reports = [
  { year: 2025, href: "/reports/PILH-Annual-Report-2025.pdf" },
  { year: 2024, href: "/reports/PILH-Annual-Report-2024.pdf" },
  { year: 2023, href: "/reports/PILH-Annual-Report-2023.pdf" },
  { year: 2022, href: "/reports/PILH-Annual-Report-2022.pdf" },
] as const;
