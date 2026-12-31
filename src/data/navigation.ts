/** Site menu. Labels are page names from the client PDFs, the SEO plan and the existing site. */
export type NavChild = { label: string; href: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const servicePages: NavChild[] = [
  { label: "Manpower Supply Agency", href: "/manpower-supply-agency/" },
  { label: "Labour Supply Services", href: "/labour-supply-services/" },
  { label: "Government Manpower Supply", href: "/government-manpower-supply/" },
  { label: "Manpower Consultancy in Mumbai", href: "/manpower-consultancy-mumbai/" },
  { label: "Manpower Consultancy in Pune", href: "/manpower-consultancy-pune/" },
];

export const jobSeekerPages: NavChild[] = [
  { label: "Job Consultancy in Jalna", href: "/job-seekers/" },
  { label: "Jobs in Jalna", href: "/jobs/" },
  { label: "Job Registration", href: "/job-seekers/register/" },
  { label: "Job Consultancy in Aurangabad", href: "/job-seekers/contact/" },
];

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about-us/",
    children: [
      { label: "About Sai Agencies", href: "/about-us/" },
      { label: "Gallery", href: "/gallery/" },
    ],
  },
  {
    label: "Services",
    href: "/services/",
    children: [{ label: "Our Services", href: "/services/" }, ...servicePages],
  },
  { label: "Job Seekers", href: "/job-seekers/", children: jobSeekerPages },
  { label: "Contact Us", href: "/contact-us/" },
];

export const registerHref = "/job-seekers/register/";
