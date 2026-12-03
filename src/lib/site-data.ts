

import galleryPhoto1 from "@/assets/gallery/gallery-1.png";
import galleryPhoto2 from "@/assets/gallery/gallery-2.png";
import galleryPhoto3 from "@/assets/gallery/gallery-3.png";
import galleryPhoto4 from "@/assets/gallery/gallery-4.png";
import galleryPhoto5 from "@/assets/gallery/gallery-5.png";
import galleryPhoto6 from "@/assets/gallery/gallery-6.png";
import galleryPhoto7 from "@/assets/gallery/glallery-7.png";
import galleryPhoto8 from "@/assets/gallery/gallery-8.png";

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Achievements", href: "/achievements" },
  { label: "News", href: "/news" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const socialLinks = [
  { label: "Facebook", href: "" },
  { label: "TikTok", href: "" },
];

export const photos = {
  campus:
    "https://scontent-hkg4-1.xx.fbcdn.net/v/t39.30808-6/628480295_1493621732772595_4625173910981566219_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1365&ctp=s2048x1365&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=mm976msTZPkQ7kNvwHMuSqC&_nc_oc=Adoc9xUrwxQncj3QAXkZC3iaRox_I1Avq_NvCYtcd5Q1uz1HVWob6QnTCUOXRcBMpxc&_nc_zt=23&_nc_ht=scontent-hkg4-1.xx&_nc_gid=0f5Z36EODQBJSYv6x2whtg&_nc_ss=7c389&oh=00_AQUSwOWyDD4yZ75gQq5qyU953I-fF1GQBNIFPUqycDyKbw&oe=6B146D59",
  students:
    "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1200&q=85",
  classroom:
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85",
  science:
    "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=85",
  library:
    "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1000&q=85",
  sports:
    "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=85",
  reading:
    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=85",
  activity:
    "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1000&q=85",
};

export const annualAcademicStatistics = {
  academicYear: "2024–2025",
  indicators: [
    { label: "Total Students", value: "1,248" },
    { label: "Total Teachers", value: "48" },
    { label: "Total Classes", value: "30" },
    { label: "BAC II Grade A Students", value: "24" },
    { label: "Graduation Rate", value: "96%" },
  ],
  studentsByGender: [
    { label: "Male Students", value: "648" },
    { label: "Female Students", value: "600" },
  ],
};

export const programs = [
  {
    icon: "book",
    title: "A strong foundation",
    description:
      "A thoughtful, engaging curriculum builds confidence in Khmer, mathematics, science, and the humanities.",
  },
  {
    icon: "spark",
    title: "Learning by doing",
    description:
      "Practical projects, experiments, and collaborative work bring classroom ideas to life.",
  },
  {
    icon: "globe",
    title: "English for tomorrow",
    description:
      "Communication skills and digital literacy prepare students to participate in a connected world.",
  },
  {
    icon: "award",
    title: "Room to discover",
    description:
      "Clubs, sport, and creative activities help every student find their strengths and interests.",
  },
];

export const facilities = [
  {
    title: "Welcoming classrooms",
    description: "Bright spaces for discussion, discovery, and focused learning.",
    image: photos.classroom,
    tag: "Learning",
  },
  {
    title: "Science in practice",
    description: "Hands-on exploration encourages curiosity and careful thinking.",
    image: photos.science,
    tag: "Discovery",
  },
  {
    title: "A place to read",
    description: "Books and quiet study spaces help ideas take root.",
    image: photos.library,
    tag: "Resources",
  },
];

export const newsItems = [
  {
    category: "School life",
    date: "November 18, 2026",
    title: "A new school year filled with possibility",
    description:
      "Students and teachers begin the academic year with a warm welcome, fresh goals, and a shared commitment to learning.",
    image: photos.students,
  },
  {
    category: "Learning",
    date: "November 04, 2026",
    title: "Curiosity takes centre stage in the science room",
    description:
      "Young scientists put their questions to the test through a series of practical classroom investigations.",
    image: photos.science,
  },
  {
    category: "Community",
    date: "October 22, 2026",
    title: "Families come together for a day on campus",
    description:
      "Our school community shared student work, performances, and a joyful afternoon together.",
    image: photos.activity,
  },
];

export const events = [
  {
    month: "DEC",
    day: "08",
    title: "Parent–Teacher Conversations",
    time: "8:00 AM – 12:00 PM",
    description:
      "A chance for families and teachers to celebrate progress and plan for the term ahead.",
  },
  {
    month: "DEC",
    day: "18",
    title: "School Sports Day",
    time: "7:30 AM – 11:30 AM",
    description:
      "A morning of friendly competition, teamwork, and encouragement on the school field.",
  },
  {
    month: "JAN",
    day: "12",
    title: "Student Learning Showcase",
    time: "8:30 AM – 11:00 AM",
    description:
      "Explore projects, creative work, and discoveries from across our classrooms.",
  },
];

export const galleryItems = [
  { image: galleryPhoto1, title: "Celebrating Khmer culture", category: "Community" },
  { image: galleryPhoto2, title: "Celebrating student achievement", category: "Achievements" },
  { image: galleryPhoto3, title: "Team spirit on the field", category: "Activities" },
  { image: galleryPhoto4, title: "Welcome to our school", category: "Campus" },
  { image: galleryPhoto5, title: "A visit to our school", category: "Community" },
  { image: galleryPhoto6, title: "Campus improvements underway", category: "Campus" },
  { image: galleryPhoto7, title: "Covered student parking", category: "Campus" },
  { image: galleryPhoto8, title: "A school community meeting", category: "Community" },
];

export const achievementItems = [
  {
    image: galleryPhoto2.src,
    category: "Student recognition",
    title: "Celebrating student achievement",
    description:
      "A moment to recognise students’ dedication and celebrate the progress they make through learning.",
  },
  {
    image: galleryPhoto3.src,
    category: "Teamwork",
    title: "Growing together on the field",
    description:
      "Taking part in sport gives students opportunities to practise teamwork, commitment, and school spirit.",
  },
  {
    image: galleryPhoto1.src,
    category: "Culture and community",
    title: "Sharing Khmer culture",
    description:
      "Cultural celebrations bring students together to express and appreciate Khmer traditions.",
  },
];

export const milestones = [
  {
    year: "2002",
    title: "School founded",
    description: "The first step toward a community-focused school in Phnom Kravanh.",
  },
  {
    year: "2008",
    title: "Campus expansion",
    description: "More classrooms and learning spaces opened for a growing student community.",
  },
  {
    year: "2014",
    title: "Learning strengthened",
    description: "Programs and resources were expanded to support broader academic development.",
  },
  {
    year: "2019",
    title: "Community growth",
    description: "Student activities and partnerships brought families closer to school life.",
  },
  {
    year: "Today",
    title: "Growing together",
    description: "The school continues to prepare thoughtful, capable, and caring learners.",
  },
];

export const staffMembers = [
  { name: "Seng Vuth", role: "School Leadership", initials: "SP" },
  { name: "Vuthy Sok", role: "Academic Administration", initials: "VP" },
  { name: "Khmer Language", role: "Teacher", initials: "K" },
  { name: "Mathematics", role: "Teacher", initials: "M" },
  { name: "Science", role: "Teacher", initials: "S" },
  { name: "English", role: "Teacher", initials: "E" },
  { name: "Social Studies", role: "Teacher", initials: "SS" },
  { name: "Student Support", role: "Teacher", initials: "SS" },
];

export const pages = {
  about: {
    eyebrow: "Get to know us",
    title: "A school rooted in community, growing towards the future.",
    description:
      "Hun Sen Phnom Kravanh High School is a place where young people are encouraged to ask questions, care for one another, and find the confidence to shape their own future.",
    image: photos.campus,
    introTitle: "Every student deserves the chance to thrive.",
    intro:
      "Located in the Phnom Kravanh community, our school brings students, families, and dedicated educators together around a shared belief: a supportive education can open doors. We are proud of our Khmer heritage and committed to giving learners the knowledge, skills, and values to contribute with confidence.",
    highlights: [
      ["Our vision", "A confident, caring generation prepared to contribute to Cambodia and the wider world."],
      ["Our mission", "To offer an inclusive, engaging education that helps every learner make meaningful progress."],
      ["Our values", "Respect, curiosity, responsibility, perseverance, and kindness guide the way we learn together."],
    ],
  },
  academics: {
    eyebrow: "Learning at PKHS",
    title: "Learning that opens doors and builds confidence.",
    description:
      "A balanced secondary-school experience combines strong academic foundations with practical skills, curiosity, and care for the community.",
    image: photos.classroom,
    introTitle: "Strong foundations. Wider possibilities.",
    intro:
      "Our learning programme follows Cambodia's national curriculum and is enriched with active classroom practice, collaborative projects, and opportunities to connect learning with everyday life. Teachers support students to build good study habits and take pride in steady progress.",
    highlights: [
      ["Core subjects", "Khmer language, mathematics, science, social studies, and English build essential knowledge."],
      ["Digital confidence", "Age-appropriate technology and media skills support creative, responsible learning."],
      ["Beyond the classroom", "Clubs, sport, and project days make space for teamwork, creativity, and discovery."],
    ],
  },
  teachers: {
    eyebrow: "Our people",
    title: "Great learning begins with people who believe in you.",
    description:
      "Our teachers and staff create a welcoming environment where students feel known, supported, and ready to do their best.",
    image: photos.students,
    introTitle: "A community of caring educators.",
    intro:
      "Behind every lesson is a team working together for students. Our teachers bring subject knowledge, patience, and a deep respect for the potential in every young person. School leaders and support staff help keep our campus a safe, organised place to learn.",
    highlights: [
      ["School leadership", "Guiding the school's direction with a focus on student wellbeing and learning."],
      ["Dedicated teachers", "Planning engaging lessons and offering guidance throughout each school day."],
      ["Here to support", "Administrative and student-support staff help families stay connected to school life."],
    ],
  },
  achievements: {
    eyebrow: "Celebrating student success",
    title: "Recognising effort, talent, and growth.",
    description:
      "Explore moments that celebrate learning, teamwork, and active participation in our school community.",
    image: galleryPhoto2.src,
    introTitle: "Every achievement begins with effort.",
    intro:
      "Achievement takes many forms, from dedication in the classroom to teamwork on the field and sharing Khmer culture. We celebrate students’ effort, participation, and growth.",
    highlights: [
      ["Learning and growth", "Recognising the effort students bring to their learning and personal progress."],
      ["Teamwork", "Celebrating cooperation, commitment, and encouragement through school activities."],
      ["Culture and community", "Valuing students’ participation in cultural events and the life of the school."],
    ],
  },
  news: {
    eyebrow: "The school journal",
    title: "Good things are happening here.",
    description:
      "Read the latest stories, classroom moments, and announcements from the Hun Sen Phnom Kravanh High School community.",
    image: photos.activity,
    introTitle: "Stories from our school community.",
    intro:
      "From new ideas in the classroom to achievements worth celebrating, these are a few of the moments bringing our school together.",
    highlights: [],
  },
  events: {
    eyebrow: "Mark your calendar",
    title: "Come together, learn together, celebrate together.",
    description:
      "Find upcoming dates for school activities, family gatherings, and community celebrations.",
    image: photos.sports,
    introTitle: "There's always something to look forward to.",
    intro:
      "School events are a wonderful way to connect with teachers, celebrate student effort, and make memories as a community. Dates below are illustrative and can be updated by the school.",
    highlights: [],
  },
  gallery: {
    eyebrow: "Life at PKHS",
    title: "A closer look at learning, friendship, and school life.",
    description:
      "Little moments become big memories. Take a look around our classrooms, campus, and community.",
    image: photos.students,
    introTitle: "A school day, seen through our eyes.",
    intro:
      "Explore a collection of moments inspired by everyday school life at Hun Sen Phnom Kravanh High School.",
    highlights: [],
  },
  contact: {
    eyebrow: "We'd love to hear from you",
    title: "Let's start a conversation.",
    description:
      "Whether you are a family, a student, or a neighbour, our school team is happy to help point you in the right direction.",
    image: photos.campus,
    introTitle: "Come say hello.",
    intro:
      "For the latest information, please contact the school office. The details below are placeholders and should be confirmed by the school before publication.",
    highlights: [],
  },
} as const;
