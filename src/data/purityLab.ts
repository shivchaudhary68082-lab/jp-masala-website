export type PuritySpiceId = 'chilli' | 'turmeric' | 'cumin';
export type PurityTestMode = 'pure' | 'adulterated';

export interface PurityOutcome {
  titleEn: string;
  titleGu: string;
  messageEn: string;
  messageGu: string;
  waterFill: string;
  waterOpacity: number;
  streakColor: string;
  streakOpacity: number;
  cloudOpacity: number;
  sedimentColor: string;
  sedimentOpacity: number;
  particleColor: string;
  particleAltColor: string;
  particleShape: 'flake' | 'dust' | 'seed';
}

export interface PuritySpiceConfig {
  id: PuritySpiceId;
  labelEn: string;
  labelGu: string;
  swatchClass: string;
  pure: PurityOutcome;
  adulterated: PurityOutcome;
}

export const PURITY_LAB_SPICES: PuritySpiceConfig[] = [
  {
    id: 'chilli',
    labelEn: 'Chilli',
    labelGu: 'મરચું',
    swatchClass: 'bg-brand-red',
    pure: {
      titleEn: 'Clear Water · Pure Settle',
      titleGu: 'સાફ પાણી · શુદ્ધ મરચું',
      messageEn:
        'Water stays clear! Pure Guntur chilli settles slowly at the bottom without leaving artificial red streaks.',
      messageGu:
        'પાણી એકદમ સાફ રહે છે! શુદ્ધ ગુંટૂર મરચું કૃત્રિમ લાલ રંગ છોડ્યા વગર ધીમેથી તળિયે બેસે છે.',
      waterFill: '#dff0f6',
      waterOpacity: 0.24,
      streakColor: 'transparent',
      streakOpacity: 0,
      cloudOpacity: 0,
      sedimentColor: '#8d241b',
      sedimentOpacity: 0.92,
      particleColor: '#a62e24',
      particleAltColor: '#751f17',
      particleShape: 'flake',
    },
    adulterated: {
      titleEn: 'Artificial Dye Streaks Detected',
      titleGu: 'કૃત્રિમ લાલ રંગની લીટીઓ',
      messageEn:
        'Warning! Artificially coloured chilli leaves immediate red dye streaks in water.',
      messageGu:
        'સાવધાન! કેમિકલ કલરવાળું મરચું પાણીમાં નાખતા જ લાલ રંગની લીટીઓ છોડે છે.',
      waterFill: '#d92626',
      waterOpacity: 0.62,
      streakColor: '#ff2b2b',
      streakOpacity: 0.85,
      cloudOpacity: 0.45,
      sedimentColor: '#b31b1b',
      sedimentOpacity: 0.72,
      particleColor: '#e02424',
      particleAltColor: '#991b1b',
      particleShape: 'flake',
    },
  },
  {
    id: 'turmeric',
    labelEn: 'Turmeric',
    labelGu: 'હળદર',
    swatchClass: 'bg-brand-gold',
    pure: {
      titleEn: 'Light Natural Yellow Tint',
      titleGu: 'હળવો કુદરતી પીળો રંગ',
      messageEn:
        'Pure Selam turmeric (Selam Haldar) gives a light natural yellow tint and settles evenly at the bottom.',
      messageGu:
        'શુદ્ધ સાલેમ હળદર પાણીમાં હળવો કુદરતી પીળો રંગ આપે છે અને તળિયે સરખું બેસી જાય છે.',
      waterFill: '#e6c15a',
      waterOpacity: 0.34,
      streakColor: 'transparent',
      streakOpacity: 0,
      cloudOpacity: 0.08,
      sedimentColor: '#c48f1d',
      sedimentOpacity: 0.9,
      particleColor: '#d7a638',
      particleAltColor: '#b07e16',
      particleShape: 'dust',
    },
    adulterated: {
      titleEn: 'Dark Cloudy Orange Water',
      titleGu: 'ઘાટું નારંગી અને ડહોળું પાણી',
      messageEn:
        'Adulterated turmeric with artificial dyes or starch turns water dark orange and cloudy.',
      messageGu:
        'ભેળસેળવાળી હળદરમાં કેમિકલ કે મકાઈનો લોટ હોવાથી પાણી ઘાટું નારંગી અને ડહોળું બની જાય છે.',
      waterFill: '#c95d10',
      waterOpacity: 0.78,
      streakColor: '#f57c00',
      streakOpacity: 0.8,
      cloudOpacity: 0.72,
      sedimentColor: '#9e4408',
      sedimentOpacity: 0.75,
      particleColor: '#e67e22',
      particleAltColor: '#a84300',
      particleShape: 'dust',
    },
  },
  {
    id: 'cumin',
    labelEn: 'Cumin',
    labelGu: 'જીરું',
    swatchClass: 'bg-[#7d6245]',
    pure: {
      titleEn: 'Clean Water · Pure Aroma',
      titleGu: 'સાફ પાણી · અસલ સુગંધ',
      messageEn:
        'Pure cumin keeps water clean and releases fresh natural aroma when rubbed in your palm.',
      messageGu:
        'અસલ જીરું હથેળીમાં મસળતા જ તાજી સુગંધ આપે છે અને પાણી સાફ રહે છે.',
      waterFill: '#dff0f6',
      waterOpacity: 0.24,
      streakColor: 'transparent',
      streakOpacity: 0,
      cloudOpacity: 0,
      sedimentColor: '#5c442c',
      sedimentOpacity: 0.9,
      particleColor: '#6b4f33',
      particleAltColor: '#4e3721',
      particleShape: 'seed',
    },
    adulterated: {
      titleEn: 'Murky Charcoal-Black Water',
      titleGu: 'કાળું-મેલું ડહોળું પાણી',
      messageEn:
        'Charcoal-coated fake cumin turns water and palms muddy black.',
      messageGu:
        'કોલસાનો રંગ ચઢાવેલું નકલી જીરું હાથ અને પાણીને કાળા-મેલા કરી નાખે છે.',
      waterFill: '#1e1f21',
      waterOpacity: 0.82,
      streakColor: '#0e0f10',
      streakOpacity: 0.88,
      cloudOpacity: 0.78,
      sedimentColor: '#111214',
      sedimentOpacity: 0.9,
      particleColor: '#252629',
      particleAltColor: '#121314',
      particleShape: 'seed',
    },
  },
];
