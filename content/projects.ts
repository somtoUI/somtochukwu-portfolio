/**
 * YOUR PROJECTS
 * Images: drop files into /public/images/projects/<slug>/
 *   cover.png|jpg|webp      the preview on the homepage and case study
 *   screen-1.png ... 6      extra screens on the case-study page
 * No code change needed. Restart `npm run dev` or redeploy.
 */
export type Section = {
  heading: string;
  /** Leave empty until you have something real to say. */
  body: string;
  /** Shown only as a prompt to you while body is empty. */
  prompt: string;
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  context: string;
  summary: string;
  /** What the product does or covers. */
  features: string[];
  /** Methods used. Only list work you actually did. */
  process: string[];
  prototypeUrl: string;
  /** Preview background colour. */
  tone: "cobalt" | "ink" | "stone" | "charcoal";
  sections: Section[];
  /** Optional supporting visual galleries, populated from the project image folder. */
  galleries?: { title: string; description: string; prefix: string }[];
};

const standardSections = (): Section[] => [
  { heading: "The problem", body: "", prompt: "Who is this for, and what is hard for them today?" },
  { heading: "My role", body: "", prompt: "What did you personally do? Who else was involved, and how long did it take?" },
  { heading: "Research and insights", body: "", prompt: "What did you look at or ask, and what did you learn? Leave out if you did no research." },
  { heading: "Design decisions", body: "", prompt: "Two or three choices you made, the options you rejected, and why." },
  { heading: "Outcome", body: "", prompt: "What was delivered? Add results only if you measured them." },
  { heading: "What I would do next", body: "", prompt: "What you learned and would change." },
];

export const projects: Project[] = [
  {
    slug: "futaid",
    name: "FUTAID",
    kind: "Student healthcare and telemedicine app",
    context: "Commissioned project",
    summary:
  "A campus-focused healthcare platform designed for FUTO students, providing AI-assisted initial symptom guidance and convenient access to doctors at the university's medical centre.",
    features: [
  "AI-assisted symptom checker",
  "AI-supported medical specialty recommendations",
  "Doctor discovery and profiles",
  "Appointment booking and scheduling",
  "Physical and virtual consultations",
  "In-app doctor messaging",
  "Medication and appointment reminders",
  "First aid guides",
  "Healthcare articles and videos",
  "Emergency support",
  "Health tracking",
  "Free and premium subscription plans",
],
    process: [
  "User research",
  "Competitive analysis",
  "Information architecture",
  "User flows",
  "Wireframing",
  "High-fidelity UI design",
  "Interactive prototyping",
],
    prototypeUrl: "https://www.figma.com/proto/vxlMl95gr7kZDEEltGv7R5/FUTAID?page-id=39%3A8496&node-id=619-7482&p=f&viewport=667%2C-6284%2C0.27&t=RZ9CpVEPV7Xhxq65-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=619%3A7482&show-proto-sidebar=1",
    tone: "cobalt",
    galleries: [
      {
        title: "Information architecture",
        description: "The information architecture mapped the main sections of FUTAID and the key paths students could take through the experience.",
        prefix: "ia",
      },
      {
        title: "Early paper wireframes",
        description: "I began with rough paper sketches to explore screen layouts, content hierarchy and the steps within key user journeys before moving into the final interface design.",
        prefix: "wireframe",
      },
    ],
    sections: [
  {
    heading: "The problem",
    body: "Accessing timely healthcare can be challenging for students at the Federal University of Technology, Owerri (FUTO).\n\nMy research identified difficulty accessing doctors and prolonged waiting times at the university's medical centre as significant challenges. In some instances, students could spend considerable time waiting without eventually receiving the medical attention they needed.\n\nThere were also challenges around accessing convenient healthcare information and arranging consultations with available medical professionals.\n\nFUTAID was conceived to improve this experience through a campus-focused digital platform that connects students to healthcare services at FUTO Medical Centre. The platform brings initial AI-assisted symptom guidance, doctor discovery and consultation booking into one experience.",
    prompt: "",
  },
 {
  heading: "My role",
  body: "I worked as the sole UI/UX Designer on FUTAID, handling the project from initial requirements gathering to final prototype delivery. I worked directly with the student clients to understand their expectations, explore the healthcare challenges they wanted to address, and translate their requirements into a structured digital experience.\n\nMy responsibilities covered user research, competitive analysis, information architecture, user flows, wireframing, high-fidelity interface design, and interactive prototyping. I also incorporated client feedback throughout the design process and delivered a complete, interactive Figma prototype containing the major screens and user interactions.",
  prompt: "",
},
  {
  heading: "Research and insights",
  body: "I conducted primary research using a Google Forms questionnaire to gather insights into students' healthcare experiences, challenges and expectations at FUTO Medical Centre.\n\nThe responses highlighted recurring concerns around difficulty accessing doctors, prolonged waiting times, and the inconvenience of seeking medical attention. These insights helped establish the key problems the product needed to address.\n\nI also carried out competitive analysis by studying existing healthcare and telemedicine applications to understand how similar platforms approached doctor discovery, appointment booking and digital healthcare access. The findings informed the structure and direction of FUTAID's proposed experience.",
  prompt: "",
},
  {
  heading: "Design decisions",
  body: "One of the central design decisions was creating a connected healthcare experience rather than treating each feature as an isolated service.\n\nAI-assisted guidance was designed to help students understand their symptoms and receive relevant initial health information. Where appropriate, the assistant recommends a medical specialty and provides a direct action to continue to doctor booking. This reduces the steps between identifying a health concern and finding professional medical assistance.\n\nThe doctor discovery experience was structured around medical specialties and availability. Students can explore available doctors at FUTO Medical Centre, review their profiles, check appointment dates and choose between physical and virtual consultations.\n\nAccessibility was also an important consideration in the emergency support experience. A floating emergency shortcut on the home dashboard provides quick access to ambulance services, fire service, campus security and FUTO clinics. Selecting a service initiates a call to its relevant contact number, making emergency assistance accessible without navigating through multiple screens.\n\nI also translated the clients' proposed subscription model into a structured plan-selection interface. The design presents Free, Monthly, Quarterly and Annual options in a clear comparison layout, helping students understand which features are included in each plan before making a selection.",
  prompt: "",
},
  {
    heading: "Outcome",
    body: "The final outcome was a complete interactive prototype of FUTAID, built in Figma. The prototype included the major screens and user interactions, demonstrating the end-to-end experience from symptom guidance to doctor discovery and consultation booking.\n\nThe design successfully addressed the identified challenges by providing a connected healthcare experience that reduces friction for students seeking medical assistance. The AI-assisted guidance, structured doctor discovery, and accessible emergency support were key features that improved the overall usability and effectiveness of the platform.\n\nThe prototype was well-received by the clients, who appreciated the thoughtful design and attention to user needs. It served as a strong foundation for potential future development and implementation of the FUTAID platform.",
    prompt: "Describe the delivered prototype and project outcome.",
  },
  {
    heading: "What I would do next",
    body: "With more time and access to students, I would conduct further usability testing to evaluate how easily users can navigate the platform, complete key tasks and understand the healthcare guidance provided. Feedback from these sessions would help identify areas where the experience could be simplified or improved.\n\nI would also work more closely with healthcare professionals at FUTO Medical Centre to validate the doctor discovery, appointment and consultation workflows, as well as the accuracy and safety of the AI-assisted symptom guidance.\n\nFinally, I would explore how the platform could be developed into a functional product, with reliable backend services, secure handling of health information and integration with the university's healthcare services.",
    prompt: "What would you improve with more time and access to real users?",
  },
],
  },
  {
    slug: "yumrush",
    name: "Yumrush",
    kind: "Food delivery app",
    context: "Independent concept",
    summary:
      "A food delivery concept that follows an order from finding a restaurant through to tracking it and getting help.",
    features: [
  "Account registration and sign-in",
  "Restaurant and food discovery",
  "Food details and customisation",
  "Cart management",
  "Checkout and payment selection",
  "Order confirmation",
  "Live delivery tracking",
  "Customer support messaging",
  "User profile and order history",
],
    process: [
  "Product concept exploration",
  "User flow planning",
  "Digital wireframing",
  "High-fidelity UI design",
  "Interactive prototyping",
  "Motion and interaction design",
],
    prototypeUrl: "https://www.figma.com/proto/uCSfOXPviJSwm9qcVxRCar/Yumrush?node-id=65-41&viewport=287%2C627%2C0.13&t=WI8Y6Lg4Kx6vkxFH-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=106%3A243&show-proto-sidebar=1&page-id=3%3A3",
    tone: "ink",
    galleries: [
  {
    title: "Digital wireframes",
    description:
      "I translated the initial user flows into digital wireframes, exploring the structure, layout and content hierarchy of key screens before developing the high-fidelity interface.",
    prefix: "wireframe",
  },
],
    
sections: [
  {
    heading: "The problem",
    body: `Ordering food online involves several connected steps, from discovering restaurants and choosing meals to making payments and tracking deliveries.

I explored how these steps could come together in a simple, visually engaging mobile experience. The goal was to create a food delivery interface that makes browsing meals, customising orders and completing purchases feel straightforward.

Yumrush was conceived as a way to bring these activities into one organised experience, while keeping important actions such as order tracking and customer support easily accessible.`,
    prompt: "",
  },
  {
    heading: "My role",
    body: `Yumrush was an independent product design concept that I developed from initial exploration through to an interactive prototype.

I worked on defining the product experience, planning the key user journeys, translating those journeys into digital wireframes and developing the final high-fidelity interface.

My design work covered the major stages of the ordering experience, including account creation, restaurant discovery, meal selection, cart management, checkout, delivery tracking and customer support.

I also explored visual consistency, interaction states and motion through the prototype, including an animated splash screen.`,
    prompt: "",
  },
  {
    heading: "Design approach",
    body: `I approached Yumrush by exploring familiar food delivery experiences and considering the key steps a customer would need to complete when placing an order.

I mapped out the main user journeys before translating those journeys into digital wireframes. These helped establish the structure, content hierarchy and placement of important interface elements across the different screens.

From there, I developed the high-fidelity interface around a bright coral colour palette, clean layouts, prominent food imagery and clearly differentiated actions.

I also designed the experience to extend beyond placing an order. Features such as order history, customer support messaging, delivery tracking and profile management were included to give the concept a more complete customer journey.`,
    prompt: "",
  },
  {
    heading: "Outcome",
    body: `The project resulted in a high-fidelity mobile application prototype covering the core food ordering journey.

The prototype brings together account access, restaurant discovery, meal customisation, cart management, payment selection, order confirmation and delivery tracking. It also includes supporting experiences such as customer support messaging, user profiles and order history.

An animated splash screen adds a motion element to the opening experience, while the overall interface maintains a consistent visual identity through its use of colour, typography and imagery.

Yumrush gave me an opportunity to explore how a multi-step consumer application could be organised into a cohesive and visually engaging experience.`,
    prompt: "",
  },
  {
    heading: "What I would do next",
    body: `With more time, I would take Yumrush beyond the initial concept and test the prototype with potential users to understand how easily they can navigate the ordering journey.

I would pay particular attention to the restaurant discovery experience, meal customisation and checkout process, identifying areas where users might hesitate or need clearer feedback.

I would also explore additional interaction details, including order status updates, delivery notifications, payment error states and alternative order scenarios.

Finally, I would investigate how the animated elements and transitions contribute to the experience, ensuring that motion feels purposeful without distracting from the main tasks.

These improvements would help move Yumrush from a visual product concept towards a more thoroughly evaluated and development-ready experience.`,
    prompt: "",
  },
],
  },
  {
    slug: "airbills",
    name: "Airbills",
    kind: "Fintech and bill payment redesign",
    context: "Independent design competition entry",
    summary:
      "A redesign of a bill payment platform that handles airtime, data, utilities, transfers and cryptocurrency transactions.",
    
features: [
  "Airtime and mobile data",
  "Electricity and utility payments",
  "TV subscriptions and exam pins",
  "Bulk payments and transfers",
  "Cryptocurrency transactions",
  "Wallet management and QR payments",
  "Transaction history and reversals",
],

process: [
  "Design brief exploration",
  "Information architecture",
  "User flow mapping",
  "Paper wireframing",
  "High-fidelity UI design",
  "Interactive prototyping",
  "Interface refinement",
],

    prototypeUrl: "https://www.figma.com/proto/NjoYuaslO8rTrAEEHdTmru/Airbills-Prototype?node-id=1-7894&p=f&viewport=46%2C366%2C0.05&t=lIxZ7ioQgwU3mvbZ-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1%3A7760&page-id=0%3A1",
    tone: "stone",
    
sections: [
  {
    heading: "The problem",
    body: `Managing everyday payments and digital assets can involve switching between multiple services and platforms. Users may need separate solutions for airtime, data, utility bills, subscriptions and cryptocurrency transactions.

Airbills explores how these different financial activities could be brought together in one mobile experience. The design also considers situations that require more than a straightforward payment, such as sending payments to multiple recipients and handling failed or delayed transactions.

The challenge was to organise these different capabilities into an experience that feels accessible, structured and easy to navigate.`,
    prompt: "",
  },
  {
    heading: "My role",
    body: `I independently worked on the product's interface design, taking the concept from initial exploration through wireframing and high-fidelity UI design to interactive prototyping.

My work involved exploring the product requirements, planning the screen structure and key user journeys, sketching early layouts, designing the final interfaces and connecting screens into an interactive prototype.

I also reconstructed the information architecture to document the app's major sections, navigation structure and key user flows.`,
    prompt: "",
  },
  {
    heading: "Research and insights",
    body: `I explored the requirements of the product and examined how its different services could be organised within a single application.

One important consideration was the range of activities the app needed to support. Everyday bill payments, cryptocurrency operations, bulk transfers and transaction management each required different inputs and interactions.

This informed the need for clearly separated service categories, recognisable provider options and consistent interaction patterns across the experience.

I also identified the importance of giving users visibility into transaction outcomes, particularly when a payment fails or requires further attention.`,
    prompt: "",
  },
  {
    heading: "Design decisions",
    body: `I made several design decisions to help bring the different parts of Airbills together:

A dark visual interface with orange accents was used to establish a consistent visual identity and give primary actions and active states clear emphasis.

I organised the main services into distinct categories, making it easier to find specific payment options without overwhelming the dashboard.

For bulk payments, I designed a three-step flow covering recipient selection, payment configuration and confirmation. This separates a more complex task into manageable stages.

I also introduced a dedicated reversals area with transaction status tracking, giving users a clear way to follow the progress of eligible reversal requests.

Throughout the interface, I used recognisable provider logos, reusable selection patterns and familiar controls to maintain consistency.`,
    prompt: "",
  },
  {
    heading: "Outcome",
    body: `The project resulted in a comprehensive mobile UI design for Airbills, covering wallet onboarding, everyday bill payments, cryptocurrency features, bulk transfers, transaction history and reversal requests.

I produced the initial paper wireframes, high-fidelity interface screens, interactive prototype and an information architecture documenting the product's structure and key journeys.

The final design brings the different service areas together under one visual system and demonstrates how the proposed experience would work across its major interactions.`,
    prompt: "",
  },
  {
    heading: "What I would do next",
    body: `If I were taking Airbills further, I would validate the experience with users to understand how easily they can navigate between its different services and complete important tasks.

I would also explore the less straightforward interaction states in greater depth, particularly payment confirmation, failed transactions, pending payments and recovery flows for individual bill purchases.

Accessibility would be another area of focus, including colour contrast, text readability and making important actions easy to identify.

Finally, I would work towards testing the experience with realistic transaction scenarios and refining the interface based on what those tests reveal.`,
    prompt: "",
  },
],


galleries: [
  {
    title: "Information architecture",
    description:
      "I mapped out the structure of Airbills to organise its features and define how users would navigate between different sections. The architecture covers onboarding and wallet setup, the dashboard, bill payments, bulk transfers, transactions, and other key features.",
    prefix: "ia",
  },
  {
    title: "Early paper wireframes",
    description:
      "I started with hand-drawn paper wireframes to explore screen layouts, establish content hierarchy, and plan the interactions across key user journeys before moving into the final interface design.",
    prefix: "wireframe",
  },
],
  },

{
  slug: "fitness-app",
  name: "ActiveLife",
  kind: "Fitness & wellness app",
  context: "Independent personal project · Part of a 10-day design challenge",

  summary:
    "ActiveLife is a personal fitness app concept designed to help users discover workouts, monitor their daily activity, track fitness goals and stay motivated through progress insights. The project explores how workout discovery, activity tracking and personal fitness management can come together in one experience.",

  features: [
    "Personalised fitness dashboard and daily activity tracking",
    "Workout discovery and exercise categories",
    "Workout programmes and exercise details",
    "Daily, weekly and monthly progress tracking",
    "Calorie milestones and personal fitness goals",
    "Light, dark and system-default themes",
    "Personal profile and workout settings",
  ],

  process: [
    "Independent concept development",
    "Interface exploration and screen design",
    "High-fidelity UI design",
    "Interactive prototyping",
    "Light and dark theme exploration",
  ],

  prototypeUrl: "https://www.figma.com/proto/mwvJhnPh7t9eJsXz8bK8cI/ActiveLife?node-id=128-4226&viewport=266%2C21%2C0.15&t=wE8m0tu6cVNt4Pal-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=9%3A73&show-proto-sidebar=1&page-id=9%3A72",

  tone: "charcoal",


galleries: [
  {
    title: "Information architecture",
    description:
      "I reconstructed the information architecture to document how ActiveLife's main sections, features and navigation connect. It provides an overview of the dashboard, workout discovery, progress tracking and account settings.",
    prefix: "ia",
  },
],
  
sections: [
  {
    heading: "The concept",
    body: `ActiveLife started as an independent design exercise during a self-directed 10-day design challenge. I wanted to explore different product ideas and challenge myself to design interfaces across different categories.

The fitness app concept was one of the ideas I chose to explore. The goal was to create a mobile experience that could help people keep track of their physical activity, discover workouts and stay motivated as they worked towards their fitness goals.

I envisioned ActiveLife as a central place where users could monitor their daily activity, explore exercises, review their progress and manage their fitness routines.`,
    prompt: "",
  },
  {
    heading: "My role",
    body: `I independently developed the concept and handled the UI/UX design, from exploring the product's interface to creating the high-fidelity screens and interactive prototype.

My work covered the dashboard, workout discovery experience, progress tracking, personal goals, account settings and theme preferences.

This was a self-initiated project, so I made the design decisions and explored the experience independently.`,
    prompt: "",
  },
  {
    heading: "Design approach",
    body: `I approached the experience by organising the main activities around four key areas: Dashboard, Workout, Progress and My Account.

The dashboard gives users a quick overview of their daily activity, including steps, calories burned and weekly goals. The Workout section focuses on discovering exercises through categories and visual workout cards.

The Progress section presents activity insights through daily, weekly and monthly views, alongside calorie milestones and personal goals. The account area brings together profile information, workout metrics and personal settings.

I also explored both light and dark appearances to give users more control over how they experience the interface.`,
    prompt: "",
  },
  {
    heading: "Design decisions",
    body: `One of the main decisions was to make the dashboard information-led. Rather than presenting users with a long list of activities, I used cards and visual indicators to bring important fitness information into focus.

For workout discovery, I explored image-led cards to make different exercises easier to browse and recognise.

Progress tracking uses charts, milestone indicators and goal progress bars to make activity information easier to understand at a glance.

I also included a theme preference that allows users to switch between Light, Dark and System Default. This was an important part of exploring personalisation within the experience.

The dark interface uses orange accents to draw attention to important metrics and actions, while the light version offers a brighter alternative without changing the overall structure.`,
    prompt: "",
  },
  {
    heading: "Outcome",
    body: `The project resulted in a multi-screen fitness app concept with an interactive prototype covering the main areas of the experience.

I explored how workout discovery, daily activity monitoring, progress tracking and personal settings could work together within one mobile application.

Although this was an early independent design project, it gave me an opportunity to practise translating a product idea into a more complete interface and explore how visual hierarchy, navigation and personalisation contribute to the overall experience.`,
    prompt: "",
  },
  {
    heading: "What I would do next",
    body: `If I were to revisit ActiveLife, I would begin by developing a clearer information architecture and mapping the main user journeys before refining the interface.

I would also conduct user research to better understand how people track their fitness activities, discover workouts and set realistic goals.

Another area I would explore is the workout experience itself, including more detailed exercise instructions, workout sessions and activity completion states.

Finally, I would test the prototype with potential users to identify usability issues and understand where the experience could be improved.`,
    prompt: "",
  },
],

},

];
