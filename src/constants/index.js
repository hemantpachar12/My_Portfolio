import project1 from "../assets/projects/project-1.jpg";
import project2 from "../assets/projects/project-2.jpg";
import project3 from "../assets/projects/project-3.jpg";
import project4 from "../assets/projects/project-4.jpg";

export const HERO_CONTENT = `Hi, I’m Hemant Kumar, a software developer with experience in building scalable, responsive, and user-centric web applications. I have hands-on experience delivering a live full-stack project during my internship and a strong foundation in artificial intelligence and machine learning. I enjoy developing data-driven, high-performance solutions that combine clean architecture, and intelligent functionality.`;

export const ABOUT_TEXT = `I am a recent B.Tech graduate in Electronics and Telecommunication Engineering with a specialization in Artificial Intelligence & Machine Learning from Symbiosis Institute of Technology, now pursuing a career as a Software Developer. During my Software Developer Internship at Newnop, I worked on building and maintaining responsive, user-focused web interfaces using React.js, JavaScript, Tailwind CSS, and REST APIs. I collaborated with cross-functional Agile teams, ensuring seamless integration between frontend and backend services while optimizing applications for performance and scalability. Along with technical expertise, I developed strong proficiency in project management and collaboration tools such as Git, Jira, and Agile methodologies, which helped streamline development, manage tasks effectively, and deliver features on time. My experience in using version control, participating in code reviews, and working within sprint cycles has strengthened my ability to contribute effectively in team-driven environments.`;

export const EXPERIENCES = [
  {
    year: "Jan 2025 - July 2025",
    role: "Software Developer Intern",
    company: "Newnop",
    description: ["Gained hands-on experience building and maintaining responsive web applications with React.js, JavaScript, Tailwind CSS, and REST APIs, ensuring seamless user experiences across all devices and browsers.",

                  "Worked within Agile teams, participating in sprint planning, daily stand-ups, and code reviews, while utilizing Git and Jira for version control and project management.",

                  "Integrated frontend features with backend services to enable real-time data flow, improving application scalability and performance.",

                  "Refined skills in debugging, performance optimization, and UI/UX enhancements, which contributed to faster load times and smoother navigation.",

                  "Built internal reusable components and modular codebases to increase development efficiency and maintainability.",

                  "Gained exposure to the full project lifecycle—from ideation and feature design to deployment and testing—while adhering to clean coding practices.",

                  "Enhanced collaboration by working closely with cross-functional teams to deliver features on time and meet client expectations.",

                  "Learned to balance speed, scalability, and user needs in real-world software development environments."],
    technologies: ["Javascript", "React.js", "Node.js", "Git","AWS","TailwindCSS","Agile","Jira","Rest API"],
  },
  {
    year: "June 2024 - July 2024",
    role: "Machine learning Intern",
    company: "CodeTech-It Solutions",
    description: ["Developed a customer churn prediction model using Python to identify high-risk customers based on behavioral and demographic data.",
"Implemented and compared Logistic Regression, Decision Trees, and Random Forest models to improve prediction accuracy and retention insights.",
"Performed data cleaning, feature selection, and exploratory analysis, ensuring high-quality input data.",
"Evaluated model performance using accuracy, precision, recall, and F1-score to ensure reliable and balanced predictions."],
    technologies: ["machine Learning", "Random Forest", "SVM", "Decision Tree","Python"],
    
  },
];

export const PROJECTS = [
  {
    title: "Thyroid Disease Prediction Using Ensemble Modelling",
    image: project1,
    description:
      "Developed and evaluated machine learning models (Random Forest, SVM, XGBoost, KNN, Linear & Logistic Regression) to predict diabetes and thyroid disorders. Applied ensemble techniques (bagging and boosting) to improve model robustness and generalization. Performed feature selection, data preprocessing, and hyperparameter tuning, evaluating models using accuracy, precision, recall, and F1-score. Achieved 88% prediction accuracy for diabetes and 85% for thyroid disease, demonstrating reliable clinical risk classification",
    technologies: ["Random", "Forest", "SVM",  "XG Boost", "Bagging", "Boosting"],
    category: "AI/ML",
  },
  {
    title: "Waste Classification Using Deep Learning",
    image: project2,
    description:
      "Built a binary image classification system for waste segregation using TensorFlow/Keras with ResNet50 transfer learning, classifying waste into Organic and Recyclable categories. Applied data augmentation techniques (rotation, flipping, zoom) to improve model generalization and implemented early stopping callbacks to prevent overfitting and preserve optimal model weights. Leveraged CNN-based computer vision techniques to achieve accurate and reliable image classification performance.",
    technologies: ["TensorFlow","Keras","ResNet50","Transfer Learning","Image Augmentation","Python","Deep Learning"],
    category: "AI/ML",
  },
  {
    title: "Mission Aid - Charity Project",
    image: project3,
    description:
      "Designed and built a responsive charity donation platform using React and Tailwind CSS, featuring role-based routing for donors and administrators. Implemented dynamic forms, tables, and modals to manage donations and missionary data, integrated Axios for API communication, and utilized Context API and React Hooks for efficient global state management with real-time validation.",
    technologies: ["HTML", "CSS", "React", "React.js" , "TailwindCSS","Context API","JavaScript", "AWS"],
    category: "Software",
  },
  {
    title: "IOT Based Soil Nutrient Monitoring and Fertiliser Dispensing System",
    image: project4,
    description:
      "Developed an API-driven IoT solution to monitor soil nutrients and automate fertilizer dispensing using NPK sensors, NodeMCU (ESP8266), and dual-microcontroller architecture. The system collects real-time nutrient data, displays readings on an LCD interface, and intelligently controls pumps for precise fertilizer delivery, enabling remote monitoring, reducing water and fertilizer waste, and promoting sustainable and environmentally friendly farming practices.",
    technologies: ["C++","ESP8266 NodeMCU","Arduino IDE","NPK Sensors","RS485 Protocol"],
    category: "Hardware",
  },
];

export const CONTACT = {
  address: "767 Fifth Avenue, New York, NY 10153 ",
  phoneNo: "+12 4555 666 00 ",
  email: "me@example.com",
};



// In your constants file
export const COURSES = [
  {
    name: "Google Data Analytics",
    platform: "Coursera",
    year: "2024",
    description: "Focuses on the end-to-end data analysis process, real-world business problem solving, and delivering actionable insights through structured, data-driven approaches.",
    skills: ["SQL", "R", "Tableau", "Spreadsheets (Excel)", "Data Cleaning", "Data Analysis", "Data Visualization", "Exploratory Data Analysis (EDA)", "Data Storytelling"],
    pdfUrl: "/certificates/Coursera 6E8L3RZ5BLAY.pdf", // Add this
    certificateUrl: "https://coursera.org/share/f31f913ae350078b0d48dd4e5bd31a19",
    courseUrl: "https://www.coursera.org/professional-certificates/google-data-analytics",
    previewUrl: "/certificates/Google_data_analytics.png",
  },
  {
    name: "CCNAv7: Switching, Routing, and Wireless Essentials",
    platform: "Cisco Networking Academy",
    year: "2024",
    description: "The course covers core networking concepts, including VLANs, inter-VLAN routing, Layer 3 troubleshooting, network redundancy, IPv4/IPv6 routing, dynamic addressing, WLAN configuration, and LAN/WLAN security best practices for building reliable and secure networks.",
    skills: ["IPv4 & IPv6 Routing", "Dynamic Address Allocation", "WLAN Configuration (WLC)", "LAN & WLAN Security", "Network Troubleshooting"],
    pdfUrl: "/certificates/21070123032_hemantkumar-Switching Routin-certificate.pdf", // Add this
    certificateUrl: "0",
    courseUrl: "/certificates/google-data-analytics.pdf",
    previewUrl: "/certificates/Switching, Routing, and Wireless Essentials.png",
  },
  {
    name: "CCNAv7: Introduction to Networks",
    platform: "Cisco Networking Academy",
    year: "2024",
    description: "It emphasizes core networking principles, covering device configuration, addressing and connectivity, Ethernet and OSI fundamentals, essential security practices, and basic network troubleshooting.",
    skills: ["Ethernet (Physical & Data Link Layers)", "IPv4 & IPv6 Addressing", "OSI Model Concepts", "Basic Network Security"],
    pdfUrl: "/certificates/21070123032_hemantkumar-Introduction to -certificate.pdf", // Add this
    certificateUrl: "0",
    courseUrl: "https://frontendmasters.com/courses/javascript-advanced",
    previewUrl: "/certificates/Introduction to Networks.png",
  },
  {
    name: "CCNAv7: Enterprise Networking, Security, and Automation",
    platform: "Cisco Networking Academy",
    year: "2024",
    description: "Covers enterprise networking and security concepts, including OSPFv2 routing, ACL-based traffic control, NAT, WAN connectivity, QoS, network management, and modern technologies such as SDN, virtualization, and network automation.",
    skills: ["SDN & Network Automation Fundamentals", "OSPFv2 Configuration", "Network Security Best Practices"],
    pdfUrl: "/certificates/21070123032_hemantkumar-Enterprise Netwo-certificate.pdf", // Add this
    certificateUrl: "0",
    courseUrl: "https://frontendmasters.com/courses/javascript-advanced",
    previewUrl: "/certificates/Enterprise Networking, Security, and Automation.png",
  },
  {
    name: "Introduction to Cybersecurity",
    platform: "Cisco Networking Academy",
    year: "2024",
    description: "It covered core cybersecurity concepts, including types of cyber threats and attacks, vulnerabilities, security principles, risk management, basic cryptography, access control, network security fundamentals, and best practices for protecting systems, data, and users in real-world environments.",
    skills: ["Cybersecurity Fundamentals", "Threat & Vulnerability Analysis", "Network Security Basics", "Security Principles & Best Practices", "Risk Management"],
    pdfUrl: "/certificates/i21070123032_certificate.pdf", // Add this
    certificateUrl: "Not Available",
    courseUrl: "https://frontendmasters.com/courses/javascript-advanced",
    previewUrl: "/certificates/Introduction_to_Cybersecurity.png",
  },
  // Add more courses as needed
];



// In your constants file
export const PUBLICATIONS = [
  {
    title: "High Accuracy Lane Line Detection System Using Enhanced Yolo V3",
    authors: "Hemant Pachar, Manvendra Singh, Gautam Jagyasi, Saffrine Kingsly",
    year: "2023",
    journal: "2023 IEEE World Conference on Applied Intelligence and Computing (AIC)",
    // volume: "15",
    // issue: "4",
    pages: "4-5",
    doi: "https://doi.org/10.1109/AIC57670.2023.10263826",
    type: "conference",
    abstract: "A computer vision technique called the YOLO V3 lane line identification system was created to precisely recognize and follow the lane markers on a road. It is based on the You Only Look Once (YOLO) object detection technique. Real-time lane line detection is accomplished using a deep neural network that has been trained on a sizable collection of road photos. The proposed system uses a variety of improvements to increase accuracy and performance. The images are partitioned into s 2S grids to enhance vertical detection density and the detection scale has been optimized to detect small targets like lane lines. The results show that, even in difficult lighting and weather circumstances, the system is able to concurrently detect and track numerous lanes. The average detection accuracy map value for the system is 89.23%. Applications for the YOLO V3 lane line detecting technology include traffic management, advanced driver assistance systems, and autonomous driving.",
    keywords: ["Machine Learning", "Predictive Analysis", "Deep Learning", "AI"],
    citations: 1,
    // pdfUrl: "https://example.com/paper.pdf",
    doiUrl: "https://ieeexplore.ieee.org/document/10263826",
    githubUrl: "https://github.com/yourusername/project-repo",
    certificateUrl: "/certificates/publication_paper.pdf",
    
  },
];