export interface Testimonial {
  quote: string;
  name: string;
  location: string;
  service: string;
  rating: number;
}

/**
 * Customer reviews. Replace these with your real, permissioned reviews as
 * they come in — social proof is the strongest conversion lever on this page.
 * NOTE: keep them truthful; do not publish invented reviews.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Our bedroom unit had been dripping for a week. Al Fazal came the next morning, cleared the drain and did a chemical wash, and explained exactly what had happened. No upselling at all.",
    name: "Nurul A.",
    location: "Puchong",
    service: "Chemical wash",
    rating: 5,
  },
  {
    quote:
      "Installed three units during our renovation. The piping was neat, they vacuumed properly and came back once to adjust a bracket at no charge. Very professional team.",
    name: "Daniel T.",
    location: "Cheras",
    service: "Installation",
    rating: 5,
  },
  {
    quote:
      "We use them for our café's two units on a quarterly plan. Visits happen before opening, invoices are clean and the units have not given us a single problem since.",
    name: "Hafiz R.",
    location: "Shah Alam",
    service: "Maintenance plan",
    rating: 5,
  },
];
