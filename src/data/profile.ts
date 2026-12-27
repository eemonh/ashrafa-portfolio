export interface SkillPillar {
  index: string;
  title: string;
  items: string[];
}

export interface ToolItem {
  code: string;
  name: string;
  role: string;
}

export const profile = {
  name: 'Ashrafa Jaman',
  shortMark: 'A. Jaman',
  firstName: 'Ashrafa',
  lastName: 'Jaman',
  roleTitle: 'Motion Designer & Video Editor',
  tagline: 'Motion Graphics · Video Editing · Visual Storytelling',
  statusText: 'Available for freelance & studio roles',
  location: 'Dhaka, Bangladesh · Remote Worldwide',
  leadCopy:
    'Turning briefs into motion graphics, commercial spots, and tightly paced edits — with deliberate framing, clear typography, and rhythm that carries from first frame to final cut.',
  aboutSummary:
    'I work across motion graphics, commercial video, and editorial editing, taking ideas from storyboard and key visuals through animation, grade, and final cut. I care about rhythm, legibility, and clean handoff at every stage.',
  aboutHighlights: [
    'Story-first pacing across commercial ads, vertical reels, and explainer animations',
    'Hands-on from concept and storyboarding through final sound-synced cut',
    'Fluent across After Effects, Premiere Pro, Photoshop, and Illustrator',
  ],
  email: 'jamanashrafa@gmail.com',
  phoneDisplay: '+880 1616-292693',
  phoneHref: 'tel:+8801616292693',
  whatsappUrl: 'https://wa.link/az7zhf',
  cvUrl: '/ashrafa cv.pdf',
  skillPillars: [
    {
      index: '01',
      title: 'Creative & Visual Direction',
      items: [
        'Visual Direction',
        'Visual Storytelling',
        'Storyboarding & Framing',
        'Campaign Concepts',
      ],
    },
    {
      index: '02',
      title: 'Motion & Video',
      items: [
        'Motion Graphics & Animation',
        'Commercial & Promo Films',
        'Creative Video Editing',
        'Social-First Vertical Reels',
      ],
    },
    {
      index: '03',
      title: 'Motion Craft',
      items: [
        'Kinetic Typography',
        '2D Cutout & Collage',
        'Map & Explainer Animation',
        'Title & Bumper Design',
      ],
    },
    {
      index: '04',
      title: 'Formats & Deliverables',
      items: [
        '16:9 Brand & YouTube Cuts',
        '9:16 Reels, Shorts & Ads',
        '1:1 Product & Social Loops',
        'Caption-Led Vertical Edits',
      ],
    },
  ] satisfies SkillPillar[],
  tools: [
    { code: 'Ae', name: 'After Effects', role: 'Motion & VFX' },
    { code: 'Pr', name: 'Premiere Pro', role: 'Editing & Pacing' },
    { code: 'Ps', name: 'Photoshop', role: 'Compositing' },
    { code: 'Ai', name: 'Illustrator', role: 'Vector Assets' },
    { code: 'Cc', name: 'CapCut', role: 'Social Turnaround' },
    { code: 'Cv', name: 'Canva', role: 'Template & Social Cuts' },
  ] satisfies ToolItem[],
};
