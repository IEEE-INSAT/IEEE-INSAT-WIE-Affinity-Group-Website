// Every WIE INSAT event since 2022, as listed on IEEE vTools.
// Add one object per event, in any order (the site sorts them, newest first).
//   date / endDate  YYYY-MM-DD (endDate only for events over several days)
//   category       Technical, Non-technical, Humanitarian or Professional
//   image          a photo in src/assets/events/ (imported below); without it a designed cover is shown
//   link           the event's IEEE vTools page

import imgShesolves402022 from "../assets/events/shesolves-4-0-2022.jpg";
import imgGeneralAssembly20222022 from "../assets/events/general-assembly-2022-2022.jpg";
import imgIeeeWieInsatParticipationInIeeeDay2022 from "../assets/events/ieee-wie-insat-participation-in-ieee-day-2022.jpg";
import imgPinkOctober20222022 from "../assets/events/pink-october-2022-2022.jpg";
import imgFilmProjection2022 from "../assets/events/film-projection-2022.jpg";
import imgDebateAboutAbortion2022 from "../assets/events/debate-about-abortion-2022.jpg";
import imgWorldAidsDayAwarenessStand2022 from "../assets/events/world-aids-day-awareness-stand-2022.jpg";
import imgJuniorEngineeringDay2022 from "../assets/events/junior-engineering-day-2022.jpg";
import imgShesolves502022 from "../assets/events/shesolves-5-0-2022.jpg";
import imgIntegrationDay2023 from "../assets/events/integration-day-2023.jpg";
import imgSummerSchool602023 from "../assets/events/summer-school-6-0-2023.jpg";
import imgDesignThinkingWorkshop2023 from "../assets/events/design-thinking-workshop-2023.jpg";
import imgPitchingWorkshop2023 from "../assets/events/pitching-workshop-2023.jpg";
import imgInTimeCapsuleHumanLibrary2023 from "../assets/events/in-time-capsule-human-library-2023.jpg";
import imgPinkNovemberStand2023 from "../assets/events/pink-november-stand-2023.jpg";
import imgBraveHeart2023 from "../assets/events/brave-heart-2023.jpg";
import imgIeeeWieStarProgramTsyp11ChallengeWorkshopSeries2023 from "../assets/events/ieee-wie-star-program-tsyp-11-challenge-workshop-series-2023.jpg";
import imgJuniorEnlightenmentDayJed2024 from "../assets/events/junior-enlightenment-day-jed-2024.jpg";
import imgWieAct30InfoSession2024 from "../assets/events/wie-act-3-0-info-session-2024.jpg";
import imgSummerSchoolWorkshopN1IntroductionToAiMl2024 from "../assets/events/summer-school-workshop-n1-introduction-to-ai-ml-2024.jpg";
import imgSummerSchoolWorkshopN2NetworkingProfessionalRelationships2024 from "../assets/events/summer-school-workshop-n2-networking-professional-relationships-2024.jpg";
import imgWorkshopDetectingBreastCancerWithAi2024 from "../assets/events/workshop-detecting-breast-cancer-with-ai-2024.jpg";
import imgPinkOctoberDonationStandForBreastCancerResearch2024 from "../assets/events/pink-october-donation-stand-for-breast-cancer-research-2024.jpg";
import imgScholarshipInfoSession2024 from "../assets/events/scholarship-info-session-2024.jpg";
import imgHumanLibrary20BeyondTheTimeCapsule2024 from "../assets/events/human-library-2-0-beyond-the-time-capsule-2024.jpg";
import imgSkillsFiestaWorkshopsAndCarnivalThrills2025 from "../assets/events/skills-fiesta-workshops-and-carnival-thrills-2025.jpg";
import imgWieGather20252025 from "../assets/events/wie-gather-2025-2025.jpg";
import imgJed40JuniorEnergyDay2025 from "../assets/events/jed-4-0-junior-energy-day-2025.jpg";
import imgWieAct40InfoSession2025 from "../assets/events/wie-act-4-0-info-session-2025.jpg";
import imgIeeeWieChapterInsatGeneralAssembly2025 from "../assets/events/ieee-wie-chapter-insat-general-assembly-2025.jpg";
import imgSummerSchoolWorkshopN1PersonalDevelopment2025 from "../assets/events/summer-school-workshop-n1-personal-development-2025.jpg";
import imgSummerSchoolWorkshopN2Entrepreneurship2025 from "../assets/events/summer-school-workshop-n2-entrepreneurship-2025.jpg";
import imgIeeeDayPinktober2025 from "../assets/events/ieee-day-pinktober-2025.jpg";
import imgIeeeDaySwiet2025 from "../assets/events/ieee-day-swiet-2025.jpg";
import imgWorkshopCosmeticFormulation2025 from "../assets/events/workshop-cosmetic-formulation-2025.jpg";
import imgTimelessExchange2026 from "../assets/events/timeless-exchange-2026.jpg";
import imgWieGather20262026 from "../assets/events/wie-gather-2026-2026.jpg";

const events = [
  {
    id: "shesolves-4-0-2022",
    title: "SheSolves 4.0",
    category: "Technical",
    date: "2022-02-27",
    description: "SheSolves is a competitive programming challenge held exclusively for Tunisian women. In fact, the idea came by when we noticed that there was the stereotype that guys exceed girls in programming competitions. So, the concept was to encourage girls and promote their programming skills by assembling them following the CPC (Collegiate Programming Contest).",
    link: "https://events.vtools.ieee.org/m/336797",
    image: imgShesolves402022,
  },
  {
    id: "general-assembly-2022-2022",
    title: "General Assembly 2022",
    category: "Non-technical",
    date: "2022-09-28",
    description: "The first general assembly of IEEE WIE INSAT in 2022 in which we presented ourselves to the members as the executive board and our events as well as our plan of the year",
    link: "https://events.vtools.ieee.org/m/326686",
    image: imgGeneralAssembly20222022,
  },
  {
    id: "ieee-wie-insat-participation-in-ieee-day-2022",
    title: "IEEE WIE INSAT Participation in IEEE Day",
    category: "Non-technical",
    date: "2022-10-12",
    description: "IEEE Day is an annual event that celebrates when engineers worldwide gathered to share their technical ideas so we celebrate with my student branch this day. During this year's IEEE DAY, we had a stand and a Photo Booth with several games related to engineering and problem solving.",
    link: "https://events.vtools.ieee.org/m/336752",
    image: imgIeeeWieInsatParticipationInIeeeDay2022,
  },
  {
    id: "pink-october-2022-2022",
    title: "Pink October 2022",
    category: "Humanitarian",
    date: "2022-10-16",
    endDate: "2022-10-20",
    description: "October is Breast Cancer Awareness Month, an annual campaign to increase awareness of the disease. In honor of this month, we prepared many activities and collaborations. We mainly aimed at collecting donations and making people aware about this topic. We chose two days to set a stand in which we sold homemade food and gadgets to invite people to help us with money by buying them.",
    link: "https://events.vtools.ieee.org/m/336759",
    image: imgPinkOctober20222022,
  },
  {
    id: "film-projection-2022",
    title: "Film Projection",
    category: "Non-technical",
    date: "2022-10-19",
    description: "As part of the breast cancer awareness month activities, we installed a cosy atmosphere for a film projection in the hall of the institute in collaboration with “Ciné-radio” a cultural club in INSAT.",
    link: "https://events.vtools.ieee.org/m/336767",
    image: imgFilmProjection2022,
  },
  {
    id: "debate-about-abortion-2022",
    title: "Debate About Abortion",
    category: "Non-technical",
    date: "2022-11-23",
    description: "Abortion is a very painful topic for women and men who find themselves facing the moral dilemma of whether or not to terminate a pregnancy. It's one of the most polarising moral issues - most people are on one side or the other, very few are undecided. In honor of this cause we hold a debate about this subject on wednesday, November 23rd at 2pm in Samsung Academy.",
    link: "https://events.vtools.ieee.org/m/336807",
    image: imgDebateAboutAbortion2022,
  },
  {
    id: "world-aids-day-awareness-stand-2022",
    title: "World AIDS Day Awareness stand",
    category: "Humanitarian",
    date: "2022-12-01",
    description: "World AIDS Day, designated on 1 December every year since 1988, is an international day dedicated to raising awareness of the AIDS pandemic caused by the spread of HIV infection and mourning those who have died of the disease. In honor of this day, we organized an awareness stand in collaboration with Y-peer Tunisia and ASF in order to raise awareness about the main cause of AIDS.",
    link: "https://events.vtools.ieee.org/m/336765",
    image: imgWorldAidsDayAwarenessStand2022,
  },
  {
    id: "star-program-2022-2022",
    title: "STAR Program 2022",
    category: "Technical",
    date: "2022-12-09",
    description: "Since the STAR program has become a tradition in WIE affinity groups of Tunisia, it is the challenge for this year’s TSYP competition. We prepared a program with various workshops in the themes given by the IEEE WIE TUNISIA. We chose a primary school in tunis to hold the event.",
    link: "https://events.vtools.ieee.org/m/336780",
  },
  {
    id: "junior-engineering-day-2022",
    title: "Junior Engineering Day",
    category: "Technical",
    date: "2022-12-10",
    description: "What can an engineer do? \"What's engineering?\" are questions children are asked from a young age and eventually grapple with in their teens. As they narrow down their career choices, they’ll need the advice and support of their environment. So offering them different workshops and letting them be more familiar with multiple fields is the main goal of our project: JED : Junior Engineering Day.",
    link: "https://events.vtools.ieee.org/m/336773",
    image: imgJuniorEngineeringDay2022,
  },
  {
    id: "shesolves-5-0-2022",
    title: "SheSolves 5.0",
    category: "Technical",
    date: "2022-12-10",
    description: "SheSolves is a competitive programming challenge held exclusively for Tunisian women. It is a collaboration between ACM INSAT Student Chapter and IEEE WIE INSAT Student Affinity Group in an effort to integrate women more in the Tunisian Competitive Programming community. During this competition, teams of 2 or 3 participants will be given a set of problems to solve using C/C++, Java or Python.",
    link: "https://events.vtools.ieee.org/m/336786",
    image: imgShesolves502022,
  },
  {
    id: "integration-day-2023",
    title: "Integration Day",
    category: "Non-technical",
    date: "2023-09-14",
    description: "On Wednesday, September 14, 2023, a significant event took place at INSAT’s lobby. The club's drift team gathered together, along with Board members from various chapters and affinity groups, to promote the club's work and inspire fellow students to join and make a positive impact on their peers and the broader community.",
    link: "https://events.vtools.ieee.org/m/383786",
    image: imgIntegrationDay2023,
  },
  {
    id: "summer-school-6-0-2023",
    title: "Summer School 6.0",
    category: "Technical",
    date: "2023-09-23",
    endDate: "2023-09-24",
    description: "The IEEE INSAT Student Branch hosts an eagerly anticipated annual event known as the Summer School. This unique gathering serves as a dynamic platform for students, regardless of their university affiliation, to come together and engage in a rich learning experience. During this event, each section within the IEEE INSAT Student Branch offers a pair of workshops, setting the stage for an exciting and productive season ahead.",
    link: "https://events.vtools.ieee.org/m/383790",
    image: imgSummerSchool602023,
  },
  {
    id: "design-thinking-workshop-2023",
    title: "Design Thinking Workshop",
    category: "Technical",
    date: "2023-09-23",
    description: "Held on September 23rd, this captivating workshop was facilitated by the exceptionally talented Product Designer, Anas Tradi, who specializes in UI/UX (User Interface/User Experience) design. During this engaging session, participants were provided with a unique opportunity to delve into the world of Design Thinking from various angles and perspectives.",
    link: "https://events.vtools.ieee.org/m/383792",
    image: imgDesignThinkingWorkshop2023,
  },
  {
    id: "pitching-workshop-2023",
    title: "Pitching Workshop",
    category: "Technical",
    date: "2023-09-24",
    description: "Following our Summer School sessions, the WIE (Women in Engineering) Affinity Group organized an enriching pitching workshop, expertly hosted by Wissem Hamzaoui. The workshop's content encompassed a wide range of topics, from crafting compelling narratives to delivering pitches with conviction. Practical exercises and real-world examples were integrated into the workshop, enabling participants to apply their newfound knowledge immediately.",
    link: "https://events.vtools.ieee.org/m/383794",
    image: imgPitchingWorkshop2023,
  },
  {
    id: "video-editing-workshop-2023",
    title: "Video Editing Workshop",
    category: "Technical",
    date: "2023-10-07",
    description: "On October 7th, Aziz Belfaidi spearheaded a dynamic online video editing workshop organized by the WIE Affinity Group chapter. Participants delved into the art of editing for reporting, with Aziz providing expert guidance that illuminated the nuances of visual storytelling. This hands-on session not only enriched skills but also empowered attendees to elevate the effectiveness of their reporting in a digital landscape.",
    link: "https://events.vtools.ieee.org/m/383795",
  },
  {
    id: "in-time-capsule-human-library-2023",
    title: "In Time Capsule : Human Library",
    category: "Non-technical",
    date: "2023-10-11",
    description: "\"In Time Capsule, \" a captivating event held on October 11th in the lobby of INSAT, graciously hosted by the EMBs chapter and WIE Affinity Group of IEEE. This unique human library experience featured esteemed INSAT alumni as speakers, generously sharing their insights and experiences to guide current students in making informed career decisions.",
    link: "https://events.vtools.ieee.org/m/383796",
    image: imgInTimeCapsuleHumanLibrary2023,
  },
  {
    id: "pink-november-stand-2023",
    title: "Pink November Stand",
    category: "Non-technical",
    date: "2023-11-13",
    description: "The Pink November Fundraising Stand, held on 13th november at the insat hall, was a heartwarming event dedicated to supporting children with cancer and raising awareness for breast cancer. Featuring handcrafted bracelets and assorted goodies for sale, the stand successfully raised funds for both causes. Attendees not only enjoyed the vibrant atmosphere but also learned about the impact of cancer on young lives.",
    link: "https://events.vtools.ieee.org/m/383799",
    image: imgPinkNovemberStand2023,
  },
  {
    id: "brave-heart-2023",
    title: "Brave Heart",
    category: "Humanitarian",
    date: "2023-11-27",
    endDate: "2023-11-30",
    description: "\"Stand Brave Heart\" is a three-day charity event held at the INSAT Hall from November 27 to 30. Its mission is to raise funds for children suffering from heart cancer. The collected money will be used to buy gifts and goodies, bringing happiness and hope to these young patients. Following the event, there will be a visit to the children in the hospital, where a day full of activities is planned to uplift their spirits.",
    link: "https://events.vtools.ieee.org/m/391188",
    image: imgBraveHeart2023,
  },
  {
    id: "ieee-wie-star-program-tsyp-11-challenge-workshop-series-2023",
    title: "IEEE WIE STAR Program - TSYP 11 Challenge Workshop Series",
    category: "Non-technical",
    date: "2023-12-14",
    description: "Objective: Empowering young girls in STEM by addressing gender biases and fostering interest in engineering careers. Activities: Robotics Workshop: Overview: INSAT volunteers facilitated hands-on sessions teaching students how to code robots using Arduino cards. Participants gained practical experience in assembling basic components and connecting them with wires.",
    link: "https://events.vtools.ieee.org/m/391195",
    image: imgIeeeWieStarProgramTsyp11ChallengeWorkshopSeries2023,
  },
  {
    id: "junior-enlightenment-day-jed-2024",
    title: "Junior Enlightenment Day (JED)",
    category: "Technical",
    date: "2024-04-21",
    description: "In the heart of rural communities, something special happens each year. It's called Junior Engineering Days, brought to life by the IEEE Women in Engineering (WIE) Affinity Group. This yearly event is all about showing kids in rural schools the cool side of science and technology.",
    link: "https://events.vtools.ieee.org/m/421303",
    image: imgJuniorEnlightenmentDayJed2024,
  },
  {
    id: "wie-act-3-0-info-session-2024",
    title: "WIE ACT 3.0 Info Session",
    category: "Non-technical",
    date: "2024-08-17",
    description: "the IEEE Student Branches from isi sb, EPS, and INSAT held an info session to introduce the upcoming WIE ACT events. The session highlighted details about keynote speakers, workshops, and networking opportunities designed to empower women in engineering.",
    link: "https://events.vtools.ieee.org/m/439251",
    image: imgWieAct30InfoSession2024,
  },
  {
    id: "general-assembly-2024-2024",
    title: "General Assembly 2024",
    category: "Non-technical",
    date: "2024-09-12",
    description: "The WIE General Assembly gathered 50 attendees for an inspiring and interactive session that showcased the vision, achievements, and future initiatives of the WIE affinity group. The event featured well-structured presentations delivered by team members, fostering active engagement and meaningful discussions among the attendees.",
    link: "https://events.vtools.ieee.org/m/449229",
  },
  {
    id: "summer-school-workshop-n1-introduction-to-ai-ml-2024",
    title: "Summer School Workshop n°1: Introduction to AI/ML",
    category: "Technical",
    date: "2024-09-21",
    description: "Trainer: Oumaima Aouadi, Senior Data Consultant at EY and INSAT RT alumna. The workshop kicked off at 9:30 AM and introduced artificial intelligence (AI) and machine learning (ML) to beginners. Oumaima did an excellent job of presenting complex concepts in an accessible way.",
    link: "https://events.vtools.ieee.org/m/500232",
    image: imgSummerSchoolWorkshopN1IntroductionToAiMl2024,
  },
  {
    id: "summer-school-workshop-n2-networking-professional-relationships-2024",
    title: "Summer School Workshop n°2: Networking & Professional Relationships",
    category: "Professional",
    date: "2024-09-21",
    description: "Mentor: Neila Ben Hadj Ali Khosrof, managing partner, professional coach and soft-skills trainer at Nova Consultant. Starting at 11:30 AM, the second workshop equipped participants with practical networking skills and strategies for building professional relationships, with a hands-on approach that engaged the audience from the start.",
    link: "https://events.vtools.ieee.org/m/500234",
    image: imgSummerSchoolWorkshopN2NetworkingProfessionalRelationships2024,
  },
  {
    id: "workshop-detecting-breast-cancer-with-ai-2024",
    title: "Workshop: Detecting Breast Cancer with AI",
    category: "Technical",
    date: "2024-10-02",
    description: "The workshop began at 14:20 with Iheb explaining the basics of breast cancer: its symptoms, its risk factors and its importance in medical research. After the fundamentals, he moved on to how artificial intelligence is used to detect breast cancer, with a short coffee break along the way.",
    link: "https://events.vtools.ieee.org/m/439687",
    image: imgWorkshopDetectingBreastCancerWithAi2024,
  },
  {
    id: "pink-october-donation-stand-for-breast-cancer-research-2024",
    title: "Pink October Donation Stand for Breast Cancer Research",
    category: "Humanitarian",
    date: "2024-10-11",
    description: "The WIE Affinity Group of IEEE INSAT organized a donation stand as part of the Pink October initiative to raise awareness and collect donations for breast cancer research. The stand was set up at 12:00 PM, featuring a variety of merchandise for sale, including bracelets, stickers, necklaces, brownies, and scrunchies. The event attracted a great deal of interest, with many people stopping by to support the cause.",
    link: "https://events.vtools.ieee.org/m/439678",
    image: imgPinkOctoberDonationStandForBreastCancerResearch2024,
  },
  {
    id: "scholarship-info-session-2024",
    title: "Scholarship Info Session",
    category: "Professional",
    date: "2024-10-23",
    description: "The Scholarship Info Session brought together participants for an engaging and informative event designed to guide attendees through the world of scholarships. The session covered various scholarship opportunities, application processes, and strategies for successful applications, ensuring participants left with practical insights and actionable advice.",
    link: "https://events.vtools.ieee.org/m/449233",
    image: imgScholarshipInfoSession2024,
  },
  {
    id: "human-library-2-0-beyond-the-time-capsule-2024",
    title: "Human Library 2.0: Beyond The Time Capsule",
    category: "Professional",
    date: "2024-12-11",
    description: "Human Library 2.0: Beyond the Time Capsule brought together INSAT alumni from various fields to share their career journeys and personal stories. Alumni discussed their experiences with internships, jobs, further studies, and navigating the professional world, offering valuable insights to current students. The event was held in two sessions, each concluded with a Q&A session.",
    link: "https://events.vtools.ieee.org/m/463189",
    image: imgHumanLibrary20BeyondTheTimeCapsule2024,
  },
  {
    id: "skills-fiesta-workshops-and-carnival-thrills-2025",
    title: "Skills Fiesta: Workshops and Carnival Thrills",
    category: "Professional",
    date: "2025-02-01",
    endDate: "2025-02-05",
    description: "Skills Fiesta: Workshops and Carnival Thrills was an event dedicated to helping students develop essential soft skills through practical, interactive workshops. The first session, “Engineer Your Words, ” led by Neila Ben Radj Aali Khosrof, Managing Director and professional coach, took place on Saturday, February 1st.",
    link: "https://events.vtools.ieee.org/m/500477",
    image: imgSkillsFiestaWorkshopsAndCarnivalThrills2025,
  },
  {
    id: "wie-gather-2025-2025",
    title: "WIE Gather 2025",
    category: "Non-technical",
    date: "2025-03-05",
    endDate: "2025-04-16",
    description: "In the spirit of community and solidarity during the holy month of Ramadan, IEEE WIE INSAT Student Branch organized WIE Gather, a warm and inclusive evening gathering. The event brought together around 30 participants, including members from our own student branch and representatives from various IEEE student branches in Tunisia.",
    link: "https://events.vtools.ieee.org/m/481528",
    image: imgWieGather20252025,
  },
  {
    id: "jed-4-0-junior-energy-day-2025",
    title: "JED 4.0: Junior Energy Day",
    category: "Technical",
    date: "2025-05-11",
    description: "This event, organized in collaboration with PESXPELS, is an inspiring initiative led by our club to spark young students’ interest in careers in the energy sector. Through interactive workshops and enriching activities, it offers participants a unique opportunity to explore the many dimensions of this rapidly evolving field.",
    link: "https://events.vtools.ieee.org/m/500242",
    image: imgJed40JuniorEnergyDay2025,
  },
  {
    id: "wie-act-4-0-info-session-2025",
    title: "WIE ACT 4.0 Info Session",
    category: "Non-technical",
    date: "2025-08-25",
    description: "The ambassadors from Esprit SB, ISIMM SB, and INSAT SB came together to present WIE ACT 4.0 through an engaging information session. During the session, they introduced the theme, agenda, and upcoming challenges, and invited participants from the previous edition to share their experiences and insights.",
    link: "https://events.vtools.ieee.org/m/502459",
    image: imgWieAct40InfoSession2025,
  },
  {
    id: "ieee-wie-chapter-insat-general-assembly-2025",
    title: "IEEE WIE Chapter INSAT General Assembly",
    category: "Non-technical",
    date: "2025-09-19",
    description: "The IEEE WIE Chapter INSAT will hold its General Assembly on September 22 to introduce the chapter to new and interested members. The event will present the chapter’s mission of empowering women in engineering and technology, highlight the Executive Committee and their vision for the 2025/2026 mandate, and showcase planned activities such as workshops, talks, and awareness campaigns.",
    link: "https://events.vtools.ieee.org/m/500476",
    image: imgIeeeWieChapterInsatGeneralAssembly2025,
  },
  {
    id: "summer-school-workshop-n1-personal-development-2025",
    title: "Summer School Workshop n°1: Personal Development",
    category: "Non-technical",
    date: "2025-09-27",
    description: "A workshop on personal development, centred on emotional intelligence and personal branding. Interactive activities such as storytelling, sharing points of view and games turned the theory into practical experience, and encouraged teamwork and self-reflection. The day ended with a group photo.",
    link: "https://events.vtools.ieee.org/m/516752",
    image: imgSummerSchoolWorkshopN1PersonalDevelopment2025,
  },
  {
    id: "summer-school-workshop-n2-entrepreneurship-2025",
    title: "Summer School Workshop n°2: Entrepreneurship",
    category: "Non-technical",
    date: "2025-09-28",
    description: "A workshop on entrepreneurship: the key aspects of creating and developing a startup, and the crucial role of invention and innovation along the way. Participants took part in brainstorming sessions, analysed case studies in groups, and practised presenting and defending a business idea through role-play and pitching exercises.",
    link: "https://events.vtools.ieee.org/m/516785",
    image: imgSummerSchoolWorkshopN2Entrepreneurship2025,
  },
  {
    id: "ieee-day-pinktober-2025",
    title: "IEEE Day: PINKTOBER",
    category: "Humanitarian",
    date: "2025-10-07",
    description: "As part of the IEEE Day, the Pinktober event was held as a heartfelt humanitarian initiative dedicated to raising awareness among women about breast cancer, emphasizing the importance of prevention, early detection, and treatment. Organized in collaboration with Rotary Tunis Belvédère, an international organization committed to global goodwill, this event carried a powerful message of hope, strength, and unity in the fight against breast cancer.",
    link: "https://events.vtools.ieee.org/m/506693",
    image: imgIeeeDayPinktober2025,
  },
  {
    id: "ieee-day-swiet-2025",
    title: "IEEE Day: sWIEt",
    category: "Non-technical",
    date: "2025-10-15",
    description: "As part of the IEEE Day celebration, we proudly hosted our very first Coffee Talk, named sWIEt — a warm and inspiring gathering designed to bring our community closer together. The event served as a heartfelt welcome to our new members, offering a cozy space to share stories, exchange ideas, and spark new connections.",
    link: "https://events.vtools.ieee.org/m/508242",
    image: imgIeeeDaySwiet2025,
  },
  {
    id: "workshop-cosmetic-formulation-2025",
    title: "Workshop: Cosmetic Formulation",
    category: "Technical",
    date: "2025-11-19",
    description: "The workshop commenced with Dr. Abir Mansouri, medical doctor, cosmetic formulator, and perfumer, opening the session by presenting The Cosmetic Formulation Workshop. She began by offering participants an in-depth overview of emerging trends in the beauty industry, with a focus on innovation, scientific evidence, and consumer-driven product design.",
    link: "https://events.vtools.ieee.org/m/516798",
    image: imgWorkshopCosmeticFormulation2025,
  },
  {
    id: "swiet-2-2026",
    title: "sWIEt 2",
    category: "Non-technical",
    date: "2026-01-28",
    description: "Our second Coffee Talk, sWIEt, built on the warmth of our first gathering, bringing our community even closer together. This edition created a welcoming space not only to reconnect, but also to deepen conversations, share experiences, and strengthen the bonds that unite us.",
    link: "https://events.vtools.ieee.org/m/553206",
  },
  {
    id: "timeless-exchange-2026",
    title: "Timeless Exchange",
    category: "Non-technical",
    date: "2026-02-04",
    description: "Our event Timeless Exchange was designed as a unique networking opportunity for INSAT students to connect with alumni. It created a meaningful space where students could ask questions, share their concerns about the future, and seek guidance regarding their academic paths and career aspirations. The event unfolded in a warm and welcoming atmosphere. Our guests were warmly received and visibly delighted to return to INSAT.",
    link: "https://events.vtools.ieee.org/m/539047",
    image: imgTimelessExchange2026,
  },
  {
    id: "training-cosmetic-formulation-2026",
    title: "Training: Cosmetic Formulation",
    category: "Technical",
    date: "2026-02-11",
    description: "The cosmetic training began with a brief introduction to the program. Then, our trainer, Dr. Abir, divided the participants into several groups. Each group was assigned a specific cosmetic formulation to develop. At every laboratory bench, we found a detailed guide along with all the necessary materials and equipment. Everyone was enthusiastic, and a friendly yet competitive atmosphere quickly filled the lab.",
    link: "https://events.vtools.ieee.org/m/553215",
  },
  {
    id: "wie-gather-2026-2026",
    title: "WIE Gather 2026",
    category: "Non-technical",
    date: "2026-02-25",
    description: "WIE Gather is an annual event organized during the month of Ramadan, bringing together 30 members of the WIE community for a collective Iftar in a warm and welcoming setting. The event began at 6:00 PM, with food already prepared and ready to be served. Members actively contributed to setting up the tables and arranging the space, reflecting a strong spirit of teamwork and collaboration that truly embodied the essence of Ramadan.",
    link: "https://events.vtools.ieee.org/m/553214",
    image: imgWieGather20262026,
  },
  {
    id: "summer-school-2026-2026",
    title: "Summer School 2026",
    category: "Technical",
    date: "2026-09-26",
    endDate: "2026-09-27",
    description: "Workshop 1: BioCanSat, led by Hedia Smida (09:00–11:00, 12 participants). An introduction to the miniature satellite (BioCanSat) that measures environmental conditions (temperature, humidity, pressure, light, CO2) during its descent, to study how changes in altitude affect living organisms.",
    link: "https://events.vtools.ieee.org/m/592146",
  },
  {
    id: "gen-z-lab",
    title: "Gen-Z Lab: Cosmetics Workshop",
    category: "Technical",
    date: "2026-10-21",
    description: "Gen-Z Lab: Mastering Rheology and Sensory Experiences. A hands-on lab where participants explore advanced rheology principles applied to oils, then use them to formulate a cosmetic product of their own, in small groups and with real lab equipment.",
    link: "https://events.vtools.ieee.org/m/592148",
    start: "14:00",
    end: "18:00",
    location: "INSAT, Tunis",
    supervisor: "Dr. Abir Mansouri",
    supervisorTitle: "Sexologist",
    seats: 40,
    certificate: true,
    topics: ["Oil-to-foam", "Oil-to-milk", "Oil-to-stick", "Oil-to-gel", "Gel-trap technology"],
  },
];

export default events;
