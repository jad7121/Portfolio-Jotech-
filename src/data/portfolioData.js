export const portfolioData = {
  name: "Joseph Acquah",
  role: "Frontend Engineer",
  bio: "I build accessible, pixel-perfect, and performant web experiences.",
  resumeUrl: "public/Resume.pdf",
  
  // 👇 MAKE SURE THIS LINE EXISTS AND HAS DATA
  skills: ["React", "Vite", "CSS Modules", "Node.js"], 
  
  projects: [
    // ... your projects data
       {
      id: 3, // Make sure this ID is unique
      title: "Advice Generator App",
      description: "Generates random advice using the Advice Slip API. Built with vanilla DOM manipulation.",
      tech: ["HTML", "CSS", "JavaScript", "API"], 
      
      // 👇 This link points to the folder you created in Step 1
      link: "public/advice app/index.html", 
      
      // 👇 Don't forget to take a screenshot and put it in 'public' too!
      image: "public/advice app/Screenshot (131).png" 
    },
      {
      id: 4, // Make sure this ID is unique
      title: "Ratings App",
      description: "A modern ratings app with a prominient submission button that gives feedback based on the user input.",
      tech: ["HTML", "CSS", "JavaScript"], 
      
      // 👇 This link points to the folder you created in Step 1
      link: "public/ratings app/index.html", 
      
      // 👇 Don't forget to take a screenshot and put it in 'public' too!
      image: "public/ratings app/Screenshot (132).png" 
    },
        {
      id: 5, // Make sure this ID is unique
      title: "Conference Ticket Generator",
      description: "A modern Ticket Generator that generates tickets",
      tech: ["HTML", "CSS", "JavaScript"], 
      
      // 👇 This link points to the folder you created in Step 1
      link: "public/conference ticket generator/index.html", 
      
      // 👇 Don't forget to take a screenshot and put it in 'public' too!
      image: "public/conference ticket generator/Screenshot (133).png" 
    }
    
  ],
  social: {
    // ...
  }
};