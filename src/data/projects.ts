export type ProjectCategory = 'commercial' | 'editing' | 'motion' | 'graphic';

export interface ProjectItem {
  id: string;
  frame: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  width: number;
  height: number;
  durationSec: number;
  aspect: 'landscape' | 'square' | 'portrait';
  featured: boolean;
  heroPeek?: boolean;
  role: string;
  tools: string[];
  brief: string;
  videoFile: string;
  posterFile: string;
  /** Sampled dominant color from poster frame for ambient cinema glow */
  accentColor: string;
  /** CSS grid span hints for featured editorial bento layout (desktop) */
  spanCols?: 'wide' | 'medium' | 'tall' | 'square';
}

export const mediaBaseUrl = (import.meta.env.PUBLIC_MEDIA_BASE_URL || '').replace(/\/+$/, '');

export function getVideoUrl(videoFile: string): string {
  return mediaBaseUrl ? `${mediaBaseUrl}/videos/${videoFile}` : `/videos/${videoFile}`;
}

export function getPreviewUrl(id: string): string {
  return mediaBaseUrl ? `${mediaBaseUrl}/previews/${id}.webm` : `/previews/${id}.webm`;
}

export function getPreviewStartSec(id: string): number {
  if (id === 'motion-07') return 0;
  if (id === 'commercial-05') return 1.02;
  return 1.5;
}

export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function formatAspectLabel(w: number, h: number): string {
  const r = w / h;
  if (r > 1.35) return '16:9';
  if (r < 0.8) return '9:16';
  return '1:1';
}

export const categoryTabs: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'editing', label: 'Video Editing' },
  { id: 'motion', label: 'Motion & Animation' },
  { id: 'graphic', label: 'Graphic & Branding' },
];

export const projects: ProjectItem[] = [
  // ── FEATURED CURATED REELS (10 sharpest, most visually distinct works) ──
  {
    id: 'editing-02',
    frame: '01',
    title: 'Riverboat Journey',
    subtitle: 'Atmospheric travel & documentary edit',
    category: 'editing',
    categoryLabel: 'Video Editing',
    width: 892,
    height: 502,
    durationSec: 67.88,
    aspect: 'landscape',
    featured: true,
    heroPeek: true,
    spanCols: 'wide',
    role: 'Lead Video Editor & Color Flow',
    tools: ['Premiere Pro', 'After Effects'],
    brief:
      'Long-form aerial and waterside montage paced around natural rhythm, clean transitions, and balanced dusk exposure to capture river life in motion.',
    videoFile: 'editing-02.mp4',
    posterFile: '/posters/editing-02.jpg',
    accentColor: '#2d5169',
  },
  {
    id: 'commercial-01',
    frame: '02',
    title: 'Sharadiya Festive Campaign',
    subtitle: 'Cosmetics social launch motion ad',
    category: 'commercial',
    categoryLabel: 'Commercial',
    width: 1080,
    height: 1080,
    durationSec: 13.61,
    aspect: 'square',
    featured: true,
    heroPeek: true,
    spanCols: 'square',
    role: 'Motion Designer & Art Direction',
    tools: ['After Effects', 'Photoshop', 'Illustrator'],
    brief:
      'High-energy 1:1 festive retail promo highlighting product bundles with vivid campaign framing, crisp typography, and immediate scroll-stopping contrast.',
    videoFile: 'commercial-01.mp4',
    posterFile: '/posters/commercial-01.jpg',
    accentColor: '#e80051',
  },
  {
    id: 'commercial-05',
    frame: '03',
    title: 'Sonar Bite Macro Spot',
    subtitle: 'Warm golden product film',
    category: 'commercial',
    categoryLabel: 'Commercial',
    width: 960,
    height: 540,
    durationSec: 9.17,
    aspect: 'landscape',
    featured: true,
    heroPeek: true,
    spanCols: 'wide',
    role: 'Visualizer & Motion Editor',
    tools: ['After Effects', 'Premiere Pro'],
    brief:
      'Punchy nine-second food commercial pairing warm amber texture shots with kinetic brand lockups engineered for quick-retention social feeds.',
    videoFile: 'commercial-05.mp4',
    posterFile: '/posters/commercial-05.jpg',
    accentColor: '#a46c29',
  },
  {
    id: 'motion-01',
    frame: '04',
    title: 'Classified Dossier Sequence',
    subtitle: 'Documentary paper-cut collage motion',
    category: 'motion',
    categoryLabel: 'Motion & Animation',
    width: 480,
    height: 270,
    durationSec: 14.53,
    aspect: 'landscape',
    featured: true,
    spanCols: 'medium',
    role: 'Motion Graphics Designer',
    tools: ['After Effects', 'Photoshop'],
    brief:
      'Editorial true-crime/explainer bumper animating tactile paper clips, polaroids, redactions, and ink stamps in a crisp documentary style.',
    videoFile: 'motion-01.mp4',
    posterFile: '/posters/motion-01.jpg',
    accentColor: '#bbb4a2',
  },
  {
    id: 'editing-03',
    frame: '05',
    title: 'Level Seven Vertical Cut',
    subtitle: 'Kinetic-caption talking-head reel',
    category: 'editing',
    categoryLabel: 'Video Editing',
    width: 540,
    height: 960,
    durationSec: 55.6,
    aspect: 'portrait',
    featured: true,
    spanCols: 'tall',
    role: 'Short-Form Video Editor',
    tools: ['Premiere Pro', 'CapCut'],
    brief:
      'Retention-focused 9:16 editorial reel with synchronized animated captions, framed b-roll inserts, and crisp audio pacing for mobile feeds.',
    videoFile: 'editing-03.mp4',
    posterFile: '/posters/editing-03.jpg',
    accentColor: '#c7804a',
  },
  {
    id: 'motion-02',
    frame: '06',
    title: 'Pacific Northwest Route Map',
    subtitle: 'Animated cartographic journey explainer',
    category: 'motion',
    categoryLabel: 'Motion & Animation',
    width: 480,
    height: 270,
    durationSec: 44.56,
    aspect: 'landscape',
    featured: true,
    spanCols: 'medium',
    role: 'Motion Designer',
    tools: ['After Effects', 'Illustrator'],
    brief:
      'Custom map path animation tracing travel between British Columbia and Washington with dashed route reveals, pin drops, and illustrated vehicle motion.',
    videoFile: 'motion-02.mp4',
    posterFile: '/posters/motion-02.jpg',
    accentColor: '#c0806c',
  },
  {
    id: 'motion-07',
    frame: '07',
    title: 'Sunlit Underwater Study',
    subtitle: 'Illustrated 2D creature loop',
    category: 'motion',
    categoryLabel: 'Motion & Animation',
    width: 480,
    height: 270,
    durationSec: 4.67,
    aspect: 'landscape',
    featured: true,
    spanCols: 'medium',
    role: '2D Animator & Illustrator',
    tools: ['After Effects', 'Illustrator'],
    brief:
      'Stylized short loop combining volumetric water shafts, organic swaying flora, and layered character swimming motion.',
    videoFile: 'motion-07.mp4',
    posterFile: '/posters/motion-07.jpg',
    accentColor: '#cac17a',
  },
  {
    id: 'motion-10',
    frame: '08',
    title: 'Night Hallway Narrative',
    subtitle: 'Illustrated horror story sequence',
    category: 'motion',
    categoryLabel: 'Motion & Animation',
    width: 480,
    height: 270,
    durationSec: 8.17,
    aspect: 'landscape',
    featured: true,
    spanCols: 'medium',
    role: 'Visual Storyteller & Animator',
    tools: ['After Effects', 'Photoshop'],
    brief:
      'Dramatic illustrated motion vignette built with atmospheric lighting shifts, character expression timing, and layered depth parallax.',
    videoFile: 'motion-10.mp4',
    posterFile: '/posters/motion-10.jpg',
    accentColor: '#815a4f',
  },
  {
    id: 'motion-09',
    frame: '09',
    title: 'Urban Value Collage',
    subtitle: 'Monochrome editorial explainer visual',
    category: 'motion',
    categoryLabel: 'Motion & Animation',
    width: 476,
    height: 270,
    durationSec: 50.27,
    aspect: 'landscape',
    featured: true,
    spanCols: 'medium',
    role: 'Motion Graphics Designer',
    tools: ['After Effects', 'Photoshop'],
    brief:
      'Sepia cityscape composition using cutout depth layers and minimalist iconography to turn an abstract financial concept into a clear visual metaphor.',
    videoFile: 'motion-09.mp4',
    posterFile: '/posters/motion-09.jpg',
    accentColor: '#e5d3c3',
  },
  {
    id: 'editing-01',
    frame: '10',
    title: 'Belladonna Residence Promo',
    subtitle: 'Real-estate architectural reel edit',
    category: 'editing',
    categoryLabel: 'Video Editing',
    width: 476,
    height: 270,
    durationSec: 29.68,
    aspect: 'landscape',
    featured: true,
    spanCols: 'medium',
    role: 'Video Editor & Motion Titles',
    tools: ['Premiere Pro', 'After Effects'],
    brief:
      'Architectural showcase pairing clean tilt-up facade shots with bold geometric title badges for NEX Real Estate.',
    videoFile: 'editing-01.mp4',
    posterFile: '/posters/editing-01.jpg',
    accentColor: '#d6b60c',
  },

  // ── ARCHIVE & STUDIES REEL (9 additional real clips from Canva) ──
  {
    id: 'commercial-03',
    frame: '11',
    title: 'Skincare Texture Reel',
    subtitle: 'Vertical beauty demo spot',
    category: 'commercial',
    categoryLabel: 'Commercial',
    width: 464,
    height: 832,
    durationSec: 28.54,
    aspect: 'portrait',
    featured: false,
    role: 'Commercial Editor',
    tools: ['Premiere Pro', 'CapCut'],
    brief: 'Clean vertical product demonstration emphasizing cream texture, natural skin tone, and smooth cut rhythm.',
    videoFile: 'commercial-03.mp4',
    posterFile: '/posters/commercial-03.jpg',
    accentColor: '#c1503f',
  },
  {
    id: 'motion-06',
    frame: '12',
    title: 'Explained in 60 Seconds',
    subtitle: 'Blueprint grid kinetic title card',
    category: 'motion',
    categoryLabel: 'Motion & Animation',
    width: 480,
    height: 270,
    durationSec: 16.02,
    aspect: 'landscape',
    featured: false,
    role: 'Motion Designer',
    tools: ['After Effects'],
    brief: 'Clean technical grid opener with kinetic typography built for short-form educational video series.',
    videoFile: 'motion-06.mp4',
    posterFile: '/posters/motion-06.jpg',
    accentColor: '#12628d',
  },
  {
    id: 'motion-05',
    frame: '13',
    title: 'Monochrome City Essay',
    subtitle: 'Long-form visual documentary cut',
    category: 'motion',
    categoryLabel: 'Motion & Animation',
    width: 480,
    height: 270,
    durationSec: 200.94,
    aspect: 'landscape',
    featured: false,
    role: 'Motion Editor & Visualizer',
    tools: ['After Effects', 'Premiere Pro'],
    brief: 'Three-minute black-and-white visual storytelling piece blending atmospheric skyline frames with paced graphic overlays.',
    videoFile: 'motion-05.mp4',
    posterFile: '/posters/motion-05.jpg',
    accentColor: '#af9996',
  },
  {
    id: 'motion-04',
    frame: '14',
    title: 'Smuggling Nun Collage',
    subtitle: 'Surreal mixed-media promo loop',
    category: 'motion',
    categoryLabel: 'Motion & Animation',
    width: 368,
    height: 368,
    durationSec: 40.03,
    aspect: 'square',
    featured: false,
    role: 'Motion Collage Artist',
    tools: ['After Effects', 'Photoshop'],
    brief: 'Tongue-in-cheek Renaissance cutout animation combining classical portraiture with bold editorial props.',
    videoFile: 'motion-04.mp4',
    posterFile: '/posters/motion-04.jpg',
    accentColor: '#da985e',
  },
  {
    id: 'commercial-06',
    frame: '15',
    title: 'Night Ride Reveal',
    subtitle: 'High-contrast automotive teaser',
    category: 'commercial',
    categoryLabel: 'Commercial',
    width: 320,
    height: 180,
    durationSec: 31.02,
    aspect: 'landscape',
    featured: false,
    role: 'Video Editor & VFX',
    tools: ['Premiere Pro', 'After Effects'],
    brief: 'Moody atmospheric motorcycle teaser emphasizing headlight flare, smoke silhouettes, and rhythmic reveals.',
    videoFile: 'commercial-06.mp4',
    posterFile: '/posters/commercial-06.jpg',
    accentColor: '#91b2c8',
  },
  {
    id: 'motion-08',
    frame: '16',
    title: 'Analog Radio Daydream',
    subtitle: 'Retro cutout animation study',
    category: 'motion',
    categoryLabel: 'Motion & Animation',
    width: 320,
    height: 180,
    durationSec: 67.7,
    aspect: 'landscape',
    featured: false,
    role: 'Motion Graphics Designer',
    tools: ['After Effects', 'Photoshop'],
    brief: 'Playful vintage photo-cutout sequence pairing monochrome character framing with warm textured backdrops.',
    videoFile: 'motion-08.mp4',
    posterFile: '/posters/motion-08.jpg',
    accentColor: '#b99581',
  },
  {
    id: 'commercial-02',
    frame: '17',
    title: 'Blissbloom Sponge Spot',
    subtitle: 'Pastel beauty product animation',
    category: 'commercial',
    categoryLabel: 'Commercial',
    width: 270,
    height: 270,
    durationSec: 30.85,
    aspect: 'square',
    featured: false,
    role: 'Motion Designer',
    tools: ['After Effects', 'Canva'],
    brief: 'Minimal pastel square product spot built around clean silhouette motion for beauty social channels.',
    videoFile: 'commercial-02.mp4',
    posterFile: '/posters/commercial-02.jpg',
    accentColor: '#b28ce0',
  },
  {
    id: 'motion-03',
    frame: '18',
    title: 'Band Cutout Montage',
    subtitle: 'Bold orange music visual edit',
    category: 'motion',
    categoryLabel: 'Motion & Animation',
    width: 214,
    height: 120,
    durationSec: 70.17,
    aspect: 'landscape',
    featured: false,
    role: 'Motion Editor',
    tools: ['After Effects', 'Premiere Pro'],
    brief: 'High-energy paper-cut band showcase driven by punchy monochrome performers over a vivid vermilion backdrop.',
    videoFile: 'motion-03.mp4',
    posterFile: '/posters/motion-03.jpg',
    accentColor: '#dd511f',
  },
  {
    id: 'commercial-04',
    frame: '19',
    title: 'Lipstick Close-Up Ad',
    subtitle: 'Compact vertical beauty cut',
    category: 'commercial',
    categoryLabel: 'Commercial',
    width: 116,
    height: 208,
    durationSec: 31.21,
    aspect: 'portrait',
    featured: false,
    role: 'Video Editor',
    tools: ['CapCut', 'Premiere Pro'],
    brief: 'Quick-cut vertical cosmetics spot focusing on shade reveal and product detail framing.',
    videoFile: 'commercial-04.mp4',
    posterFile: '/posters/commercial-04.jpg',
    accentColor: '#d4515d',
  },
];
