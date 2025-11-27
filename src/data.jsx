import { CiMap } from "react-icons/ci";
import { FaImages, FaCreditCard } from "react-icons/fa";

export const cardData = [
  {
    id: 1,
    img: <CiMap />,
    title: "Books Library",
    description: "The gradual accumulation of information about atomic and small-scale behaviour...",
    color: "#F74040",
    bgColor: "#FFCDC1"
  },
  {
    id: 2,
    img: <FaImages />,
    title: "Markets Analysis",
    description: "The gradual accumulation of information about atomic and small-scale behaviour...",
    color: "#2DC071",
    bgColor: "#B9EAA8"
  },
  {
    id: 3,
    img: <FaCreditCard />,
    title: "50+ Online Courses",
    description: "The gradual accumulation of information about atomic and small-scale behaviour...",
    color: "#23A6F0",
    bgColor: "#B2E3FF"
  },
];

export const coursesData = [
  {
    id: 1,
    img: "./graphic_design.png",
    department: "Graphic Design",
    title: "UI & UX Design",
    rating: "4.7",
    description:
      "Unlock your creativity with our UI & UX course! Learn essential design principles, master industry-leading tools, and create stunning visuals to bring your ideas to life.",
    sales: "80",
    price: "$19.99",
    discount: "$24.99",
    duration: "22hr 30min",
    lessons: "64 Lessons"
  },

  {
    id: 2,
    img: "./project_design.png",
    department: "Software Development",
    title: "Project Design",
    rating: "4.6",
    description:
      "Transform ideas into actionable plans with our Project Design course. Learn to structure, organize, and execute projects effectively using modern techniques.",
    sales: "60",
    price: "$14.99",
    discount: "$18.99",
    duration: "18hr 10min",
    lessons: "52 Lessons"
  },

  {
    id: 3,
    img: "./marketing.png",
    department: "Digital Marketing",
    title: "Marketing Basics",
    rating: "4.8",
    description:
      "Master the fundamentals of digital marketing, learn how to build effective strategies, analyze market trends, and promote your brand with confidence.",
    sales: "110",
    price: "$21.99",
    discount: "$29.99",
    duration: "25hr 50min",
    lessons: "70 Lessons"
  }
];
export const ratingData = [
  {
    id: 1,
    stars: "★★★★★",
    img: "./1.png",
    description:
      "This course exceeded my expectations! The content was well-organized, the explanations were clear, and the hands-on projects helped me build real-world skills. Highly recommend it to anyone looking to learn!",
    name: "Gamal Mahmoud",
    job: "Software Engineer",
  },
  {
    id: 2,
    stars: "★★★",
    img: "./2.png",
    description:
      "Amazing experience! The instructor explains everything in a simple and practical way. I learned a lot and now I feel more confident in my coding skills.",
    name: "Omar Elhamdani",
    job: "Frontend Developer",
  },
  {
    id: 3,
    stars: "★★★★",
    img: "./3.png",
    description:
      "One of the best courses I’ve taken! The lessons were clear and straight to the point. The projects helped me understand the concepts deeply.",
    name: "Sara Ahmed",
    job: "UI/UX Designer",
  },
];

