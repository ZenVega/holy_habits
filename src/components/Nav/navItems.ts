type NavItem = {
  id: string;
  label: string;
  href: string;
};

// Section links point to "/#id" so they also work from other pages (e.g. the blog).
export const navItems: NavItem[] = [
  { id: "about", label: "About", href: "/#about" },
  { id: "yoga", label: "Yoga", href: "/#yoga" },
  { id: "coaching", label: "Coaching", href: "/#coaching" },
  { id: "oils", label: "Oils", href: "/#oils" },
  { id: "offers", label: "Offers", href: "/#offers" },
  { id: "specials", label: "Specials", href: "/#specials" },
  { id: "blog", label: "on paper", href: "/blog" },
  { id: "contact", label: "Contact", href: "/#contact" },
];
