import type { Course } from "../types/Course";

export const mockCourses: Course[] = [
  // Synthetic schedule; period assigned for testing.
  {
    id: "1",
    ects: 2.5,
    code: "CSC_4IG02_TP",
    title: "Interactive Application Development: Desktop, Mobile, Web",
    period: "1",
    category: "Interaction",
    campus: "TP",
    instructor: "Simon Perrault, Daniel Medeiros, Mickael Bouhier",
    schedule: {
      type: "recurring",
      startDate: "2026-09-10",
      endDate: "2026-11-04",
      weeklyMeetings: [
        {
          weekday: 3,
          startTime: "13:30",
          endTime: "15:00",
        },
      ],
      additionalDates: [
        { date: "2026-09-10", startTime: "8:30", endTime: "11:45" },
        { date: "2026-10-21", startTime: "08:30", endTime: "11:45" },
        { date: "2026-11-03", startTime: "13:30", endTime: "17:00" },
      ],
    },
  },
  // Schedule dates/times from catalog.
  {
    id: "2",
    ects: 2.5,
    code: "HSS_4EL42_TP",
    title: "Quant UX - Quantitative analysis of User Experience Data",
    period: "3",
    category: "Interaction",
    campus: "TP",
    instructor: "Panos Mavros",
    schedule: {
      type: "recurring",
      startDate: "2027-02-26",
      endDate: "2027-04-30",
      weeklyMeetings: [
        {
          weekday: 5,
          startTime: "13:30",
          endTime: "16:45",
        },
      ],
      excludeDates: [],
    },
  },
  // Synthetic schedule; period assigned for testing.
  {
    id: "3",
    ects: 2.5,
    code: "HSS_5ID22_TP",
    title: "Making Physical Representations of Data",
    period: "3",
    category: "Interaction",
    campus: "TP",
    instructor: "Nathalie Bressa, Vanessa Peña-Araya",
    schedule: {
      type: "recurring",
      startDate: "2027-01-04",
      endDate: "2027-02-26",
      weeklyMeetings: [
        {
          weekday: 3,
          startTime: "08:30",
          endTime: "11:45",
        },
      ],
      excludeDates: ["2027-01-20"],
    },
  },
  // Synthetic schedule; period assigned for testing.
  {
    id: "4",
    ects: 2.5,
    code: "CSC_4IG07_TP",
    title: "Visualization",
    period: "4",
    category: "Interaction",
    campus: "TP",
    instructor: "James Eagan",
    schedule: {
      type: "recurring",
      startDate: "2027-05-14",
      endDate: "2027-06-25",
      weeklyMeetings: [
        {
          weekday: 5,
          startTime: "08:30",
          endTime: "11:45",
        },
      ],
      additionalDates: [
        {
          date: "2027-06-17",
          startTime: "08:30",
          endTime: "11:45",
        },
      ],
    },
  },
  // Schedule dates/times from catalog.
  {
    id: "5",
    ects: 2.5,
    code: "CSC_5ID02_PS",
    title: "Fundamentals of HCI",
    period: "1",
    category: "Interaction",
    campus: "PS",
    instructor: "Michel Beaudouin-Lafon",
    schedule: {
      type: "recurring",
      startDate: "2026-09-09",
      endDate: "2026-10-21",
      weeklyMeetings: [
        {
          weekday: 3,
          startTime: "13:30",
          endTime: "17:00",
        },
      ],
      excludeDates: [],
    },
  },
  // Schedule dates/times from catalog.
  {
    id: "6",
    ects: 2.5,
    code: "CSC_5ID03_PS",
    title: "Advanced Topics in HCI",
    period: "2",
    category: "Interaction",
    campus: "PS",
    instructor: "Michel Beaudouin-Lafon",
    schedule: {
      type: "recurring",
      startDate: "2026-11-05",
      endDate: "2026-12-17",
      weeklyMeetings: [
        {
          weekday: 4,
          startTime: "13:30",
          endTime: "17:00",
        },
      ],
      excludeDates: [],
    },
  },
  // Schedule dates/times from catalog.
  {
    id: "7",
    ects: 2.5,
    code: "CSC_5ID32_PS",
    title: "Generative Theories of Interaction",
    period: "3",
    category: "Interaction",
    campus: "PS",
    instructor: "Michel Beaudouin-Lafon",
    schedule: {
      type: "recurring",
      startDate: "2027-01-07",
      endDate: "2027-02-25",
      weeklyMeetings: [
        {
          weekday: 4,
          startTime: "09:00",
          endTime: "12:30",
        },
      ],
      excludeDates: [],
    },
  },
  // Schedule dates/times from catalog.
  {
    id: "8",
    ects: 2.5,
    code: "CSC_5ID33_PS",
    title: "Designing Human-Centered AI",
    period: "3",
    category: "Interaction",
    campus: "PS",
    instructor: "Janin Koch",
    schedule: {
      type: "recurring",
      startDate: "2027-01-07",
      endDate: "2027-02-11",
      weeklyMeetings: [
        {
          weekday: 4,
          startTime: "13:30",
          endTime: "17:00",
        },
      ],
      excludeDates: [],
    },
  },
  // Schedule dates/times from catalog.
  {
    id: "9",
    ects: 2.5,
    code: "CSC_5ID17_PS",
    title: "Evaluation of Interactive Systems",
    period: "2",
    category: "Interaction",
    campus: "PS",
    instructor: "TBD",
    schedule: {
      type: "recurring",
      startDate: "2026-11-04",
      endDate: "2026-12-16",
      weeklyMeetings: [
        {
          weekday: 3,
          startTime: "13:30",
          endTime: "17:00",
        },
      ],
      excludeDates: [],
    },
  },
  // Schedule dates/times from catalog.
  {
    id: "10",
    ects: 2.5,
    code: "CSC_5ID34_PS",
    title: "Collaborative Computing",
    period: "3",
    category: "Interaction",
    campus: "PS",
    instructor: "TBD",
    schedule: {
      type: "recurring",
      startDate: "2027-01-06",
      endDate: "2027-02-24",
      weeklyMeetings: [
        {
          weekday: 3,
          startTime: "13:30",
          endTime: "17:00",
        },
      ],
      excludeDates: [],
    },
  },
  // Schedule dates/times from catalog.
  {
    id: "11",
    ects: 2.5,
    code: "CSC_5ID35_PS",
    title: "Motivational and Persuasive Interaction",
    period: "3",
    category: "Interaction",
    campus: "PS",
    instructor: "TBD",
    schedule: {
      type: "recurring",
      startDate: "2027-01-04",
      endDate: "2027-02-22",
      weeklyMeetings: [
        {
          weekday: 1,
          startTime: "13:30",
          endTime: "17:00",
        },
      ],
      excludeDates: [],
    },
  },
  // Synthetic schedule; period assigned for testing.
  {
    id: "12",
    ects: 2.5,
    code: "CSC_4IG05_TP",
    title: "Introduction to Human-Computer Interaction",
    period: "4",
    category: "Interaction",
    campus: "TP",
    instructor: "Daniel Medeiros, Simon Perrault",
    schedule: {
      type: "recurring",
      startDate: "2027-03-01",
      endDate: "2027-04-30",
      weeklyMeetings: [
        {
          weekday: 2,
          startTime: "08:30",
          endTime: "11:45",
        },
        {
          weekday: 4,
          startTime: "13:30",
          endTime: "16:45",
        },
      ],
      excludeDates: ["2027-03-16"],
    },
  },
  // Synthetic schedule; period assigned for testing.
  {
    id: "13",
    ects: 2.5,
    code: "CSC_4IG01_TP",
    title: "Introduction to Computer Graphics",
    period: "1",
    category: "Graphics",
    campus: "TP",
    instructor: "Kiwon Um",
    schedule: {
      type: "recurring",
      startDate: "2026-09-07",
      endDate: "2026-10-23",
      weeklyMeetings: [
        {
          weekday: 3,
          startTime: "13:30",
          endTime: "16:45",
        },
      ],
      excludeDates: [],
    },
  },
  // Synthetic schedule; period assigned for testing.
  {
    id: "14",
    ects: 2.5,
    code: "CSC_51073_EP",
    title: "Image Analysis & Computer Vision",
    period: "2",
    category: "Graphics",
    campus: "EP",
    instructor: "Mathieu Brédif",
    schedule: {
      type: "recurring",
      startDate: "2026-11-02",
      endDate: "2026-12-18",
      weeklyMeetings: [
        {
          weekday: 4,
          startTime: "09:00",
          endTime: "12:30",
        },
      ],
      excludeDates: [],
    },
  },
  // Synthetic schedule; period assigned for testing.
  {
    id: "15",
    ects: 2.5,
    code: "CSC_51074_EP",
    title: "Digital représentation and analysis of shapes",
    period: "3",
    category: "Graphics",
    campus: "EP",
    instructor: "Mathieu Desbrun, Pooran Memari",
    schedule: {
      type: "recurring",
      startDate: "2027-01-04",
      endDate: "2027-02-26",
      weeklyMeetings: [
        {
          weekday: 5,
          startTime: "08:30",
          endTime: "11:45",
        },
      ],
      excludeDates: ["2027-01-22"],
    },
  },
  // Synthetic schedule; period assigned for testing.
  {
    id: "16",
    ects: 2.5,
    code: "CSC_51085_EP",
    title: "Computer Animation",
    period: "4",
    category: "Graphics",
    campus: "EP",
    instructor: "TBD",
    schedule: {
      type: "recurring",
      startDate: "2027-03-01",
      endDate: "2027-04-30",
      weeklyMeetings: [
        {
          weekday: 1,
          startTime: "13:30",
          endTime: "16:45",
        },
        {
          weekday: 3,
          startTime: "13:30",
          endTime: "16:45",
        },
      ],
      excludeDates: [],
    },
  },
  // Synthetic schedule; period assigned for testing.
  {
    id: "17",
    ects: 2.5,
    code: "CSC_52062_EP",
    title: "Computational Geometry",
    period: "1",
    category: "Graphics",
    campus: "EP",
    instructor: "Luca Castelli Aleardi, Pooran Memari",
    schedule: {
      type: "recurring",
      startDate: "2026-09-07",
      endDate: "2026-10-23",
      weeklyMeetings: [
        {
          weekday: 2,
          startTime: "09:00",
          endTime: "12:30",
        },
      ],
      excludeDates: [],
    },
  },
  // Synthetic schedule; period assigned for testing.
  {
    id: "18",
    ects: 2.5,
    code: "CSC_52084_EP",
    title: "Image Synthesis",
    period: "2",
    category: "Graphics",
    campus: "EP",
    instructor: "TBD",
    schedule: {
      type: "recurring",
      startDate: "2026-11-02",
      endDate: "2026-12-18",
      weeklyMeetings: [
        {
          weekday: 3,
          startTime: "08:30",
          endTime: "11:45",
        },
      ],
      excludeDates: ["2026-11-18"],
    },
  },
  // Synthetic schedule; period assigned for testing.
  {
    id: "19",
    ects: 2.5,
    code: "CSC_5IM23_SU",
    title: "Advanced Computer Graphics",
    period: "3",
    category: "Graphics",
    campus: "SU",
    instructor: "Kiwon Um, Amal Dev Parakkat, Jonathan Fabrizio",
    schedule: {
      type: "recurring",
      startDate: "2027-01-04",
      endDate: "2027-02-26",
      weeklyMeetings: [
        {
          weekday: 4,
          startTime: "13:30",
          endTime: "16:45",
        },
      ],
      excludeDates: [],
    },
  },
  // Schedule dates/times from catalog.
  {
    id: "20",
    ects: 2.5,
    code: "CSC_4IG03_TP",
    title: "Fundamentals of Computer Graphics",
    period: "2",
    category: "Graphics",
    campus: "TP",
    instructor: "Amal Dev Parakkat, Kiwon Um",
    schedule: {
      type: "recurring",
      startDate: "2026-11-23",
      endDate: "2027-02-03",
      weeklyMeetings: [
        {
          weekday: 1,
          startTime: "08:30",
          endTime: "11:45",
        },
        {
          weekday: 3,
          startTime: "13:30",
          endTime: "16:45",
        },
      ],
      excludeDates: [],
    },
  },
  // Synthetic schedule; period assigned for testing.
  {
    id: "21",
    ects: 2.5,
    code: "HSS_5ID30_TP",
    title: "Critical UX",
    period: "1",
    category: "Design",
    campus: "TP",
    instructor: "Panos Mavros",
    schedule: {
      type: "specific",
      meetings: [
        {
          date: "2026-01-21",
          startTime: "09:00",
          endTime: "17:00",
        },
        {
          date: "2026-01-26",
          startTime: "09:00",
          endTime: "17:00",
        },
        {
          date: "2026-02-04",
          startTime: "09:00",
          endTime: "17:00",
        },
        {
          date: "2026-02-11",
          startTime: "09:00",
          endTime: "17:00",
        },
        {
          date: "2026-02-18",
          startTime: "09:00",
          endTime: "17:00",
        },
        {
          date: "2026-03-11",
          startTime: "09:00",
          endTime: "17:00",
        },
        {
          date: "2026-03-18",
          startTime: "09:00",
          endTime: "17:00",
        },
        {
          date: "2026-03-25",
          startTime: "09:00",
          endTime: "17:00",
        },
      ],
    },
  },
  // Schedule dates/times from catalog.
  {
    id: "22",
    ects: 2.5,
    code: "HSS_5DE14_TP",
    title:
      "Workshop Visualization of the Futures ( Workshop Research Design + Informatics)",
    period: "2",
    category: "Design",
    campus: "TP",
    instructor: "Pauline Gourlet, Nathalie Bressa",
    schedule: {
      type: "specific",
      meetings: [
        {
          date: "2027-01-04",
          startTime: "09:00",
          endTime: "18:00",
        },
        {
          date: "2027-01-05",
          startTime: "09:00",
          endTime: "18:00",
        },
        {
          date: "2027-01-06",
          startTime: "09:00",
          endTime: "18:00",
        },
        {
          date: "2027-01-07",
          startTime: "09:00",
          endTime: "18:00",
        },
        {
          date: "2027-01-08",
          startTime: "09:00",
          endTime: "18:00",
        },
      ],
    },
  },
  // Schedule dates/times from catalog; period inferred.
  {
    id: "23",
    ects: 2.5,
    code: "IME_6IE02_TP",
    title: "UX Design Sprint",
    period: "2",
    category: "Design",
    campus: "TP",
    instructor: "Simon Perrault, Eléanore Genest",
    schedule: {
      type: "specific",
      meetings: [
        {
          date: "2026-11-16",
          startTime: "08:30",
          endTime: "17:00",
        },
        {
          date: "2026-11-17",
          startTime: "08:30",
          endTime: "17:00",
        },
        {
          date: "2026-11-18",
          startTime: "08:30",
          endTime: "17:00",
        },
        {
          date: "2026-11-19",
          startTime: "08:30",
          endTime: "17:00",
        },
        {
          date: "2026-11-20",
          startTime: "08:30",
          endTime: "17:00",
        },
      ],
    },
  },
  // Synthetic schedule; period assigned for testing.
  {
    id: "24",
    ects: 2.5,
    code: "CSC_5IG01_TP",
    title: "Human-Computer Interaction for Mixed Reality",
    period: "4",
    category: "Mixed Reality",
    campus: "TP",
    instructor: "Daniel Medeiros",
    schedule: {
      type: "recurring",
      startDate: "2027-03-01",
      endDate: "2027-04-30",
      weeklyMeetings: [
        {
          weekday: 4,
          startTime: "08:30",
          endTime: "11:45",
        },
        {
          weekday: 1,
          startTime: "13:30",
          endTime: "16:45",
        },
      ],
      excludeDates: ["2027-03-18"],
    },
  },
  // Synthetic schedule; period assigned for testing.
  {
    id: "25",
    ects: 2.5,
    code: "CSC_51054_EP",
    title: "Machine and Deep Learning",
    period: "1",
    category: "Multimodal/Robotics/Learning",
    campus: "EP",
    instructor: "Michalis Vazirgiannis, Johannes Lutzeyer",
    schedule: {
      type: "recurring",
      startDate: "2026-09-07",
      endDate: "2026-10-23",
      weeklyMeetings: [
        {
          weekday: 5,
          startTime: "13:30",
          endTime: "16:45",
        },
      ],
      excludeDates: [],
    },
  },
  // Synthetic schedule; period assigned for testing.
  {
    id: "26",
    ects: 2.5,
    code: "CSC_52081_EP",
    title: "Reinforcement Learning and Autonomous Agents",
    period: "2",
    category: "Multimodal/Robotics/Learning",
    campus: "EP",
    instructor: "Jesse Read",
    schedule: {
      type: "recurring",
      startDate: "2026-11-02",
      endDate: "2026-12-18",
      weeklyMeetings: [
        {
          weekday: 1,
          startTime: "09:00",
          endTime: "12:30",
        },
      ],
      excludeDates: [],
    },
  },
  // Synthetic schedule; period assigned for testing.
  {
    id: "27",
    ects: 2.5,
    code: "CSC_5IA05_TA",
    title: "Learning for Robotics",
    period: "3",
    category: "Multimodal/Robotics/Learning",
    campus: "TA",
    instructor: "Mai Nguyen",
    schedule: {
      type: "recurring",
      startDate: "2027-01-04",
      endDate: "2027-02-26",
      weeklyMeetings: [
        {
          weekday: 2,
          startTime: "08:30",
          endTime: "11:45",
        },
      ],
      excludeDates: ["2027-01-19"],
    },
  },
  // Synthetic schedule; period from catalog.
  {
    id: "28",
    ects: 2.5,
    code: "CSC_4EL10_TP-EN",
    title: "Web Development",
    period: "4",
    category: "Programming",
    campus: "TP",
    instructor: "James Eagan",
    schedule: {
      type: "recurring",
      startDate: "2027-03-01",
      endDate: "2027-04-30",
      weeklyMeetings: [
        {
          weekday: 3,
          startTime: "13:30",
          endTime: "16:45",
        },
        {
          weekday: 5,
          startTime: "13:30",
          endTime: "16:45",
        },
      ],
      excludeDates: [],
    },
  },
  // Synthetic schedule; period from catalog.
  {
    id: "29",
    ects: 2.5,
    code: "CSC_4EL10_TP-FR",
    title: "Web Development",
    period: "2",
    category: "Programming",
    campus: "TP",
    instructor: "James Eagan",
    schedule: {
      type: "recurring",
      startDate: "2026-11-02",
      endDate: "2026-12-18",
      weeklyMeetings: [
        {
          weekday: 4,
          startTime: "09:00",
          endTime: "12:30",
        },
      ],
      excludeDates: [],
    },
  },
  // Schedule dates/times from catalog.
  {
    id: "30",
    ects: 2.5,
    code: "CSC_4EL11_TP-EN",
    title: "Programming paradigms: theory and practice",
    period: "2",
    category: "Programming",
    campus: "TP",
    instructor: "Daniel Medeiros",
    schedule: {
      type: "recurring",
      startDate: "2026-11-24",
      endDate: "2027-02-02",
      weeklyMeetings: [
        {
          weekday: 2,
          startTime: "13:30",
          endTime: "16:45",
        },
      ],
      excludeDates: [],
    },
  },
  // Schedule dates/times from catalog.
  {
    id: "31",
    ects: 2.5,
    code: "CSC_4EL11_TP-FR",
    title: "Paradigmes de programmation : théorie et pratique",
    period: "2",
    category: "Programming",
    campus: "TP",
    instructor: "Simon Perrault",
    schedule: {
      type: "recurring",
      startDate: "2026-11-27",
      endDate: "2027-02-12",
      weeklyMeetings: [
        {
          weekday: 5,
          startTime: "08:30",
          endTime: "11:45",
        },
      ],
      excludeDates: [],
    },
  },
  // Synthetic schedule; period assigned for testing.
  {
    id: "32",
    ects: 2.5,
    code: "TP-MN912",
    title: "Audio-Visual Transport",
    period: "4",
    category: "Programming",
    campus: "TP",
    instructor: "Jean Le Feuvre",
    schedule: {
      type: "recurring",
      startDate: "2027-03-01",
      endDate: "2027-04-30",
      weeklyMeetings: [
        {
          weekday: 2,
          startTime: "09:00",
          endTime: "12:30",
        },
        {
          weekday: 4,
          startTime: "13:30",
          endTime: "16:45",
        },
      ],
      excludeDates: [],
    },
  },
  // Synthetic schedule; period assigned for testing.
  {
    id: "33",
    ects: 2.5,
    code: "CSC_5ID08_TP",
    title: "Advanced Programming of Interactive Systems",
    period: "1",
    category: "Programming",
    campus: "TP",
    instructor: "James Eagan",
    schedule: {
      type: "recurring",
      startDate: "2026-09-07",
      endDate: "2026-10-23",
      weeklyMeetings: [
        {
          weekday: 3,
          startTime: "08:30",
          endTime: "11:45",
        },
      ],
      excludeDates: ["2026-09-23"],
    },
  },
  // Synthetic schedule; period assigned for testing.
  {
    id: "34",
    ects: 2.5,
    code: "CSC_4IG08_TP",
    title: "HCI/Graphics Project Seminar",
    period: "2",
    category: "Project",
    campus: "TP",
    instructor: "Simon Perrault, Kiwon Um",
    schedule: {
      type: "recurring",
      startDate: "2026-11-02",
      endDate: "2026-12-18",
      weeklyMeetings: [
        {
          weekday: 4,
          startTime: "13:30",
          endTime: "16:45",
        },
      ],
      excludeDates: [],
    },
  },
  // Synthetic schedule; period assigned for testing.
  {
    id: "35",
    ects: 2.5,
    code: "PRJ_4ID22_TP",
    title: "Guided Research Project",
    period: "2",
    category: "Project",
    campus: "TP",
    instructor: "Amal Dev Parakkat",
    schedule: {
      type: "recurring",
      startDate: "2026-11-02",
      endDate: "2026-12-18",
      weeklyMeetings: [
        {
          weekday: 5,
          startTime: "09:00",
          endTime: "12:30",
        },
      ],
      excludeDates: [],
    },
  },
  // Synthetic schedule; period assigned for testing.
  {
    id: "36",
    ects: 2.5,
    code: "PRJ_4ID23_TP",
    title: "Guided Research Project",
    period: "2",
    category: "Project",
    campus: "TP",
    instructor: "Amal Dev Parakkat",
    schedule: {
      type: "recurring",
      startDate: "2026-11-02",
      endDate: "2026-12-18",
      weeklyMeetings: [
        {
          weekday: 1,
          startTime: "08:30",
          endTime: "11:45",
        },
        {
          weekday: 3,
          startTime: "13:30",
          endTime: "16:45",
        },
      ],
      excludeDates: ["2026-11-16"],
    },
  },
];
