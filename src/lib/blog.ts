import { LIVE } from "@/lib/site";
import type { DivisionId } from "@/lib/divisions";
import { DIVISION_BY_ID } from "@/lib/divisions";

/**
 * Blog posts. Each is plain data, so posts can later come from a CMS such as
 * Sanity in the same shape.
 *
 * `sample: true` marks a post that shows the design until the client's own
 * articles arrive: the page says so, and it stays out of search results and the
 * sitemap. While every post is a sample, so does the blog page itself.
 */
export interface Post {
  slug: string;
  title: string;
  /** One or two sentences, for the list and for search results. */
  summary: string;
  /** Year-month-day. */
  date: string;
  /** "company" is news about Four Lines itself. */
  category: DivisionId | "company";
  image: { src: string; alt: string };
  /** In order: parts of the article, each with an optional heading, picture and list. */
  body: { heading?: string; text?: string[]; list?: string[]; image?: { src: string; alt: string } }[];
  sample?: boolean;
}

const ALL: Post[] = [
  {
    slug: "above-ground-or-underground-fuel-tank",
    title: "Above ground or underground: choosing a fuel storage tank",
    summary: "Both keep fuel safe on site, but they differ in space, inspection and the standard they are built to. Here is how to decide.",
    date: "2026-12-21",
    category: "storage",
    image: { src: "/images/products/horizontal-storage-tanks.webp", alt: "Horizontal jet fuel storage tanks" },
    sample: true,
    body: [
      { text: ["The first question about a fuel tank is often its size. The second should be where it will stand. A tank above the ground and a tank below it can hold the same fuel, yet they ask different things of your site."] },
      { heading: "When above ground makes sense", text: ["An above-ground tank can be inspected by walking around it. It goes in faster because there is little digging, and it can be moved if the site changes. It does take up space, and it needs protection from traffic."], list: ["Temporary or changing sites", "Ground that is hard to dig", "Teams that want easy inspection"] },
      { heading: "When underground makes sense", text: ["An underground tank leaves the yard free and keeps fuel out of the sun. The price is a bigger installation job, and a tank wall that nobody can see. That is why leak protection matters more here."] },
      { heading: "The standard follows the location", text: ["UL 142 covers steel tanks for flammable liquids above the ground. UL 58 covers steel tanks below it. Ask for the right one in your enquiry, because a tank built for one place is not approved for the other."] },
    ],
  },
  {
    slug: "what-dnv-2-7-1-means-for-offshore-tanks",
    title: "What DNV 2.7-1 means for an offshore tank",
    summary: "A tank that travels to a platform is lifted from a moving ship. This standard is about surviving that lift, again and again.",
    date: "2026-12-14",
    category: "storage",
    image: { src: "/images/products/iso-tank-green.webp", alt: "Green Four Lines ISO tank in the yard" },
    sample: true,
    body: [
      { text: ["On land, a tank container is lifted by a steady crane from steady ground. At sea, the ship moves, the load swings, and the container can land hard. DNV 2.7-1 was written for that situation."] },
      { heading: "What it looks at", text: ["The standard covers the container's life from drawing to retirement."], list: ["The strength of the frame and lifting points", "The steel and the welding", "Testing before first use", "Marking and regular inspection"] },
      { heading: "Do you need it?", text: ["If your tank will be lifted to or from a ship or platform in open sea, ask for it. If it only travels by road, rail or container ship, a standard ISO tank may be all you need."] },
    ],
  },
  {
    slug: "buy-or-hire-equipment",
    title: "Buy or hire? Five questions to ask first",
    summary: "Hiring a tank or tanker can cost less than owning one, or more. These five questions usually settle it.",
    date: "2026-12-07",
    category: "rental",
    image: { src: "/images/products/tanker-workshop.webp", alt: "Tanker in the Four Lines workshop" },
    sample: true,
    body: [
      { text: ["There is no general answer to whether hiring is cheaper than buying. It depends on how you work. Go through these questions with the people who will use the equipment."] },
      { list: ["How many months a year will it work?", "Does the job have an end date?", "Who will service it, and where?", "How soon do you need it on site?", "Will the next job need the same machine?"] },
      { heading: "Reading the answers", text: ["Short jobs, a fixed end date and an urgent start all point to hiring. Steady work all year, with your own workshop close by, points to buying. If you are in between, start with a hire and decide once you know how much it is used."] },
    ],
  },
  {
    slug: "what-to-send-for-a-trailer-quote",
    title: "What to send us when you ask for a trailer quote",
    summary: "Six details that save a round of emails and get you a price that matches the job.",
    date: "2026-11-30",
    category: "mobility",
    image: { src: "/images/products/glass-rack-trailer.webp", alt: "A-frame trailer with its tractor unit" },
    sample: true,
    body: [
      { text: ["A trailer is built around its load. The more we know about the load and the route, the closer the first quote will be."] },
      { heading: "The six details", list: ["What you will carry, and its weight", "The size of the largest piece", "How it is loaded and unloaded", "The tractor unit it will be pulled by", "The countries it will drive in", "How many units, and by when"] },
      { heading: "Nothing on file yet?", text: ["A photo of the trailer you use now is a good start. Tell us what works and what gets in the way, and we can ask about the rest."] },
    ],
  },
  {
    slug: "planning-a-generator-enclosure",
    title: "Planning a generator enclosure: noise, air and access",
    summary: "An enclosure has to keep sound in and let air through. Getting both right starts before the steel is cut.",
    date: "2026-11-23",
    category: "enclosure",
    image: { src: "/images/products/genset-container.webp", alt: "Generator container at the factory" },
    sample: true,
    body: [
      { text: ["A generator needs a lot of air, and air needs openings. Sound leaves through the same openings. Every enclosure is a balance between the two."] },
      { heading: "Noise", text: ["Start with the limit at the nearest neighbour, not at the machine. Distance does part of the work, and it decides how much the walls and louvres have to do."] },
      { heading: "Air", text: ["In Gulf summers the air is hot before it reaches the engine. Larger louvres and a clear path through the enclosure help the machine keep its output."] },
      { heading: "Access", text: ["Think about the person who will change the filters. Doors in the right place cost little on a drawing and a great deal later."] },
    ],
  },
];

/** Newest first. The samples never reach the client's own domain. */
export const POSTS = ALL.filter((p) => !LIVE || !p.sample).sort((a, b) => b.date.localeCompare(a.date));
/** The client's own articles: these are what search engines may list. */
export const REAL_POSTS = POSTS.filter((p) => !p.sample);

export const postPath = (post: Post) => `/blog/${post.slug}`;

export const longDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const categoryOf = ({ category }: Post) =>
  category === "company" ? { name: "Company news", color: "var(--color-brand)" } : { name: DIVISION_BY_ID[category].name, color: DIVISION_BY_ID[category].color };

/** Whole minutes, at 200 words a minute. */
export const readingTime = (post: Post) =>
  Math.max(1, Math.round(post.body.flatMap((b) => [b.heading ?? "", ...(b.text ?? []), ...(b.list ?? [])]).join(" ").split(/\s+/).length / 200));

/** Three others to read next: the same category first, then the newest. */
export const relatedPosts = (post: Post) => {
  const others = POSTS.filter((p) => p.slug !== post.slug);
  return [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, 3);
};
