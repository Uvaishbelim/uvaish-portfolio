export const profile = {
    name: "Uvaish Belim",
    initials: "UB",
    title: "AI-Enabled MERN Stack Developer",
    location: "Ahmedabad, Gujarat, India",
    // Add your public email here to show an Email card and a mailto link.
    // Leave it empty ("") and the Email card is hidden.
    email: "uvaishk312@gmail.com",
    github: "https://github.com/Uvaishbelim",
    linkedin: "https://www.linkedin.com/in/uvaish-belim-79034b31a/",
    // Put your PDF at: public/resume/Uvaish_resume.pdf
    resumeUrl: `${import.meta.env.BASE_URL}resume/Uvaish_CV.pdf`,
    resumeFileName: "Uvaish_CV.pdf",
  };
  
  export const navLinks = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ];
  
  export const skillGroups = [
    {
      title: "Frontend",
      description: "Building responsive, accessible user interfaces.",
      items: ["React", "Redux Toolkit", "JavaScript", "HTML5", "CSS3"],
    },
    {
      title: "Backend & Database",
      description: "Server-side logic, APIs and data storage.",
      items: ["Node.js", "Express.js", "MongoDB", "Socket.io", "Multer"],
    },
    {
      title: "Tools & Integrations",
      description: "Services and tooling used across my projects.",
      items: ["Razorpay (test mode)", "Cloudinary", "Vite", "GitHub"],
    },
  ];
  
  export const projects = [
    {
      id: "shopnest",
      name: "ShopNest",
      type: "E-commerce · MERN",
      description:
        "A full-stack MERN e-commerce application with client-side state management, a payment gateway integration in test mode and cloud-based image handling.",
      highlights: [
        "Application state managed with Redux Toolkit",
        "Razorpay payment integration (test mode)",
        "Image uploads handled with Multer and stored on Cloudinary",
      ],
      tech: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB", "Razorpay", "Cloudinary", "Multer"],
      // Placeholders: add real URLs when ready. Empty liveUrl shows a "coming soon" label.
      // Empty repoUrl falls back to your GitHub profile.
      liveUrl: "https://shopnest-ecom-mern-k9d2.onrender.com/",
      repoUrl: "https://github.com/Uvaishbelim/ShopNest---Ecom-MERN",
    },
    // {
    //   id: "urban-service",
    //   name: "Urban Service",
    //   type: "Service booking · MERN",
    //   description:
    //     "A full-stack MERN service booking platform with real-time communication and cloud media storage.",
    //   highlights: [
    //     "Real-time communication using Socket.io",
    //     "Media uploads stored on Cloudinary",
    //     "Node.js and Express server backed by MongoDB",
    //   ],
    //   tech: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "Cloudinary"],
    //   liveUrl: "",
    //   repoUrl: "",
    // },
  ];
  
  export const education = [
    {
      id: "be-it",
      meta: "Graduated 2024",
      title: "BE in Information Technology",
      place: "L.D. College of Engineering, Ahmedabad",
    },
    {
      id: "mern-training",
      meta: "Training",
      title: "MERN Stack Training",
      place: "Tops Technologies",
    },
  ];