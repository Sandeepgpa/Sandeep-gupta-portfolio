import newsWebReact from '../assets/project-img/newsWeb-react.png'
import newsWeb from '../assets/project-img/News hub.png'
import qrCodeGen from '../assets/project-img/Qr-code.png'
import toDoLIst from '../assets/project-img/toDo.png'
import amazoneInd from '../assets/project-img/amazon.png'
import foodHomePage from '../assets/project-img/Home-food-web-react.png'

export const project_data = [
    {
    id: 0,
    title: "Food Delivery(Frontend)",
    description:
      "Developed a responsive Food Delivery web application using React.js, and CSS, following a component-based architecture. Implemented user authentication forms, menu filtering, cart management, client-side routing with React Router, and global state management using Context API, Hooks (useState, useEffect), while ensuring a seamless user experience across devices.",
    image: foodHomePage,
    tags: ["HTML5","CSS3","JavaScript","React.js","React-Router-DOM","React Hooks"],
    github: "https://github.com/Sandeepgpa/Food_Delivery_Frontend",
    webapp: "https://fooddelivery-sandeepgpa.vercel.app/",
  },
  {
    id: 1,
    title: "News Web Using React",
    description:
      "Built a responsive news web app using React and Tailwind CSS, integrating a public News API for real-time updates. Implemented search functionality and category-based filtering to enhance user experience. Used React Hooks (useState, useEffect), Axios for API handling, and React Router DOM for navigation. Ensured cross-browser compatibility and optimized performance across desktop and mobile devices.",
    image: newsWebReact,
    tags: ["HTML5", "JavaScript", "React.js", "Tailwind CSS","Rest API", "React-Router-DOM"],
    github: "https://github.com/Sandeepgpa/NewsHub_By_React",
    webapp: "https://news-hub-by-react.vercel.app/",
  },

  {
    id: 2,
    title: "QR Code Generater",
    description:
      "Developed a QR Code Generator using HTML, CSS, and JavaScript. Users can input text or URLs to generate a QR code and download it instantly with a simple, responsive interface.",
    image: qrCodeGen,
    tags: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/Sandeepgpa/QR-Code-Generater",
    webapp: "https://qrcodemakker.netlify.app/",
  },

  {
    id: 3,
    title: "News-Hub",
    description:
      "Developed a news website News Hub using HTML, CSS, and JavaScript with category-based navigation, live search functionality, and a clean, user-friendly UI.",
    image: newsWeb,
    tags: ["HTML5", "CSS3", "JavaScript", "API"],
    github: "https://github.com/Sandeepgpa/News-Hub",
    webapp: "https://newshouse.netlify.app/",
  },

  {
    id: 4,
    title: "To Do List",
    description:
      "Developed a To-Do List web app using HTML, CSS, and JavaScript with local storage to save tasks persistently. Implemented features to add, delete, and edit tasks as completed.",
    image: toDoLIst,
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Sandeepgpa/To-Do-List-Project",
    webapp: "https://todolistproject-two.vercel.app/",
  },

  {
    id: 5,
    title: "Amazon.in-clone",
    description:
      "clone a User Interface of Amazone India. by Using HTML and CSS  ",
    image: amazoneInd,
    tags: ["HTML", "CSS"],
    github: "https://github.com/Sandeepgpa/Amazon.in-Clone",
    webapp: "",
  },
];
