import {
  Award,
  Calendar,
  Cpu,
  Users,
  type LucideIcon,
} from "lucide-react";

import awardCeremonyImg from "@/assets/gtc-1.jpg";
import presentationImg from "@/assets/gtc-session.jpg";
import committeeImg from "@/assets/gtc-com.jpg";
import networkingImg from "@/assets/gtc-com1.jpg";
import posterImg2027 from "@/assets/Poster.jpg";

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
  reviewNote?: string;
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
      "Official promotional assets for DMCE-GTC 2027. Session photos, panel highlights, and Best Paper Award winners will be published after the conference concludes.",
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
        reviewNote: "Confirm dates (18–19 Mar) & fix typos on poster",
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
        src: presentationImg,
        title: "Inaugural & Keynote Session",
        category: "Sessions",
        description:
          "Academic and industry leaders addressing participants during the DMCE-GTC 2026 conference proceedings.",
        icon: Cpu,
      },
      {
        id: 202603,
        src: committeeImg,
        title: "Organizing Committee & Guests",
        category: "Community",
        description:
          "Faculty coordinators, invited dignitaries, and student volunteers gathered on stage during DMCE-GTC 2026.",
        icon: Users,
      },
      {
        id: 202604,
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

