/**
 * Contact details and social links for the chapter.
 * Edit here: /contact and the site footer both read these values.
 */

export const contactInfo = {
  email: "wtistembu@gmail.com",
  phone: "+91 9985687570",
  phoneHref: "tel:+919985687570",
  address: "Sri Sainath Nagar, Tirupati, Andhra Pradesh",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Mohan+Babu+University+Tirupati",
};

export const socialLinks = {
  instagram: {
    handle: "istechamps_mbu",
    url: "https://www.instagram.com/istechamps_mbu/?hl=en",
  },
  linkedin: {
    name: "ISTE SVEC MBU",
    url: "https://www.linkedin.com/company/iste-svec-mbu/",
  },
  youtube: {
    handle: "@ISTEMBU",
    url: "https://www.youtube.com/@ISTEMBU",
  },
};

/* MOCK CONTENT: preview tiles shown inside the social sections on /contact.
   Swap the images and titles for real posts and videos when available. */

const u = (id: string) => `https://images.unsplash.com/${id}?w=600&q=70&auto=format&fit=crop`;

export const instagramPreview = [
  { image: "/pic-1.jpeg", caption: "Workshop day" },
  { image: "/pic-2.jpeg", caption: "Team huddle" },
  { image: "/pic-3.jpeg", caption: "Hackathon night" },
  { image: u("photo-1531297484001-80022131f5a1"), caption: "Build sprint" },
  { image: "/pic-7.jpeg", caption: "Chapter meet" },
  { image: u("photo-1517077304055-6e89abbf09b0"), caption: "Code review" },
  { image: "/tirumala-lamp.jpeg", caption: "Festive evening" },
  { image: u("photo-1581092160562-40aa08e78837"), caption: "Lab session" },
  { image: "/UPLODE-PIC-TO-ISTE.jpeg", caption: "Event poster" },
];

export const youtubeVideos = [
  {
    title: "Techfest 2025 recap: two days in four minutes",
    length: "4:12",
    image: u("photo-1527430253228-e93688616381"),
  },
  {
    title: "Intro to Git and GitHub, a hands-on workshop",
    length: "38:05",
    image: u("photo-1555066931-4365d14bab8c"),
  },
  {
    title: "Building an IoT weather station from scratch",
    length: "21:47",
    image: u("photo-1518770660439-4636190af475"),
  },
  {
    title: "Alumni talk: from student chapter to product team",
    length: "52:30",
    image: u("photo-1551288049-bebda4e38f71"),
  },
];

export const linkedinPosts = [
  {
    text: "Our team placed first at the state-level hackathon with a campus energy dashboard. Proud of every member who stayed up for the final build.",
    tag: "Achievement",
    when: "2w",
  },
  {
    text: "Registrations are open for the ISTE Web Development Bootcamp. Six sessions, one shipped project, open to all branches.",
    tag: "Event",
    when: "1mo",
  },
];
