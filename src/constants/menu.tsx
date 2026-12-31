export type NavItem = {
  label: string;
  href: string;
  sectionId: string;
};

export const menu: NavItem[] = [
  {
    label: "About",
    href: "/#about",
    sectionId: "about",
  },
  {
    label: "Experience",
    href: "/#experience",
    sectionId: "experience",
  },
  {
    label: "Skills",
    href: "/#skills",
    sectionId: "skills",
  },
  {
    label: "Projects",
    href: "/#projects",
    sectionId: "projects",
  },
  {
    label: "Contact",
    href: "/#contact",
    sectionId: "contact",
  },
];
