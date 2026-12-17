import { Solar } from 'lunar-javascript';

export interface ArrangementStep {
  midi?: number;
  beats: number;
  chord?: readonly number[];
  pad?: readonly number[];
  vel?: number;
}

export type SceneType =
  | 'new-year'
  | 'lunar-new-year'
  | 'lantern-spring'
  | 'cherry-blossom'
  | 'april-spring'
  | 'mothers-day'
  | 'dragon-boat'
  | 'midsummer-ocean'
  | 'fathers-day'
  | 'mid-autumn'
  | 'october-autumn'
  | 'november-harvest'
  | 'christmas';

export interface FestivalTheme {
  id: SceneType;
  badge: string;
  subtitle: string;
  songTitle: string;
  headerGradient: string;
  bannerGradient: string;
  pageGradientLight: string;
  pageGradientDark: string;
  particleColors: readonly string[];
  motionMode: 'fall' | 'float';
  bpm: number;
  steps: readonly ArrangementStep[];
}

const THEMES: Record<SceneType, FestivalTheme> = {
  'new-year': {
    id: 'new-year',
    badge: '🎆 元旦迎新',
    subtitle: '歲序更新・閃耀金光開啟美好一年',
    songTitle: '友誼萬歲・暖心爵士鋼琴曲',
    headerGradient: 'linear-gradient(135deg, #581C87 0%, #9A3412 52%, #D97706 100%)',
    bannerGradient: 'linear-gradient(120deg, rgba(124,45,18,0.92), rgba(180,83,9,0.88), rgba(107,33,168,0.88))',
    pageGradientLight:
      'linear-gradient(165deg, #FEF3C7 0%, #FFEDD5 42%, #FCE7F3 78%, #FFFBEB 100%)',
    pageGradientDark:
      'linear-gradient(165deg, #1E1B2E 0%, #1C1917 48%, #271A14 100%)',
    particleColors: ['#F59E0B', '#FBBF24', '#EC4899', '#A855F7'],
    motionMode: 'float',
    bpm: 104,
    // Auld Lang Syne lyrical jazz-piano in F major (Fmaj9 - Dm7 - Gm7 - C13)
    steps: [
      { midi: 60, beats: 1, chord: [48, 55, 60], vel: 0.72 },
      { midi: 65, beats: 1.5, chord: [41, 48, 53, 57, 64], pad: [53, 57], vel: 0.88 },
      { midi: 64, beats: 0.5, vel: 0.75 },
      { midi: 65, beats: 1, chord: [50, 57, 60, 65], vel: 0.85 },
      { midi: 69, beats: 1, vel: 0.9 },
      { midi: 67, beats: 1.5, chord: [43, 50, 55, 58, 62], pad: [55, 58], vel: 0.86 },
      { midi: 65, beats: 0.5, vel: 0.74 },
      { midi: 67, beats: 1, chord: [48, 55, 58, 62, 64], vel: 0.82 },
      { midi: 69, beats: 1, vel: 0.88 },
      { midi: 65, beats: 1.5, chord: [41, 48, 53, 57, 64], pad: [53, 57], vel: 0.9 },
      { midi: 65, beats: 0.5, vel: 0.76 },
      { midi: 69, beats: 1, chord: [45, 52, 57, 60], vel: 0.88 },
      { midi: 72, beats: 1, vel: 0.94 },
      { midi: 74, beats: 3, chord: [46, 53, 58, 62, 65], pad: [58, 62], vel: 0.96 },
      { midi: 74, beats: 1, chord: [48, 55, 58, 62], vel: 0.84 },
      { midi: 72, beats: 1.5, chord: [41, 48, 53, 57, 64], pad: [53, 57], vel: 0.92 },
      { midi: 69, beats: 0.5, vel: 0.78 },
      { midi: 69, beats: 1, chord: [50, 57, 60, 64], vel: 0.84 },
      { midi: 65, beats: 1, vel: 0.8 },
      { midi: 67, beats: 1.5, chord: [43, 50, 55, 58, 62], pad: [55, 58], vel: 0.86 },
      { midi: 65, beats: 0.5, vel: 0.74 },
      { midi: 67, beats: 1, chord: [48, 55, 58, 64], vel: 0.82 },
      { midi: 69, beats: 1, vel: 0.85 },
      { midi: 65, beats: 1.5, chord: [46, 53, 58, 62], pad: [58, 62], vel: 0.88 },
      { midi: 62, beats: 0.5, vel: 0.74 },
      { midi: 62, beats: 1, chord: [48, 55, 58, 62], vel: 0.8 },
      { midi: 60, beats: 1, vel: 0.74 },
      { midi: 65, beats: 3, chord: [41, 48, 53, 57, 60, 64], pad: [53, 57], vel: 0.9 },
      { beats: 1 },
    ],
  },
  'lunar-new-year': {
    id: 'lunar-new-year',
    badge: '🧧 新春賀歲',
    subtitle: '紅燈高掛・春風送暖全家平安喜樂',
    songTitle: '花好月圓・新春雅緻鋼琴曲',
    headerGradient: 'linear-gradient(135deg, #7F1D1D 0%, #B91C1C 50%, #D97706 100%)',
    bannerGradient: 'linear-gradient(120deg, rgba(153,27,27,0.94), rgba(190,18,60,0.9), rgba(217,119,6,0.9))',
    pageGradientLight:
      'linear-gradient(165deg, #FFE4E6 0%, #FEE2E2 38%, #FEF3C7 76%, #FFF7ED 100%)',
    pageGradientDark:
      'linear-gradient(165deg, #2A1215 0%, #1C1917 50%, #271E12 100%)',
    particleColors: ['#E11D48', '#F59E0B', '#FB7185', '#FBBF24'],
    motionMode: 'fall',
    bpm: 112,
    // Graceful lyrical Chinese pentatonic (Jasmine/Spring breeze feel) with lush Cmaj9-Am7-Fmaj7-G6 arpeggios
    steps: [
      { midi: 76, beats: 1, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.86 },
      { midi: 76, beats: 0.5, vel: 0.78 },
      { midi: 79, beats: 0.5, vel: 0.84 },
      { midi: 81, beats: 1, chord: [45, 52, 57, 60, 64], vel: 0.9 },
      { midi: 84, beats: 0.5, vel: 0.94 },
      { midi: 81, beats: 0.5, vel: 0.84 },
      { midi: 79, beats: 1.5, chord: [41, 48, 53, 57, 64], pad: [53, 60], vel: 0.88 },
      { midi: 76, beats: 0.5, vel: 0.78 },
      { midi: 74, beats: 2, chord: [43, 50, 55, 59, 64], vel: 0.84 },
      { midi: 76, beats: 1, chord: [48, 55, 60, 64], vel: 0.82 },
      { midi: 79, beats: 1, chord: [45, 52, 57, 64], vel: 0.88 },
      { midi: 76, beats: 1, chord: [41, 48, 53, 57], vel: 0.84 },
      { midi: 74, beats: 0.5, vel: 0.76 },
      { midi: 72, beats: 0.5, vel: 0.74 },
      { midi: 74, beats: 2, chord: [43, 50, 55, 59, 62], pad: [55, 59], vel: 0.82 },
      { beats: 1 },
      { midi: 79, beats: 1, chord: [48, 55, 60, 64, 67], pad: [60, 67], vel: 0.88 },
      { midi: 84, beats: 1, chord: [45, 52, 57, 60, 64], vel: 0.94 },
      { midi: 81, beats: 1, chord: [41, 48, 53, 57, 60], vel: 0.88 },
      { midi: 79, beats: 1, vel: 0.84 },
      { midi: 76, beats: 1.5, chord: [40, 47, 52, 55, 59], pad: [52, 59], vel: 0.86 },
      { midi: 74, beats: 0.5, vel: 0.76 },
      { midi: 72, beats: 2, chord: [45, 52, 57, 60, 64], vel: 0.84 },
      { midi: 74, beats: 1, chord: [41, 48, 53, 57, 60], vel: 0.82 },
      { midi: 76, beats: 1, chord: [43, 50, 55, 59, 64], vel: 0.86 },
      { midi: 74, beats: 1, vel: 0.8 },
      { midi: 72, beats: 3, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.9 },
      { beats: 1 },
    ],
  },
  'lantern-spring': {
    id: 'lantern-spring',
    badge: '🏮 元宵迎春',
    subtitle: '華燈初上・春夜祈福天燈緩緩升起',
    songTitle: '天燈夜語・3/4 暖心鋼琴圓舞曲',
    headerGradient: 'linear-gradient(135deg, #7C2D12 0%, #C2410C 55%, #EA580C 100%)',
    bannerGradient: 'linear-gradient(120deg, rgba(154,52,18,0.92), rgba(217,119,6,0.88), rgba(190,18,60,0.85))',
    pageGradientLight:
      'linear-gradient(165deg, #FFEDD5 0%, #FEF3C7 45%, #FFE4E6 85%, #FFFBEB 100%)',
    pageGradientDark:
      'linear-gradient(165deg, #231814 0%, #1C1917 50%, #261B12 100%)',
    particleColors: ['#F97316', '#FBBF24', '#FB7185', '#FDBA74'],
    motionMode: 'float',
    bpm: 106,
    steps: [
      { midi: 76, beats: 1, chord: [41, 48, 53, 57, 64], pad: [53, 57], vel: 0.84 },
      { midi: 79, beats: 1, chord: [57, 60], vel: 0.88 },
      { midi: 81, beats: 1, vel: 0.92 },
      { midi: 79, beats: 2, chord: [43, 50, 55, 59, 64], pad: [55, 59], vel: 0.88 },
      { midi: 76, beats: 1, vel: 0.8 },
      { midi: 74, beats: 1, chord: [40, 47, 52, 55, 59], vel: 0.82 },
      { midi: 72, beats: 1, vel: 0.78 },
      { midi: 74, beats: 1, vel: 0.8 },
      { midi: 76, beats: 3, chord: [45, 52, 57, 60, 64], pad: [57, 60], vel: 0.88 },
      { midi: 77, beats: 1, chord: [41, 48, 53, 57, 60], vel: 0.86 },
      { midi: 79, beats: 1, chord: [57, 60], vel: 0.9 },
      { midi: 81, beats: 1, vel: 0.92 },
      { midi: 84, beats: 2, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.94 },
      { midi: 79, beats: 1, vel: 0.84 },
      { midi: 76, beats: 1, chord: [43, 50, 55, 59, 64], vel: 0.82 },
      { midi: 74, beats: 1, vel: 0.78 },
      { midi: 72, beats: 1, vel: 0.76 },
      { midi: 72, beats: 3, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.88 },
      { beats: 1 },
    ],
  },
  'cherry-blossom': {
    id: 'cherry-blossom',
    badge: '🌸 春暖賞櫻',
    subtitle: '微風輕拂・粉嫩櫻瓣滿園飄落',
    songTitle: '櫻雨漫步・久石讓風抒情鋼琴',
    headerGradient: 'linear-gradient(135deg, #831843 0%, #BE185D 55%, #EC4899 100%)',
    bannerGradient: 'linear-gradient(120deg, rgba(157,23,77,0.92), rgba(219,39,119,0.86), rgba(244,114,182,0.85))',
    pageGradientLight:
      'linear-gradient(165deg, #FCE7F3 0%, #FDF2F8 42%, #FFE4E6 78%, #FFF1F2 100%)',
    pageGradientDark:
      'linear-gradient(165deg, #271520 0%, #1C1917 50%, #261622 100%)',
    particleColors: ['#F472B6', '#FB7185', '#FBCFE8', '#F9A8D4'],
    motionMode: 'fall',
    bpm: 106,
    // Lyrical anime-piano style Fmaj7 - Em7 - Dm7 - Cmaj9
    steps: [
      { midi: 76, beats: 0.5, chord: [41, 48, 53, 57, 64], pad: [53, 57], vel: 0.8 },
      { midi: 79, beats: 0.5, vel: 0.85 },
      { midi: 81, beats: 1.5, vel: 0.92 },
      { midi: 79, beats: 0.5, vel: 0.84 },
      { midi: 76, beats: 1, chord: [40, 47, 52, 55, 59], pad: [52, 59], vel: 0.86 },
      { midi: 74, beats: 1, vel: 0.8 },
      { midi: 72, beats: 1, chord: [50, 57, 60, 65], vel: 0.78 },
      { midi: 74, beats: 1, vel: 0.82 },
      { midi: 76, beats: 2, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.88 },
      { midi: 79, beats: 1, chord: [41, 48, 53, 57, 64], vel: 0.88 },
      { midi: 84, beats: 1.5, vel: 0.94 },
      { midi: 83, beats: 0.5, vel: 0.86 },
      { midi: 81, beats: 1, chord: [40, 47, 52, 55, 59], pad: [52, 55], vel: 0.88 },
      { midi: 79, beats: 1, vel: 0.82 },
      { midi: 76, beats: 1, chord: [43, 50, 55, 59, 64], vel: 0.8 },
      { midi: 74, beats: 1, vel: 0.78 },
      { midi: 72, beats: 3, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.88 },
      { beats: 1 },
    ],
  },
  'april-spring': {
    id: 'april-spring',
    badge: '🌈 春日晴空',
    subtitle: '陽光草地・微風白雲與彩虹好心情',
    songTitle: '咖啡館的春陽・薩蒂風鋼琴曲',
    headerGradient: 'linear-gradient(135deg, #0369A1 0%, #0284C7 55%, #0D9488 100%)',
    bannerGradient: 'linear-gradient(120deg, rgba(3,105,161,0.92), rgba(13,148,136,0.88), rgba(16,185,129,0.86))',
    pageGradientLight:
      'linear-gradient(165deg, #E0F2FE 0%, #CCFBF1 46%, #ECFCCB 82%, #F0FDFA 100%)',
    pageGradientDark:
      'linear-gradient(165deg, #10212B 0%, #1C1917 50%, #102622 100%)',
    particleColors: ['#38BDF8', '#34D399', '#FBBF24', '#A78BFA'],
    motionMode: 'float',
    bpm: 100,
    // Satie Gymnopedie No. 1 inspired soothing 3/4 cafe piano (Gmaj7 - Dmaj7)
    steps: [
      { chord: [43, 54, 59, 62], pad: [59, 62], beats: 1 },
      { midi: 78, beats: 1, vel: 0.78 },
      { midi: 81, beats: 1, vel: 0.84 },
      { midi: 79, beats: 1, chord: [50, 57, 61, 66], pad: [57, 61], vel: 0.82 },
      { midi: 78, beats: 1, vel: 0.76 },
      { midi: 73, beats: 1, vel: 0.72 },
      { midi: 71, beats: 1, chord: [43, 54, 59, 62], pad: [59, 62], vel: 0.78 },
      { midi: 73, beats: 1, vel: 0.8 },
      { midi: 74, beats: 1, vel: 0.84 },
      { midi: 69, beats: 3, chord: [50, 57, 61, 66], pad: [57, 66], vel: 0.82 },
      { chord: [43, 54, 59, 62], pad: [59, 62], beats: 1 },
      { midi: 78, beats: 1, vel: 0.78 },
      { midi: 81, beats: 1, vel: 0.84 },
      { midi: 79, beats: 1, chord: [50, 57, 61, 66], pad: [57, 61], vel: 0.82 },
      { midi: 78, beats: 1, vel: 0.76 },
      { midi: 73, beats: 1, vel: 0.72 },
      { midi: 71, beats: 1, chord: [40, 47, 52, 59, 62], pad: [52, 59], vel: 0.78 },
      { midi: 73, beats: 1, vel: 0.8 },
      { midi: 74, beats: 1, vel: 0.84 },
      { midi: 74, beats: 3, chord: [50, 57, 62, 66], pad: [57, 66], vel: 0.86 },
    ],
  },
  'mothers-day': {
    id: 'mothers-day',
    badge: '💐 溫馨五月',
    subtitle: '康乃馨花語・把最暖的感謝獻給媽媽',
    songTitle: '獻給媽媽的夜曲・溫馨鋼琴搖籃曲',
    headerGradient: 'linear-gradient(135deg, #881337 0%, #E11D48 55%, #F43F5E 100%)',
    bannerGradient: 'linear-gradient(120deg, rgba(159,18,57,0.92), rgba(225,29,72,0.88), rgba(244,114,182,0.88))',
    pageGradientLight:
      'linear-gradient(165deg, #FFE4E6 0%, #FCE7F3 48%, #FFF1F2 82%, #FFFBEB 100%)',
    pageGradientDark:
      'linear-gradient(165deg, #28131B 0%, #1C1917 50%, #261420 100%)',
    particleColors: ['#FB7185', '#F472B6', '#FDA4AF', '#FBBF24'],
    motionMode: 'float',
    bpm: 98,
    // Brahms' Lullaby warm piano nocturne in C major
    steps: [
      { midi: 76, beats: 0.5, chord: [48, 55, 60, 64], vel: 0.76 },
      { midi: 76, beats: 0.5, vel: 0.74 },
      { midi: 79, beats: 2, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.88 },
      { midi: 76, beats: 0.5, vel: 0.76 },
      { midi: 76, beats: 0.5, vel: 0.74 },
      { midi: 79, beats: 2, chord: [45, 52, 57, 60, 64], pad: [57, 64], vel: 0.86 },
      { midi: 76, beats: 0.5, vel: 0.76 },
      { midi: 79, beats: 0.5, vel: 0.8 },
      { midi: 84, beats: 1, chord: [41, 48, 53, 57, 60], pad: [53, 60], vel: 0.92 },
      { midi: 83, beats: 1.5, vel: 0.86 },
      { midi: 81, beats: 0.5, vel: 0.8 },
      { midi: 81, beats: 1, chord: [50, 57, 60, 65], vel: 0.82 },
      { midi: 79, beats: 1, vel: 0.78 },
      { midi: 74, beats: 0.5, chord: [43, 50, 55, 59, 65], vel: 0.76 },
      { midi: 76, beats: 0.5, vel: 0.78 },
      { midi: 77, beats: 1, vel: 0.84 },
      { midi: 74, beats: 1, vel: 0.76 },
      { midi: 74, beats: 0.5, vel: 0.74 },
      { midi: 76, beats: 0.5, vel: 0.76 },
      { midi: 77, beats: 2, chord: [43, 50, 55, 59, 64], pad: [55, 59], vel: 0.84 },
      { midi: 74, beats: 0.5, vel: 0.76 },
      { midi: 77, beats: 0.5, vel: 0.8 },
      { midi: 83, beats: 0.5, chord: [48, 55, 60, 64], vel: 0.88 },
      { midi: 81, beats: 0.5, vel: 0.84 },
      { midi: 79, beats: 1, vel: 0.82 },
      { midi: 83, beats: 1, vel: 0.86 },
      { midi: 84, beats: 3, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.9 },
      { beats: 1 },
    ],
  },
  'dragon-boat': {
    id: 'dragon-boat',
    badge: '🌿 端午佳節',
    subtitle: '翠竹搖曳・初夏綠意沁涼微風',
    songTitle: '竹林聽風・東方抒情鋼琴曲',
    headerGradient: 'linear-gradient(135deg, #064E3B 0%, #059669 55%, #0D9488 100%)',
    bannerGradient: 'linear-gradient(120deg, rgba(6,95,70,0.92), rgba(5,150,105,0.88), rgba(13,148,136,0.86))',
    pageGradientLight:
      'linear-gradient(165deg, #D1FAE5 0%, #ECFDF5 45%, #CCFBF1 82%, #F0FDF4 100%)',
    pageGradientDark:
      'linear-gradient(165deg, #0F231C 0%, #1C1917 50%, #0E2320 100%)',
    particleColors: ['#10B981', '#34D399', '#14B8A6', '#6EE7B7'],
    motionMode: 'fall',
    bpm: 108,
    steps: [
      { midi: 74, beats: 1, chord: [50, 57, 62, 66, 69], pad: [57, 62], vel: 0.82 },
      { midi: 76, beats: 0.5, vel: 0.78 },
      { midi: 78, beats: 0.5, vel: 0.82 },
      { midi: 81, beats: 1.5, chord: [47, 54, 59, 62, 66], pad: [59, 66], vel: 0.88 },
      { midi: 78, beats: 0.5, vel: 0.8 },
      { midi: 76, beats: 1, vel: 0.78 },
      { midi: 74, beats: 1, vel: 0.76 },
      { midi: 71, beats: 2, chord: [43, 50, 55, 59, 62], pad: [55, 59], vel: 0.8 },
      { midi: 74, beats: 1, chord: [45, 52, 57, 62, 64], vel: 0.82 },
      { midi: 78, beats: 1, vel: 0.86 },
      { midi: 81, beats: 1, chord: [50, 57, 62, 66], vel: 0.9 },
      { midi: 86, beats: 1, vel: 0.92 },
      { midi: 81, beats: 1.5, chord: [47, 54, 59, 62, 66], pad: [59, 62], vel: 0.88 },
      { midi: 78, beats: 0.5, vel: 0.8 },
      { midi: 76, beats: 2, chord: [45, 52, 57, 62, 64], pad: [57, 64], vel: 0.84 },
      { midi: 78, beats: 1, chord: [43, 50, 55, 59, 62], vel: 0.84 },
      { midi: 76, beats: 0.5, vel: 0.78 },
      { midi: 74, beats: 0.5, vel: 0.76 },
      { midi: 71, beats: 1, chord: [45, 52, 57, 61, 64], vel: 0.78 },
      { midi: 69, beats: 1, vel: 0.74 },
      { midi: 74, beats: 3, chord: [50, 57, 62, 66, 69], pad: [57, 62], vel: 0.88 },
      { beats: 1 },
    ],
  },
  'midsummer-ocean': {
    id: 'midsummer-ocean',
    badge: '🌊 盛夏海風',
    subtitle: '碧海藍天・盛夏浪花與陽光燦爛',
    songTitle: '盛夏海浪・清新海邊鋼琴曲',
    headerGradient: 'linear-gradient(135deg, #0C4A6E 0%, #0284C7 55%, #06B6D4 100%)',
    bannerGradient: 'linear-gradient(120deg, rgba(14,116,144,0.92), rgba(2,132,199,0.88), rgba(6,182,212,0.86))',
    pageGradientLight:
      'linear-gradient(165deg, #E0F2FE 0%, #CFFAFE 46%, #DBEAFE 84%, #F0F9FF 100%)',
    pageGradientDark:
      'linear-gradient(165deg, #0D1E2E 0%, #1C1917 50%, #0E222B 100%)',
    particleColors: ['#06B6D4', '#38BDF8', '#60A5FA', '#FBBF24'],
    motionMode: 'float',
    bpm: 118,
    steps: [
      { midi: 72, beats: 0.5, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.8 },
      { midi: 76, beats: 0.5, vel: 0.84 },
      { midi: 79, beats: 0.5, vel: 0.88 },
      { midi: 84, beats: 1.5, chord: [47, 55, 59, 62, 67], pad: [59, 67], vel: 0.92 },
      { midi: 83, beats: 0.5, vel: 0.84 },
      { midi: 81, beats: 0.5, vel: 0.82 },
      { midi: 79, beats: 1.5, chord: [45, 52, 57, 60, 64], pad: [57, 64], vel: 0.86 },
      { midi: 77, beats: 0.5, vel: 0.8 },
      { midi: 79, beats: 0.5, vel: 0.82 },
      { midi: 81, beats: 1, chord: [41, 48, 53, 57, 60], vel: 0.88 },
      { midi: 76, beats: 1, vel: 0.82 },
      { midi: 74, beats: 2, chord: [43, 50, 55, 59, 62], pad: [55, 59], vel: 0.8 },
      { midi: 72, beats: 0.5, chord: [48, 55, 60, 64, 67], vel: 0.8 },
      { midi: 76, beats: 0.5, vel: 0.84 },
      { midi: 79, beats: 0.5, vel: 0.88 },
      { midi: 84, beats: 1.5, chord: [45, 52, 57, 60, 64], pad: [57, 64], vel: 0.92 },
      { midi: 81, beats: 0.5, vel: 0.84 },
      { midi: 79, beats: 0.5, vel: 0.82 },
      { midi: 76, beats: 1.5, chord: [41, 48, 53, 57, 64], vel: 0.84 },
      { midi: 74, beats: 0.5, vel: 0.78 },
      { midi: 76, beats: 0.5, vel: 0.8 },
      { midi: 74, beats: 1, chord: [43, 50, 55, 59, 62], vel: 0.78 },
      { midi: 72, beats: 3, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.88 },
      { beats: 1 },
    ],
  },
  'fathers-day': {
    id: 'fathers-day',
    badge: '🌻 感恩八月',
    subtitle: '向日葵暖陽・感謝爸爸一路守護陪伴',
    songTitle: '卡農變奏・陽光抒情鋼琴曲',
    headerGradient: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 52%, #0284C7 100%)',
    bannerGradient: 'linear-gradient(120deg, rgba(30,58,138,0.92), rgba(37,99,235,0.88), rgba(217,119,6,0.86))',
    pageGradientLight:
      'linear-gradient(165deg, #DBEAFE 0%, #FEF3C7 48%, #E0E7FF 84%, #FFFBEB 100%)',
    pageGradientDark:
      'linear-gradient(165deg, #151C2F 0%, #1C1917 50%, #211D15 100%)',
    particleColors: ['#F59E0B', '#3B82F6', '#FBBF24', '#60A5FA'],
    motionMode: 'float',
    bpm: 104,
    // Pachelbel Canon flowing piano ballad in C major
    steps: [
      { midi: 76, beats: 2, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.86 },
      { midi: 74, beats: 2, chord: [43, 50, 55, 59, 62], pad: [55, 59], vel: 0.84 },
      { midi: 72, beats: 2, chord: [45, 52, 57, 60, 64], pad: [57, 60], vel: 0.82 },
      { midi: 71, beats: 2, chord: [40, 47, 52, 55, 59], pad: [52, 59], vel: 0.8 },
      { midi: 69, beats: 2, chord: [41, 48, 53, 57, 60], pad: [53, 57], vel: 0.82 },
      { midi: 67, beats: 2, chord: [36, 48, 55, 60, 64], pad: [48, 55], vel: 0.8 },
      { midi: 69, beats: 2, chord: [41, 48, 53, 57, 60], pad: [53, 57], vel: 0.84 },
      { midi: 71, beats: 2, chord: [43, 50, 55, 59, 62], pad: [55, 59], vel: 0.86 },
      { midi: 76, beats: 1, chord: [48, 55, 60, 64], vel: 0.88 },
      { midi: 79, beats: 1, vel: 0.9 },
      { midi: 74, beats: 1, chord: [43, 50, 55, 59], vel: 0.84 },
      { midi: 79, beats: 1, vel: 0.88 },
      { midi: 72, beats: 1, chord: [45, 52, 57, 60], vel: 0.84 },
      { midi: 76, beats: 1, vel: 0.86 },
      { midi: 71, beats: 1, chord: [40, 47, 52, 59], vel: 0.8 },
      { midi: 74, beats: 1, vel: 0.82 },
      { midi: 69, beats: 1, chord: [41, 48, 53, 57], vel: 0.82 },
      { midi: 76, beats: 1, vel: 0.86 },
      { midi: 79, beats: 1, chord: [48, 55, 60, 64], vel: 0.9 },
      { midi: 76, beats: 1, vel: 0.86 },
      { midi: 77, beats: 1, chord: [41, 48, 53, 57], vel: 0.86 },
      { midi: 76, beats: 1, vel: 0.84 },
      { midi: 74, beats: 2, chord: [43, 50, 55, 59, 62], vel: 0.84 },
      { midi: 72, beats: 3, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.9 },
      { beats: 1 },
    ],
  },
  'mid-autumn': {
    id: 'mid-autumn',
    badge: '🌕 中秋團圓',
    subtitle: '花好月圓夜・星光滿天一家人賞月敘舊',
    songTitle: '月光夜曲・德布西風中秋鋼琴',
    headerGradient: 'linear-gradient(135deg, #1E1B4B 0%, #3730A3 55%, #B45309 100%)',
    bannerGradient: 'linear-gradient(120deg, rgba(30,27,75,0.95), rgba(55,48,163,0.9), rgba(180,83,9,0.88))',
    pageGradientLight:
      'linear-gradient(165deg, #E0E7FF 0%, #FEF3C7 48%, #EDE9FE 84%, #FFFBEB 100%)',
    pageGradientDark:
      'linear-gradient(165deg, #121129 0%, #1C1917 50%, #1F1B12 100%)',
    particleColors: ['#FBBF24', '#FDE047', '#818CF8', '#A78BFA'],
    motionMode: 'float',
    bpm: 96,
    // Serene moonlit piano nocturne
    steps: [
      { midi: 72, beats: 1.5, chord: [48, 55, 60, 64, 67], pad: [60, 67], vel: 0.8 },
      { midi: 74, beats: 0.5, vel: 0.76 },
      { midi: 76, beats: 1.5, chord: [45, 52, 57, 60, 64], vel: 0.86 },
      { midi: 79, beats: 0.5, vel: 0.84 },
      { midi: 81, beats: 2, chord: [41, 48, 53, 57, 64], pad: [53, 60], vel: 0.9 },
      { midi: 79, beats: 2, chord: [41, 48, 53, 56, 60], pad: [53, 56], vel: 0.84 },
      { midi: 76, beats: 1.5, chord: [40, 47, 52, 55, 59], vel: 0.82 },
      { midi: 74, beats: 0.5, vel: 0.76 },
      { midi: 72, beats: 1.5, chord: [50, 57, 60, 65], vel: 0.8 },
      { midi: 69, beats: 0.5, vel: 0.74 },
      { midi: 67, beats: 3, chord: [43, 50, 55, 59, 62], pad: [55, 59], vel: 0.82 },
      { beats: 1 },
      { midi: 79, beats: 1.5, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.86 },
      { midi: 81, beats: 0.5, vel: 0.84 },
      { midi: 84, beats: 1.5, chord: [45, 52, 57, 60, 64], vel: 0.92 },
      { midi: 81, beats: 0.5, vel: 0.84 },
      { midi: 79, beats: 2, chord: [41, 48, 53, 57, 64], pad: [53, 60], vel: 0.88 },
      { midi: 76, beats: 2, chord: [40, 47, 52, 55, 59], vel: 0.84 },
      { midi: 74, beats: 1.5, chord: [50, 57, 60, 65], vel: 0.8 },
      { midi: 76, beats: 0.5, vel: 0.78 },
      { midi: 74, beats: 1, chord: [43, 50, 55, 59, 62], vel: 0.78 },
      { midi: 72, beats: 1, vel: 0.74 },
      { midi: 72, beats: 3, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.88 },
      { beats: 1 },
    ],
  },
  'october-autumn': {
    id: 'october-autumn',
    badge: '🍁 金秋雙十',
    subtitle: '楓紅層層・涼爽秋風裡的好時光',
    songTitle: '秋葉漫步・爵士咖啡鋼琴曲',
    headerGradient: 'linear-gradient(135deg, #7C2D12 0%, #C2410C 52%, #B45309 100%)',
    bannerGradient: 'linear-gradient(120deg, rgba(138,58,36,0.94), rgba(194,65,12,0.9), rgba(217,119,6,0.88))',
    pageGradientLight:
      'linear-gradient(165deg, #FFEDD5 0%, #FED7AA 44%, #FEF3C7 82%, #FFF7ED 100%)',
    pageGradientDark:
      'linear-gradient(165deg, #271610 0%, #1C1917 50%, #241911 100%)',
    particleColors: ['#EA580C', '#DC2626', '#D97706', '#F59E0B'],
    motionMode: 'fall',
    bpm: 112,
    // Autumn Leaves inspired jazz-cafe chord progression (Am7 - D9 - Gmaj7 - Cmaj7)
    steps: [
      { midi: 76, beats: 1, chord: [45, 52, 57, 60], vel: 0.8 },
      { midi: 78, beats: 1, vel: 0.84 },
      { midi: 79, beats: 1, vel: 0.88 },
      { midi: 84, beats: 3, chord: [45, 52, 57, 60, 64], pad: [57, 60], vel: 0.92 },
      { midi: 74, beats: 1, chord: [50, 57, 60, 66], vel: 0.8 },
      { midi: 76, beats: 1, vel: 0.84 },
      { midi: 78, beats: 1, vel: 0.88 },
      { midi: 83, beats: 3, chord: [43, 50, 55, 59, 66], pad: [55, 59], vel: 0.9 },
      { midi: 72, beats: 1, chord: [48, 55, 60, 64], vel: 0.8 },
      { midi: 74, beats: 1, vel: 0.84 },
      { midi: 76, beats: 1, vel: 0.88 },
      { midi: 81, beats: 3, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.9 },
      { midi: 71, beats: 1, chord: [47, 54, 57, 63], vel: 0.8 },
      { midi: 75, beats: 1, vel: 0.84 },
      { midi: 78, beats: 1, vel: 0.88 },
      { midi: 79, beats: 3, chord: [40, 47, 52, 55, 59], pad: [52, 59], vel: 0.88 },
      { beats: 1 },
    ],
  },
  'november-harvest': {
    id: 'november-harvest',
    badge: '🌾 暖秋感恩',
    subtitle: '金色銀杏・歲末感恩暖心微光',
    songTitle: '綠袖子・暖秋豎琴與鋼琴',
    headerGradient: 'linear-gradient(135deg, #713F12 0%, #A16207 55%, #D97706 100%)',
    bannerGradient: 'linear-gradient(120deg, rgba(120,53,15,0.92), rgba(180,83,9,0.88), rgba(217,119,6,0.88))',
    pageGradientLight:
      'linear-gradient(165deg, #FEF3C7 0%, #FDE68A 42%, #FFEDD5 82%, #FFFBEB 100%)',
    pageGradientDark:
      'linear-gradient(165deg, #221B11 0%, #1C1917 50%, #241910 100%)',
    particleColors: ['#D97706', '#F59E0B', '#FBBF24', '#B45309'],
    motionMode: 'fall',
    bpm: 104,
    // Greensleeves lyrical 3/4 harp & piano arrangement
    steps: [
      { midi: 69, beats: 1, chord: [45, 52, 57, 60], vel: 0.78 },
      { midi: 72, beats: 2, chord: [45, 52, 57, 60, 64], pad: [57, 60], vel: 0.86 },
      { midi: 74, beats: 1, vel: 0.88 },
      { midi: 76, beats: 1.5, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.9 },
      { midi: 77, beats: 0.5, vel: 0.82 },
      { midi: 76, beats: 1, vel: 0.84 },
      { midi: 74, beats: 2, chord: [43, 50, 55, 59, 62], pad: [55, 59], vel: 0.86 },
      { midi: 71, beats: 1, vel: 0.8 },
      { midi: 67, beats: 1.5, chord: [43, 50, 55, 59], vel: 0.78 },
      { midi: 69, beats: 0.5, vel: 0.76 },
      { midi: 71, beats: 1, vel: 0.8 },
      { midi: 72, beats: 2, chord: [45, 52, 57, 60, 64], pad: [57, 60], vel: 0.86 },
      { midi: 69, beats: 1, vel: 0.8 },
      { midi: 69, beats: 1.5, chord: [41, 48, 53, 57], vel: 0.8 },
      { midi: 68, beats: 0.5, vel: 0.76 },
      { midi: 69, beats: 1, vel: 0.8 },
      { midi: 71, beats: 2, chord: [40, 47, 52, 56, 59], pad: [52, 59], vel: 0.84 },
      { midi: 68, beats: 1, vel: 0.78 },
      { midi: 64, beats: 2, chord: [40, 47, 52, 56], vel: 0.76 },
      { midi: 69, beats: 1, vel: 0.8 },
      { midi: 72, beats: 2, chord: [45, 52, 57, 60, 64], pad: [57, 60], vel: 0.86 },
      { midi: 74, beats: 1, vel: 0.88 },
      { midi: 76, beats: 1.5, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.9 },
      { midi: 77, beats: 0.5, vel: 0.82 },
      { midi: 76, beats: 1, vel: 0.84 },
      { midi: 74, beats: 2, chord: [43, 50, 55, 59, 62], pad: [55, 59], vel: 0.86 },
      { midi: 71, beats: 1, vel: 0.8 },
      { midi: 67, beats: 1.5, chord: [43, 50, 55, 59], vel: 0.78 },
      { midi: 69, beats: 0.5, vel: 0.76 },
      { midi: 71, beats: 1, vel: 0.8 },
      { midi: 72, beats: 1.5, chord: [41, 48, 53, 57, 60], vel: 0.84 },
      { midi: 71, beats: 0.5, vel: 0.78 },
      { midi: 69, beats: 1, vel: 0.76 },
      { midi: 68, beats: 1.5, chord: [40, 47, 52, 56, 59], vel: 0.78 },
      { midi: 66, beats: 0.5, vel: 0.74 },
      { midi: 68, beats: 1, vel: 0.78 },
      { midi: 69, beats: 3, chord: [45, 52, 57, 60, 64], pad: [57, 60], vel: 0.88 },
      { beats: 1 },
    ],
  },
  christmas: {
    id: 'christmas',
    badge: '🎄 聖誕歲末',
    subtitle: '雪花紛飛・暖燈閃耀共享溫馨平安夜',
    songTitle: '平安夜・壁爐溫暖鋼琴曲',
    headerGradient: 'linear-gradient(135deg, #14532D 0%, #166534 45%, #991B1B 100%)',
    bannerGradient: 'linear-gradient(120deg, rgba(20,83,45,0.94), rgba(22,101,52,0.9), rgba(153,27,27,0.9))',
    pageGradientLight:
      'linear-gradient(165deg, #ECFDF5 0%, #E0F2FE 46%, #FFE4E6 84%, #FFF1F2 100%)',
    pageGradientDark:
      'linear-gradient(165deg, #0D1F18 0%, #1C1917 50%, #261418 100%)',
    particleColors: ['#FFFFFF', '#E11D48', '#16A34A', '#FBBF24'],
    motionMode: 'fall',
    bpm: 100,
    // Silent Night 3/4 cozy felt-piano ballad in C major (Cmaj9 - G7sus4 - Fmaj7)
    steps: [
      { midi: 79, beats: 1.5, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.84 },
      { midi: 81, beats: 0.5, vel: 0.82 },
      { midi: 79, beats: 1, vel: 0.8 },
      { midi: 76, beats: 3, chord: [48, 55, 60, 64, 67], pad: [60, 67], vel: 0.84 },
      { midi: 79, beats: 1.5, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.86 },
      { midi: 81, beats: 0.5, vel: 0.82 },
      { midi: 79, beats: 1, vel: 0.8 },
      { midi: 76, beats: 3, chord: [48, 55, 60, 64, 67], pad: [60, 67], vel: 0.84 },
      { midi: 86, beats: 2, chord: [43, 50, 55, 59, 65], pad: [55, 59], vel: 0.92 },
      { midi: 86, beats: 1, vel: 0.88 },
      { midi: 83, beats: 3, chord: [43, 50, 55, 59, 65], pad: [55, 65], vel: 0.9 },
      { midi: 84, beats: 2, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.92 },
      { midi: 84, beats: 1, vel: 0.86 },
      { midi: 79, beats: 3, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.86 },
      { midi: 81, beats: 2, chord: [41, 48, 53, 57, 64], pad: [53, 57], vel: 0.9 },
      { midi: 81, beats: 1, vel: 0.86 },
      { midi: 84, beats: 1.5, chord: [41, 48, 53, 57, 64], vel: 0.92 },
      { midi: 83, beats: 0.5, vel: 0.84 },
      { midi: 81, beats: 1, vel: 0.82 },
      { midi: 79, beats: 1.5, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.86 },
      { midi: 81, beats: 0.5, vel: 0.82 },
      { midi: 79, beats: 1, vel: 0.8 },
      { midi: 76, beats: 3, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.84 },
      { midi: 81, beats: 2, chord: [41, 48, 53, 57, 64], pad: [53, 57], vel: 0.9 },
      { midi: 81, beats: 1, vel: 0.86 },
      { midi: 84, beats: 1.5, chord: [41, 48, 53, 57, 64], vel: 0.92 },
      { midi: 83, beats: 0.5, vel: 0.84 },
      { midi: 81, beats: 1, vel: 0.82 },
      { midi: 79, beats: 1.5, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.86 },
      { midi: 81, beats: 0.5, vel: 0.82 },
      { midi: 79, beats: 1, vel: 0.8 },
      { midi: 76, beats: 3, chord: [45, 52, 57, 60, 64], pad: [57, 64], vel: 0.84 },
      { midi: 86, beats: 2, chord: [43, 50, 55, 59, 65], pad: [55, 59], vel: 0.92 },
      { midi: 86, beats: 1, vel: 0.88 },
      { midi: 89, beats: 1.5, chord: [43, 50, 55, 59, 65], vel: 0.94 },
      { midi: 86, beats: 0.5, vel: 0.84 },
      { midi: 83, beats: 1, vel: 0.82 },
      { midi: 84, beats: 3, chord: [48, 55, 60, 64, 67], pad: [60, 64], vel: 0.92 },
      { midi: 88, beats: 3, chord: [48, 55, 60, 64, 67], pad: [60, 67], vel: 0.88 },
      { midi: 84, beats: 1.5, chord: [43, 50, 55, 59, 65], pad: [55, 59], vel: 0.84 },
      { midi: 79, beats: 0.5, vel: 0.78 },
      { midi: 76, beats: 1, vel: 0.76 },
      { midi: 79, beats: 1.5, chord: [43, 50, 55, 59, 65], vel: 0.78 },
      { midi: 77, beats: 0.5, vel: 0.74 },
      { midi: 74, beats: 1, vel: 0.72 },
      { midi: 72, beats: 4, chord: [48, 55, 60, 64, 67, 72], pad: [60, 64], vel: 0.88 },
    ],
  },
};

/**
 * Determine the festive/seasonal theme for the month of `date`,
 * automatically detecting Lunar New Year (1/1), Dragon Boat (5/5), and Mid-Autumn (8/15).
 */
export function getFestivalThemeForDate(date: Date): FestivalTheme {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const daysInMonth = new Date(year, month, 0).getDate();

  let hasLunarNewYear = false;
  let hasDragonBoat = false;
  let hasMidAutumn = false;

  try {
    for (let day = 1; day <= daysInMonth; day++) {
      const lunar = Solar.fromYmd(year, month, day).getLunar();
      const lm = lunar.getMonth();
      const ld = lunar.getDay();
      if (lm === 1 && ld === 1) hasLunarNewYear = true;
      if (lm === 5 && ld === 5) hasDragonBoat = true;
      if (lm === 8 && ld === 15) hasMidAutumn = true;
    }
  } catch {
    // Fallback to solar month mapping
  }

  if (hasLunarNewYear) return THEMES['lunar-new-year'];
  if (hasDragonBoat) return THEMES['dragon-boat'];
  if (hasMidAutumn) return THEMES['mid-autumn'];

  switch (month) {
    case 1:
      return THEMES['new-year'];
    case 2:
      return THEMES['lantern-spring'];
    case 3:
      return THEMES['cherry-blossom'];
    case 4:
      return THEMES['april-spring'];
    case 5:
      return THEMES['mothers-day'];
    case 6:
      return THEMES['dragon-boat'];
    case 7:
      return THEMES['midsummer-ocean'];
    case 8:
      return THEMES['fathers-day'];
    case 9:
      return THEMES['mid-autumn'];
    case 10:
      return THEMES['october-autumn'];
    case 11:
      return THEMES['november-harvest'];
    case 12:
      return THEMES.christmas;
    default:
      return THEMES['october-autumn'];
  }
}

const SCENE_ACCENT_COLORS: Record<SceneType, string> = {
  'new-year': '#B45309',
  'lunar-new-year': '#DC2626',
  'lantern-spring': '#EA580C',
  'cherry-blossom': '#DB2777',
  'april-spring': '#0284C7',
  'mothers-day': '#E11D48',
  'dragon-boat': '#059669',
  'midsummer-ocean': '#0891B2',
  'fathers-day': '#2563EB',
  'mid-autumn': '#4F46E5',
  'october-autumn': '#C2410C',
  'november-harvest': '#B45309',
  christmas: '#15803D',
};

export function getThemeAccentColor(theme: FestivalTheme): string {
  return SCENE_ACCENT_COLORS[theme.id] || '#EA580C';
}
