import {
  Award,
  Calendar,
  Cpu,
  Medal,
  Mic2,
  Presentation,
  Users,
  type LucideIcon,
} from "lucide-react";

import awardCeremonyImg from "@/assets/gtc-1.webp";
import presentationImg from "@/assets/gtc-session.webp";
import committeeImg from "@/assets/gtc-com.webp";
import networkingImg from "@/assets/gtc-com1.webp";
import facultyStageImg from "@/assets/gtc_fac.webp";
import facultyGroupImg from "@/assets/gtc-faculty2.webp";
import trackDiscussionImg from "@/assets/PHOTO-2026-05-06-09-09-19.webp";
import medalCeremonyImg from "@/assets/PHOTO-2026-05-06-09-09-19(3).webp";
import valedictoryImg from "@/assets/PHOTO-2026-05-06-09-09-19(5).webp";
import chiefGuestMementoImg from "@/assets/PHOTO-2026-05-06-09-09-19(6).webp";
import labEvaluationImg from "@/assets/PHOTO-2026-05-06-09-09-19(9).webp";
import posterImg2027 from "@/assets/Poster.webp";

export type EditionYear = "2027" | "2026";

export interface Achiever {
  rank: "Winner" | "1st Runner Up" | "2nd Runner Up";
  name: string;
  paperId: string;
  paperTitle: string;
  affiliation: string;
}

export interface AchieverGroup {
  badge: string;
  title: string;
  accent: "primary" | "secondary";
  achievers: Achiever[];
}

export interface GalleryItem {
  id: number;
  src: string;
  title: string;
  category: string;
  description: string;
  icon: LucideIcon;
  featured?: boolean;
}

export interface EditionGalleryData {
  year: EditionYear;
  label: string;
  subtitle: string;
  status: "Upcoming" | "Archive";
  summary: string;
  achieverTitle: string;
  achieverSubtitle: string;
  achieverGroups: AchieverGroup[];
  items: GalleryItem[];
}

export const galleryByYear: Record<EditionYear, EditionGalleryData> = {
  "2027": {
    year: "2027",
    label: "GTC 2027",
    subtitle: "Current Edition",
    status: "Upcoming",
    summary:
      "Official promotional assets for DMCE-GTC 2027 (18–19 March 2027). Session highlights and Best Paper Award winners will be published after the conference concludes.",
    achieverTitle: "GTC 2027 Achievers",
    achieverSubtitle:
      "Best Paper Award winners for the Main Track will be announced after the conference.",
    achieverGroups: [],
    items: [
      {
        id: 202701,
        src: posterImg2027,
        title: "DMCE-GTC 2027 Official Poster",
        category: "Event",
        description:
          "Official promotional poster for DMCE-GTC 2027 outlining the merged Computer & Electronics track and organizing committee.",
        icon: Calendar,
        featured: true,
      },
    ],
  },
  "2026": {
    year: "2026",
    label: "GTC 2026",
    subtitle: "Archive Edition",
    status: "Archive",
    summary:
      "Preserved archive of DMCE-GTC 2026 (28–29 April 2026), including Best Paper Award winners across both historical tracks and event photography.",
    achieverTitle: "GTC 2026 Achievers",
    achieverSubtitle:
      "Honoring the Winners and Runner-Ups of DMCE-GTC 2026 Best Paper Awards",
    achieverGroups: [
      {
        badge: "Track 01 (2026)",
        title: "Recent Trends in Computer Engineering",
        accent: "primary",
        achievers: [
          {
            rank: "Winner",
            name: "Rohan Tavade, Aditya Thanage, Riya Tiwari, Sanjana Saw, Dr. Bandu Meshram",
            paperId: "Paper ID: P99",
            paperTitle: '"Image Deepfake Detection Framework"',
            affiliation: "Datta Meghe College of Engineering",
          },
          {
            rank: "1st Runner Up",
            name: "Atharva Khond",
            paperId: "Paper ID: P45",
            paperTitle:
              '"A Heterogeneous Ensemble Framework for Predicting Multi-Factor College Admission Cutoffs"',
            affiliation: "Datta Meghe College of Engineering",
          },
        ],
      },
      {
        badge: "Track 02 (2026)",
        title: "Recent Trends in Electronics Engineering",
        accent: "secondary",
        achievers: [
          {
            rank: "Winner",
            name: "Jayesh Raut",
            paperId: "Paper ID: P72",
            paperTitle:
              '"Stake-Aware Learning with False Alarm Reduction: A Modular Framework for Risk-Sensitive Prediction"',
            affiliation: "A.C. Patil College of Engineering, Kharghar",
          },
          {
            rank: "1st Runner Up",
            name: "Tanisha Pakki",
            paperId: "Paper ID: P4",
            paperTitle: '"AI-Powered Legal Aid Chatbot for Women Safety"',
            affiliation: "Pillai College of Engineering",
          },
        ],
      },
    ],
    items: [
      {
        id: 202601,
        src: awardCeremonyImg,
        title: "GTC 2026 Award Ceremony",
        category: "Awards",
        description:
          "Winners and runner-ups receiving certificates and gold/silver medals from eminent guests on stage at DMCE-GTC 2026.",
        icon: Award,
        featured: true,
      },
      {
        id: 202602,
        src: chiefGuestMementoImg,
        title: "Felicitation of Chief Guest",
        category: "Awards",
        description:
          "Dr. Suresh Shan (Chairperson, CSI) receiving a memento of appreciation from Dr. D. J. Pete and Dr. C. M. Raut.",
        icon: Award,
      },
      {
        id: 202603,
        src: medalCeremonyImg,
        title: "Medal & Certificate Presentation",
        category: "Awards",
        description:
          "Dignitaries presenting medals and certificates of appreciation during the DMCE-GTC 2026 valedictory ceremony.",
        icon: Medal,
      },
      {
        id: 202604,
        src: valedictoryImg,
        title: "Valedictory & Closing Address",
        category: "Sessions",
        description:
          "Dignitaries addressing and applauding participants on the DMCE-GTC 2026 stage during the closing ceremony.",
        icon: Mic2,
      },
      {
        id: 202605,
        src: presentationImg,
        title: "Inaugural & Keynote Session",
        category: "Sessions",
        description:
          "Academic and industry leaders seated on the dais during the opening session of DMCE-GTC 2026.",
        icon: Cpu,
      },
      {
        id: 202606,
        src: trackDiscussionImg,
        title: "Technical Track Interaction",
        category: "Sessions",
        description:
          "Invited guest engaging with faculty and student researchers during a DMCE-GTC 2026 technical track session.",
        icon: Presentation,
      },
      {
        id: 202607,
        src: labEvaluationImg,
        title: "Paper Evaluation & Lab Session",
        category: "Sessions",
        description:
          "Invited reviewers and faculty evaluating research presentations inside the Computer Engineering laboratory.",
        icon: Presentation,
      },
      {
        id: 202608,
        src: facultyStageImg,
        title: "Faculty & Dignitaries on Stage",
        category: "Community",
        description:
          "Organizing faculty members and invited guests posing together at the DMCE-GTC 2026 stage display.",
        icon: Users,
      },
      {
        id: 202609,
        src: facultyGroupImg,
        title: "Department Faculty Group Photo",
        category: "Community",
        description:
          "Faculty members of the Department of Computer Engineering with conference guests at DMCE-GTC 2026.",
        icon: Users,
      },
      {
        id: 202610,
        src: committeeImg,
        title: "Organizing Committee & Student Team",
        category: "Community",
        description:
          "Faculty coordinators, invited dignitaries, and student volunteers gathered on stage during DMCE-GTC 2026.",
        icon: Users,
      },
      {
        id: 202611,
        src: networkingImg,
        title: "DMCE-GTC 2026 Group Photo",
        category: "Community",
        description:
          "Faculty members, awardees, and the CSI student branch celebrating the successful completion of DMCE-GTC 2026.",
        icon: Users,
      },
    ],
  },
};

export const editionOrder: EditionYear[] = ["2027", "2026"];
