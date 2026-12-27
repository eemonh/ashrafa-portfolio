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
  roleTitle: 'Graphic & Motion Designer',
  tagline: 'Visualizer · Motion Graphics · Video Editing',
  statusText: 'Available for freelance & studio roles',
  location: 'Dhaka, Bangladesh · Remote Worldwide',
  leadCopy:
    'Turning brand briefs into sharp visual stories, kinetic motion pieces, and commercial edits built to hold attention from frame one.',
  aboutSummary:
    'I bridge art direction, motion graphics, and commercial video editing—building narratives that move smoothly from initial storyboard to final grade. Alongside core Adobe workflows, I integrate AI-assisted concepting to iterate faster and push visual experimentation.',
  aboutHighlights: [
    'Story-first pacing across commercial ads, vertical reels, and explainer animations',
    'Hands-on from concept, storyboarding, and visual direction through final sound-synced cut',
    'Modern hybrid pipeline blending Adobe Creative Cloud with AI-assisted visual exploration',
  ],
  email: 'jamanashrafa@gmail.com',
  phoneDisplay: '+880 1616-292693',
  phoneHref: 'tel:+8801616292693',
  whatsappUrl: 'https://wa.link/az7zhf',
  // Drop ashrafa-jaman-cv.pdf into public/cv/ and set cvUrl to '/cv/ashrafa-jaman-cv.pdf'
  cvUrl: null as string | null,
  socialLinks: [] as { label: string; href: string }[],
  skillPillars: [
    {
      index: '01',
      title: 'Creative & Visual Direction',
      items: [
        'Visualizing & Art Direction',
        'Visual Storytelling',
        'Storyboarding & Framing',
        'Graphic & Campaign Design',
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
      title: 'AI Creative Workflow',
      items: [
        'AI Image Generation',
        'AI Video Generation',
        'Rapid Concept Prototyping',
        'Mixed-Media Experimentation',
      ],
    },
    {
      index: '04',
      title: 'Formats & Deliverables',
      items: [
        '16:9 Brand & YouTube Cuts',
        '9:16 Reels, Shorts & Ads',
        '1:1 Product & Social Loops',
        '2D Collage & Map Explainers',
      ],
    },
  ] satisfies SkillPillar[],
  tools: [
    { code: 'Ae', name: 'After Effects', role: 'Motion & VFX' },
    { code: 'Pr', name: 'Premiere Pro', role: 'Editing & Pacing' },
    { code: 'Ps', name: 'Photoshop', role: 'Compositing' },
    { code: 'Ai', name: 'Illustrator', role: 'Vector Assets' },
    { code: 'Cc', name: 'CapCut', role: 'Social Turnaround' },
    { code: 'Cv', name: 'Canva', role: 'Brand Systems' },
  ] satisfies ToolItem[],
};
