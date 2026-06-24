// ============================================
// CineVerse Mock Data
// Complete dataset for all 5 pillars
// ============================================

export interface User {
  id: string;
  name: string;
  avatar: string;
  role: string;
  bio: string;
  skills: string[];
  credits: number;
  location: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  synopsis: string;
  genre: string[];
  status: 'pre-production' | 'shooting' | 'post-production' | 'completed' | 'released';
  posterColor: string;
  posterGradient: string;
  director: User;
  team: User[];
  budget: number;
  raised: number;
  investors: number;
  daysLeft: number;
  equity: EquityEntry[];
  roles: Role[];
  tasks: KanbanTask[];
  mediaCount: number;
  scriptPages: number;
}

export interface EquityEntry {
  userId: string;
  name: string;
  role: string;
  contribution: string;
  equityPercent: number;
  type?: 'creator' | 'contributor' | 'investor' | 'platform';
}

export interface Role {
  id: string;
  projectId: string;
  projectTitle: string;
  title: string;
  department: string;
  type: 'paid' | 'equity' | 'hybrid';
  compensation: string;
  description: string;
  location: string;
  applicants: number;
  postedDaysAgo: number;
}

export interface CommunityPost {
  id: string;
  author: User;
  type: 'wip' | 'pitch' | 'discussion' | 'bts' | 'moodboard';
  group: string;
  title: string;
  content: string;
  mediaType?: 'image' | 'video' | 'script';
  likes: number;
  comments: number;
  timeAgo: string;
  tags: string[];
}

export interface KanbanTask {
  id: string;
  title: string;
  assignee: string;
  priority: 'low' | 'medium' | 'high';
  stage: 'pre-production' | 'shoot' | 'post' | 'release';
}

export interface Asset {
  id: string;
  title: string;
  type: 'music' | 'sfx' | 'font' | 'template' | 'motion';
  category: string;
  license: string;
  author: string;
  downloads: number;
  duration?: string;
}

export interface Festival {
  id: string;
  name: string;
  location: string;
  deadline: string;
  status: 'submitted' | 'selected' | 'winner' | 'rejected' | 'pending';
  category: string;
}

// ============================================
// Users
// ============================================
export const users: User[] = [
  {
    id: 'u1',
    name: 'Priya Sharma',
    avatar: 'PS',
    role: 'Director / Writer',
    bio: 'Award-winning indie filmmaker exploring stories of displacement and identity.',
    skills: ['Direction', 'Screenwriting', 'Story Development'],
    credits: 12,
    location: 'Mumbai, India',
  },
  {
    id: 'u2',
    name: 'Arjun Mehta',
    avatar: 'AM',
    role: 'Cinematographer',
    bio: 'DP with 8 years of experience in naturalistic lighting and handheld storytelling.',
    skills: ['Cinematography', 'Color Science', 'Lighting Design'],
    credits: 23,
    location: 'Delhi, India',
  },
  {
    id: 'u3',
    name: 'Kavya Nair',
    avatar: 'KN',
    role: 'Composer / Music Producer',
    bio: 'Blending Carnatic music with ambient electronic textures for film scores.',
    skills: ['Film Scoring', 'Music Production', 'Sound Design'],
    credits: 18,
    location: 'Chennai, India',
  },
  {
    id: 'u4',
    name: 'Ravi Krishnan',
    avatar: 'RK',
    role: 'Editor / Colorist',
    bio: 'Specializing in non-linear narrative editing and cinematic color grading.',
    skills: ['Editing', 'Color Grading', 'DaVinci Resolve'],
    credits: 31,
    location: 'Bangalore, India',
  },
  {
    id: 'u5',
    name: 'Zara Khan',
    avatar: 'ZK',
    role: 'Actor',
    bio: 'Theatre-trained actor with a focus on realistic, emotionally grounded performances.',
    skills: ['Method Acting', 'Theatre', 'Voice Acting'],
    credits: 9,
    location: 'Mumbai, India',
  },
  {
    id: 'u6',
    name: 'Deepak Iyer',
    avatar: 'DI',
    role: 'VFX Artist / Animator',
    bio: 'Creating invisible VFX and stylized motion graphics for indie films.',
    skills: ['After Effects', 'Houdini', 'Motion Design'],
    credits: 15,
    location: 'Hyderabad, India',
  },
  {
    id: 'u7',
    name: 'Ananya Pillai',
    avatar: 'AP',
    role: 'Production Designer',
    bio: 'Crafting immersive visual worlds on micro-budgets with resourceful set design.',
    skills: ['Set Design', 'Art Direction', 'Props'],
    credits: 7,
    location: 'Kochi, India',
  },
  {
    id: 'u8',
    name: 'Vikram Patel',
    avatar: 'VP',
    role: 'Sound Designer',
    bio: 'Building soundscapes that pull audiences into the emotional core of a scene.',
    skills: ['Foley', 'Sound Mixing', 'Dialogue Editing'],
    credits: 14,
    location: 'Pune, India',
  },
  {
    id: 'u9',
    name: 'Meera Deshpande',
    avatar: 'MD',
    role: 'Writer',
    bio: 'Journalist turned screenwriter. Drawn to stories about ordinary people in extraordinary times.',
    skills: ['Screenwriting', 'Research', 'Dialogue'],
    credits: 5,
    location: 'Mumbai, India',
  },
  {
    id: 'u10',
    name: 'Siddharth Rao',
    avatar: 'SR',
    role: 'Investor / Producer',
    bio: 'Angel investor supporting bold, diverse voices in independent cinema.',
    skills: ['Film Finance', 'Distribution', 'Strategy'],
    credits: 42,
    location: 'San Francisco, USA',
  },
];

// ============================================
// Projects
// ============================================
export const projects: Project[] = [
  {
    id: 'p1',
    title: 'The Last Lighthouse',
    tagline: 'A dying lighthouse keeper\'s final transmission to the world.',
    synopsis: 'On a remote island off the coast of Tamil Nadu, an aging lighthouse keeper named Kumaran tends to the last manually-operated lighthouse in India. When the government announces its decommissioning, Kumaran begins broadcasting his life story through the lighthouse\'s radio — a tale spanning sixty years of solitude, love, and the changing tides of a nation. As his transmissions reach listeners across the country, they must decide: is some light worth keeping alive?',
    genre: ['Drama', 'Tamil Cinema'],
    status: 'pre-production',
    posterColor: '#2d5a8e',
    posterGradient: 'linear-gradient(135deg, #1a3a5c 0%, #2d5a8e 50%, #1a4a6e 100%)',
    director: users[0],
    team: [users[0], users[1], users[2], users[3]],
    budget: 2500000,
    raised: 1875000,
    investors: 342,
    daysLeft: 18,
    equity: [
      { userId: 'u1', name: 'Priya Sharma', role: 'Director/Writer', contribution: 'Full creative lead', equityPercent: 25 },
      { userId: 'u2', name: 'Arjun Mehta', role: 'Cinematographer', contribution: 'Full production DP', equityPercent: 10 },
      { userId: 'u3', name: 'Kavya Nair', role: 'Composer', contribution: 'Original score', equityPercent: 8 },
      { userId: 'u4', name: 'Ravi Krishnan', role: 'Editor', contribution: 'Full post-production edit', equityPercent: 7 },
      { userId: 'investors', name: 'Fan Investors', role: 'Micro-investors', contribution: '342 investors', equityPercent: 35 },
      { userId: 'platform', name: 'CineVerse', role: 'Platform', contribution: 'Distribution & tools', equityPercent: 7 },
      { userId: 'reserve', name: 'Reserve Pool', role: 'Future contributors', contribution: 'Unallocated', equityPercent: 8 },
    ],
    roles: [],
    tasks: [
      { id: 't1', title: 'Finalize screenplay draft 3', assignee: 'Priya Sharma', priority: 'high', stage: 'pre-production' },
      { id: 't2', title: 'Location scout — Mahabalipuram coast', assignee: 'Arjun Mehta', priority: 'high', stage: 'pre-production' },
      { id: 't3', title: 'Casting call for Kumaran (lead)', assignee: 'Priya Sharma', priority: 'medium', stage: 'pre-production' },
      { id: 't4', title: 'Compose temp score themes', assignee: 'Kavya Nair', priority: 'medium', stage: 'pre-production' },
      { id: 't5', title: 'Design lighthouse interior set', assignee: 'Ananya Pillai', priority: 'medium', stage: 'pre-production' },
      { id: 't6', title: 'Storyboard key sequences', assignee: 'Arjun Mehta', priority: 'low', stage: 'pre-production' },
    ],
    mediaCount: 47,
    scriptPages: 112,
  },
  {
    id: 'p2',
    title: 'Echoes in the Static',
    tagline: 'In a city of noise, silence becomes the only rebellion.',
    synopsis: 'Mumbai, 2028. Every surface broadcasts. Every silence is suspicious. Sound artist Devi discovers frequencies that can erase memories — and a corporation willing to kill to control them. A sci-fi thriller about the weaponization of sound and one woman\'s fight to preserve the right to silence.',
    genre: ['Sci-Fi', 'Thriller', 'Indie'],
    status: 'shooting',
    posterColor: '#6c5ce7',
    posterGradient: 'linear-gradient(135deg, #4834d4 0%, #6c5ce7 50%, #a55eea 100%)',
    director: users[8],
    team: [users[8], users[1], users[7], users[5]],
    budget: 4200000,
    raised: 4200000,
    investors: 891,
    daysLeft: 0,
    equity: [
      { userId: 'u9', name: 'Meera Deshpande', role: 'Writer/Director', contribution: 'Full creative lead', equityPercent: 22 },
      { userId: 'u2', name: 'Arjun Mehta', role: 'Cinematographer', contribution: 'Full production DP', equityPercent: 10 },
      { userId: 'u8', name: 'Vikram Patel', role: 'Sound Designer', contribution: 'Complete soundscape design', equityPercent: 12 },
      { userId: 'u6', name: 'Deepak Iyer', role: 'VFX Lead', contribution: 'All visual effects', equityPercent: 9 },
      { userId: 'investors', name: 'Fan Investors', role: 'Micro-investors', contribution: '891 investors', equityPercent: 32 },
      { userId: 'platform', name: 'CineVerse', role: 'Platform', contribution: 'Distribution & tools', equityPercent: 7 },
      { userId: 'reserve', name: 'Reserve Pool', role: 'Future contributors', contribution: 'Unallocated', equityPercent: 8 },
    ],
    roles: [],
    tasks: [
      { id: 't7', title: 'Shoot Block 2 — Dharavi sequences', assignee: 'Meera Deshpande', priority: 'high', stage: 'shoot' },
      { id: 't8', title: 'Record foley — frequency lab scenes', assignee: 'Vikram Patel', priority: 'high', stage: 'shoot' },
      { id: 't9', title: 'VFX previz — memory wipe sequence', assignee: 'Deepak Iyer', priority: 'medium', stage: 'post' },
      { id: 't10', title: 'Rough cut assembly — Act 1', assignee: 'Ravi Krishnan', priority: 'medium', stage: 'post' },
    ],
    mediaCount: 234,
    scriptPages: 98,
  },
  {
    id: 'p3',
    title: 'Paper Boats',
    tagline: 'Every monsoon carries a wish. Not all wishes should be granted.',
    synopsis: 'Eight-year-old Mira sends paper boats down the gutter during Mumbai monsoons, each carrying a secret wish. When her wishes begin coming true in twisted, unexpected ways, she realizes the drain connects to something ancient beneath the city — and it\'s been listening. A magical realism horror film about childhood, grief, and the cost of getting what you want.',
    genre: ['Horror', 'Drama', 'Bollywood'],
    status: 'post-production',
    posterColor: '#00b894',
    posterGradient: 'linear-gradient(135deg, #00897b 0%, #00b894 50%, #00cec9 100%)',
    director: users[0],
    team: [users[0], users[2], users[3], users[6]],
    budget: 1800000,
    raised: 1800000,
    investors: 567,
    daysLeft: 0,
    equity: [
      { userId: 'u1', name: 'Priya Sharma', role: 'Director', contribution: 'Direction & creative vision', equityPercent: 20 },
      { userId: 'u3', name: 'Kavya Nair', role: 'Composer', contribution: 'Full original score', equityPercent: 10 },
      { userId: 'u4', name: 'Ravi Krishnan', role: 'Editor/Colorist', contribution: 'Edit + grade', equityPercent: 12 },
      { userId: 'u7', name: 'Ananya Pillai', role: 'Production Designer', contribution: 'All sets & props', equityPercent: 8 },
      { userId: 'investors', name: 'Fan Investors', role: 'Micro-investors', contribution: '567 investors', equityPercent: 35 },
      { userId: 'platform', name: 'CineVerse', role: 'Platform', contribution: 'Distribution & tools', equityPercent: 7 },
      { userId: 'reserve', name: 'Reserve Pool', role: 'Future contributors', contribution: 'Unallocated', equityPercent: 8 },
    ],
    roles: [],
    tasks: [
      { id: 't11', title: 'Final color grade pass', assignee: 'Ravi Krishnan', priority: 'high', stage: 'post' },
      { id: 't12', title: 'Sound mix — theatrical', assignee: 'Vikram Patel', priority: 'high', stage: 'post' },
      { id: 't13', title: 'VFX delivery — underwater sequences', assignee: 'Deepak Iyer', priority: 'high', stage: 'post' },
      { id: 't14', title: 'Festival submission package', assignee: 'Priya Sharma', priority: 'medium', stage: 'release' },
      { id: 't15', title: 'Trailer cut v2', assignee: 'Ravi Krishnan', priority: 'medium', stage: 'release' },
    ],
    mediaCount: 412,
    scriptPages: 86,
  },
  {
    id: 'p4',
    title: 'Frequency 7.83',
    tagline: 'The Earth hums at 7.83 Hz. Someone just changed the frequency.',
    synopsis: 'A documentary filmmaker investigating the Schumann Resonance — Earth\'s electromagnetic heartbeat — stumbles upon a classified research facility in the Western Ghats that has been altering the planet\'s natural frequency. As ecosystems collapse and human behavior shifts, she races to expose the truth before the frequency shift becomes irreversible.',
    genre: ['Documentary', 'Sci-Fi', 'Indie'],
    status: 'pre-production',
    posterColor: '#e17055',
    posterGradient: 'linear-gradient(135deg, #d63031 0%, #e17055 50%, #fab1a0 100%)',
    director: users[8],
    team: [users[8], users[1]],
    budget: 3500000,
    raised: 1225000,
    investors: 198,
    daysLeft: 34,
    equity: [
      { userId: 'u9', name: 'Meera Deshpande', role: 'Director/Writer', contribution: 'Full creative lead', equityPercent: 28 },
      { userId: 'u2', name: 'Arjun Mehta', role: 'Cinematographer', contribution: 'Full production DP', equityPercent: 12 },
      { userId: 'investors', name: 'Fan Investors', role: 'Micro-investors', contribution: '198 investors', equityPercent: 30 },
      { userId: 'platform', name: 'CineVerse', role: 'Platform', contribution: 'Distribution & tools', equityPercent: 7 },
      { userId: 'reserve', name: 'Reserve Pool', role: 'Future contributors', contribution: 'Unallocated', equityPercent: 23 },
    ],
    roles: [],
    tasks: [
      { id: 't16', title: 'Research — Schumann Resonance experts', assignee: 'Meera Deshpande', priority: 'high', stage: 'pre-production' },
      { id: 't17', title: 'Equipment list for field shoot', assignee: 'Arjun Mehta', priority: 'medium', stage: 'pre-production' },
    ],
    mediaCount: 23,
    scriptPages: 45,
  },
  {
    id: 'p5',
    title: 'Rangoli',
    tagline: 'Art drawn in dust. Beautiful precisely because it won\'t last.',
    synopsis: 'A 15-minute short film following three generations of women in a Tamil household across a single morning as they create a kolam (rangoli) outside their home. As each woman takes her turn with the rice powder, we see their inner worlds — their dreams, regrets, and the unspoken love that binds them. A meditation on impermanence and feminine inheritance.',
    genre: ['Short Film', 'Drama', 'Tamil Cinema'],
    status: 'completed',
    posterColor: '#fdcb6e',
    posterGradient: 'linear-gradient(135deg, #f0932b 0%, #fdcb6e 50%, #ffeaa7 100%)',
    director: users[0],
    team: [users[0], users[1], users[2], users[3], users[4], users[6]],
    budget: 500000,
    raised: 500000,
    investors: 124,
    daysLeft: 0,
    equity: [
      { userId: 'u1', name: 'Priya Sharma', role: 'Director/Writer', contribution: 'Full creative lead', equityPercent: 25 },
      { userId: 'u2', name: 'Arjun Mehta', role: 'DP', contribution: 'Cinematography', equityPercent: 12 },
      { userId: 'u3', name: 'Kavya Nair', role: 'Composer', contribution: 'Score', equityPercent: 10 },
      { userId: 'u4', name: 'Ravi Krishnan', role: 'Editor', contribution: 'Final cut', equityPercent: 8 },
      { userId: 'u5', name: 'Zara Khan', role: 'Lead Actor', contribution: 'Performance', equityPercent: 8 },
      { userId: 'u7', name: 'Ananya Pillai', role: 'Art Director', contribution: 'Production design', equityPercent: 5 },
      { userId: 'investors', name: 'Fan Investors', role: 'Micro-investors', contribution: '124 investors', equityPercent: 25 },
      { userId: 'platform', name: 'CineVerse', role: 'Platform', contribution: 'Distribution', equityPercent: 7 },
    ],
    roles: [],
    tasks: [],
    mediaCount: 89,
    scriptPages: 18,
  },
  {
    id: 'p6',
    title: 'Neon Dharma',
    tagline: 'In a city of ten million gods, even the neon signs pray.',
    synopsis: 'Set in a near-future Varanasi where ancient temples coexist with holographic billboards, a young monk with cybernetic implants must navigate between his spiritual devotion and the digital underworld that threatens to consume the city\'s soul. A cyberpunk exploration of faith, technology, and the eternal city.',
    genre: ['Sci-Fi', 'Action', 'Indie'],
    status: 'pre-production',
    posterColor: '#e056a0',
    posterGradient: 'linear-gradient(135deg, #6c5ce7 0%, #e056a0 50%, #ff6b6b 100%)',
    director: users[8],
    team: [users[8], users[5], users[7]],
    budget: 8000000,
    raised: 2400000,
    investors: 456,
    daysLeft: 45,
    equity: [
      { userId: 'u9', name: 'Meera Deshpande', role: 'Writer/Director', contribution: 'Full creative lead', equityPercent: 20 },
      { userId: 'u6', name: 'Deepak Iyer', role: 'VFX Supervisor', contribution: 'All visual effects', equityPercent: 15 },
      { userId: 'u8', name: 'Vikram Patel', role: 'Sound Designer', contribution: 'Full soundscape', equityPercent: 8 },
      { userId: 'investors', name: 'Fan Investors', role: 'Micro-investors', contribution: '456 investors', equityPercent: 30 },
      { userId: 'platform', name: 'CineVerse', role: 'Platform', contribution: 'Distribution & tools', equityPercent: 7 },
      { userId: 'reserve', name: 'Reserve Pool', role: 'Future contributors', contribution: 'Unallocated', equityPercent: 20 },
    ],
    roles: [],
    tasks: [
      { id: 't18', title: 'Concept art — Neon Varanasi', assignee: 'Deepak Iyer', priority: 'high', stage: 'pre-production' },
      { id: 't19', title: 'VFX pipeline setup', assignee: 'Deepak Iyer', priority: 'medium', stage: 'pre-production' },
      { id: 't20', title: 'Write screenplay — Act 2', assignee: 'Meera Deshpande', priority: 'high', stage: 'pre-production' },
    ],
    mediaCount: 34,
    scriptPages: 67,
  },
];

// ============================================
// Roles (Talent Marketplace)
// ============================================
export const roles: Role[] = [
  {
    id: 'r1', projectId: 'p1', projectTitle: 'The Last Lighthouse',
    title: 'Lead Actor — Kumaran (Male, 55-70)',
    department: 'Acting', type: 'paid', compensation: '₹3,00,000',
    description: 'Seeking an experienced actor for the lead role of Kumaran, a weathered lighthouse keeper. Must convey decades of solitude through physicality and minimal dialogue. Tamil fluency required.',
    location: 'Chennai / On-location', applicants: 47, postedDaysAgo: 3,
  },
  {
    id: 'r2', projectId: 'p1', projectTitle: 'The Last Lighthouse',
    title: 'Gaffer / Lighting Technician',
    department: 'Camera & Lighting', type: 'paid', compensation: '₹1,50,000',
    description: 'Need an experienced gaffer for a 30-day shoot. Primarily practical lighting — oil lamps, lighthouse beam, natural coastal light.',
    location: 'Mahabalipuram, Tamil Nadu', applicants: 12, postedDaysAgo: 5,
  },
  {
    id: 'r3', projectId: 'p2', projectTitle: 'Echoes in the Static',
    title: 'VFX Artist — Memory Wipe Sequences',
    department: 'VFX & Animation', type: 'equity', compensation: '9% revenue share',
    description: 'Create the visual language for "memory erasure" — abstract, unsettling sequences where sound literally peels away visual reality. Heavy compositing and particle work.',
    location: 'Remote', applicants: 31, postedDaysAgo: 7,
  },
  {
    id: 'r4', projectId: 'p2', projectTitle: 'Echoes in the Static',
    title: 'Foley Artist',
    department: 'Sound', type: 'hybrid', compensation: '₹75,000 + 3% equity',
    description: 'Design and record foley for a film where sound is literally the weapon. Must be highly creative with unconventional sound sources.',
    location: 'Mumbai / Pune', applicants: 8, postedDaysAgo: 2,
  },
  {
    id: 'r5', projectId: 'p4', projectTitle: 'Frequency 7.83',
    title: 'Documentary Editor',
    department: 'Editing', type: 'equity', compensation: '10% revenue share',
    description: 'Assemble a documentary that blends real interviews, archival footage, and speculative fiction sequences. Non-linear storytelling experience preferred.',
    location: 'Remote', applicants: 22, postedDaysAgo: 1,
  },
  {
    id: 'r6', projectId: 'p6', projectTitle: 'Neon Dharma',
    title: 'Concept Artist — Cyberpunk Varanasi',
    department: 'Production Design', type: 'equity', compensation: '5% revenue share',
    description: 'Design the visual world of a near-future Varanasi — neon temples, holographic ghats, cybernetic sadhus. Portfolio of sci-fi concept art required.',
    location: 'Remote', applicants: 56, postedDaysAgo: 4,
  },
  {
    id: 'r7', projectId: 'p6', projectTitle: 'Neon Dharma',
    title: 'Composer — Electronic/Classical Fusion Score',
    department: 'Music', type: 'equity', compensation: '8% revenue share',
    description: 'Compose a score blending classical Indian ragas with synthwave and ambient electronics. Think Vangelis meets Zakir Hussain.',
    location: 'Remote', applicants: 34, postedDaysAgo: 6,
  },
  {
    id: 'r8', projectId: 'p3', projectTitle: 'Paper Boats',
    title: 'Colorist — Final Grade',
    department: 'Post-Production', type: 'paid', compensation: '₹2,00,000',
    description: 'Final color grade for a 90-min horror-drama. Must balance naturalistic monsoon cinematography with supernatural, dreamlike passages.',
    location: 'Remote (DaVinci Resolve)', applicants: 15, postedDaysAgo: 8,
  },
  {
    id: 'r9', projectId: 'p1', projectTitle: 'The Last Lighthouse',
    title: 'Costume Designer',
    department: 'Production Design', type: 'paid', compensation: '₹1,00,000',
    description: 'Design costumes spanning 60 years of a lighthouse keeper\'s life — from 1960s government-issued uniforms to weathered present-day clothing.',
    location: 'Chennai', applicants: 9, postedDaysAgo: 10,
  },
  {
    id: 'r10', projectId: 'p4', projectTitle: 'Frequency 7.83',
    title: 'Motion Graphics Designer',
    department: 'VFX & Animation', type: 'equity', compensation: '4% revenue share',
    description: 'Create data visualizations, frequency waveform animations, and scientific infographics that make electromagnetic concepts visually stunning and accessible.',
    location: 'Remote', applicants: 19, postedDaysAgo: 3,
  },
];

// ============================================
// Community Posts
// ============================================
export const communityPosts: CommunityPost[] = [
  {
    id: 'cp1',
    author: users[0],
    type: 'wip',
    group: 'Tamil Cinema',
    title: 'First look — The Last Lighthouse location scout 🏮',
    content: 'Spent three days along the Mahabalipuram coast scouting for The Last Lighthouse. Found this incredible abandoned watchtower that could work as our main set. The light at golden hour is unreal — exactly the warm, melancholic quality we need. What do you all think?',
    mediaType: 'image',
    likes: 234,
    comments: 45,
    timeAgo: '2h ago',
    tags: ['Location Scout', 'Drama', 'Behind the Scenes'],
  },
  {
    id: 'cp2',
    author: users[2],
    type: 'wip',
    group: 'Composers',
    title: 'WIP: Ambient score sketch for a sci-fi thriller 🎵',
    content: 'Experimenting with processed veena samples run through granular synthesis. Getting this eerie, almost biological texture that could work for a film about sound manipulation. Looking for feedback from fellow composers — does this feel more horror or sci-fi to you?',
    mediaType: 'video',
    likes: 187,
    comments: 62,
    timeAgo: '4h ago',
    tags: ['Music', 'Sound Design', 'WIP'],
  },
  {
    id: 'cp3',
    author: users[5],
    type: 'pitch',
    group: 'Indie',
    title: 'Looking for collaborators: Cyberpunk short set in Old Delhi 🌃',
    content: 'I\'ve been developing concept art for a short film set in a near-future Old Delhi — narrow lanes lit with holographic ads, chai stalls with drone delivery, auto-rickshaws with AR windshields. I have the visual world but need a writer and a DP. Open for equity-based collaboration. Who\'s interested?',
    likes: 312,
    comments: 89,
    timeAgo: '6h ago',
    tags: ['Collaboration', 'Sci-Fi', 'Concept Art'],
  },
  {
    id: 'cp4',
    author: users[3],
    type: 'discussion',
    group: 'Editors',
    title: 'The art of the "invisible cut" — techniques and references',
    content: 'Been re-watching Thelma Schoonmaker\'s work and thinking about how the best cuts are the ones you don\'t notice. What are your go-to techniques for seamless scene transitions? I\'ve been experimenting with matching action across wildly different locations — cut on a hand closing a door in scene A to a hand opening a window in scene B.',
    likes: 156,
    comments: 73,
    timeAgo: '8h ago',
    tags: ['Editing', 'Technique', 'Discussion'],
  },
  {
    id: 'cp5',
    author: users[4],
    type: 'bts',
    group: 'Actors',
    title: 'Prep diary: Getting into character for a method role 🎭',
    content: 'Two weeks into preparation for my role in Paper Boats. Spending time with fishing communities near Versova, learning their rhythms, speech patterns, and daily rituals. Method prep for indie films is a different beast — you don\'t have a dialect coach, you have real people teaching you their lives.',
    likes: 298,
    comments: 51,
    timeAgo: '12h ago',
    tags: ['Acting', 'Method', 'Preparation'],
  },
  {
    id: 'cp6',
    author: users[9],
    type: 'discussion',
    group: 'Investors',
    title: 'Q3 performance report — indie film investment returns 📊',
    content: 'Sharing my portfolio update: Invested in 8 CineVerse projects last quarter. 3 have been released — combined ROI of 23% across YouTube monetization and festival prizes. 2 more in post-production. The micro-investment model works, especially for shorts that can monetize quickly on YouTube.',
    likes: 445,
    comments: 127,
    timeAgo: '1d ago',
    tags: ['Investment', 'Returns', 'Data'],
  },
];

// ============================================
// Genre & Role Groups
// ============================================
export const genreGroups = [
  { name: 'Horror', icon: '👻', members: 12400, posts: 3200, color: '#ff6b6b' },
  { name: 'Drama', icon: '🎭', members: 28900, posts: 8100, color: '#6c9fff' },
  { name: 'Documentary', icon: '📹', members: 15600, posts: 4500, color: '#00b894' },
  { name: 'Action', icon: '💥', members: 9800, posts: 2100, color: '#e17055' },
  { name: 'Short Film', icon: '🎬', members: 34200, posts: 11200, color: '#fdcb6e' },
  { name: 'Tamil Cinema', icon: '🏛️', members: 8700, posts: 2800, color: '#a55eea' },
  { name: 'Bollywood', icon: '✨', members: 22100, posts: 6400, color: '#f5a623' },
  { name: 'Indie', icon: '🎨', members: 41300, posts: 14600, color: '#00cec9' },
];

export const roleGroups = [
  { name: 'Directors', icon: '🎥', members: 8900, active: 1200 },
  { name: 'Actors', icon: '🎭', members: 15600, active: 3400 },
  { name: 'Cinematographers', icon: '📷', members: 6200, active: 890 },
  { name: 'Composers', icon: '🎵', members: 4800, active: 670 },
  { name: 'VFX Artists', icon: '✨', members: 7100, active: 1100 },
  { name: 'Writers', icon: '✍️', members: 12300, active: 2100 },
  { name: 'Investors', icon: '💰', members: 3400, active: 890 },
  { name: 'Fans', icon: '❤️', members: 67800, active: 12400 },
];

// ============================================
// Assets Library
// ============================================
export const assets: Asset[] = [
  { id: 'a1', title: 'Monsoon Ambience — Mumbai Streets', type: 'sfx', category: 'Ambient', license: 'CC BY 4.0', author: 'Vikram Patel', downloads: 1240, duration: '4:32' },
  { id: 'a2', title: 'Solo Veena — Raga Yaman', type: 'music', category: 'Classical', license: 'CC BY-SA 4.0', author: 'Kavya Nair', downloads: 890, duration: '6:15' },
  { id: 'a3', title: 'Cinematic Title Pack — Devanagari', type: 'template', category: 'Motion Graphics', license: 'CC0', author: 'Deepak Iyer', downloads: 3400 },
  { id: 'a4', title: 'Vintage Radio Static & Crackle', type: 'sfx', category: 'Foley', license: 'CC0', author: 'Community', downloads: 2100, duration: '2:45' },
  { id: 'a5', title: 'Tabla Loop Pack — 120 BPM', type: 'music', category: 'Percussion', license: 'CC BY 4.0', author: 'Community', downloads: 1560, duration: '1:00' },
  { id: 'a6', title: 'Film Grain Overlay — 35mm', type: 'template', category: 'Overlays', license: 'CC0', author: 'Community', downloads: 5600 },
  { id: 'a7', title: 'Neon City Night — Synthwave Bed', type: 'music', category: 'Electronic', license: 'CC BY 4.0', author: 'Community', downloads: 2340, duration: '3:48' },
  { id: 'a8', title: 'Ocean Waves — Coromandel Coast', type: 'sfx', category: 'Nature', license: 'CC0', author: 'Arjun Mehta', downloads: 1890, duration: '8:20' },
];

// ============================================
// Festival Data
// ============================================
export const festivals: Festival[] = [
  { id: 'f1', name: 'Mumbai Film Festival (MAMI)', location: 'Mumbai, India', deadline: 'Jul 15, 2026', status: 'selected', category: 'Indian Panorama' },
  { id: 'f2', name: 'International Film Festival of Kerala', location: 'Thiruvananthapuram', deadline: 'Aug 1, 2026', status: 'submitted', category: 'Short Film Competition' },
  { id: 'f3', name: 'Busan International Film Festival', location: 'Busan, South Korea', deadline: 'Jun 30, 2026', status: 'pending', category: 'Asian Cinema' },
  { id: 'f4', name: 'Toronto International Film Festival', location: 'Toronto, Canada', deadline: 'Jul 20, 2026', status: 'submitted', category: 'Discovery' },
  { id: 'f5', name: 'Cannes Court Métrage', location: 'Cannes, France', deadline: 'Mar 15, 2026', status: 'winner', category: 'Short Film' },
  { id: 'f6', name: 'Sundance Film Festival', location: 'Park City, USA', deadline: 'Sep 10, 2026', status: 'pending', category: 'World Cinema' },
  { id: 'f7', name: 'BFI London Film Festival', location: 'London, UK', deadline: 'Aug 20, 2026', status: 'rejected', category: 'First Feature' },
  { id: 'f8', name: 'Dharamshala International Film Festival', location: 'Dharamshala, India', deadline: 'Jul 1, 2026', status: 'selected', category: 'Indie Spotlight' },
];

// ============================================
// Platform Stats
// ============================================
export const platformStats = {
  projectsFunded: 847,
  totalContributors: 23400,
  totalInvested: 124500000, // ₹12.45 Cr
  filmsDistributed: 312,
  activeCommunityMembers: 156000,
  openRoles: 1240,
};
