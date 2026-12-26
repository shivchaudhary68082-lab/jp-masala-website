export interface GalleryPhotoItem {
  id: string;
  title: string;
  titleGu: string;
  placeholderLabel: string;
  alt: string;
  /** Optional real image URL or ES-imported static asset once studio photography is ready. */
  src?: string;
}

export const BRAND_GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: 'retail-pouches',
    title: 'Retail Zip-Lock Pouches',
    titleGu: 'રિટેલ ઝિપ-લોક પાઉચ',
    placeholderLabel: '[REAL PHOTO: Retail Transparent-Window Zip-Lock Pouches]',
    alt: 'JP Masala retail transparent-window zip-lock spice pouches',
  },
  {
    id: 'whole-red-chillies',
    title: 'Grade-A Whole Red Chillies',
    titleGu: 'ગ્રેડ-A આખા લાલ મરચાં',
    placeholderLabel: '[REAL PHOTO: Hand-Selected Grade-A Whole Red Chillies]',
    alt: 'Hand-selected Grade-A whole red chillies sourced for JP Masala',
  },
  {
    id: 'sun-drying-process',
    title: 'Natural Sun-Drying',
    titleGu: 'કુદરતી તડકામાં સૂકવણી',
    placeholderLabel: '[REAL PHOTO: Natural Sun-Drying Process]',
    alt: 'Whole spices undergoing natural sun-drying before cleaning and grinding',
  },
  {
    id: 'ground-spice-texture',
    title: 'Fresh Ground Texture',
    titleGu: 'દર અઠવાડિયે તાજું દળેલું',
    placeholderLabel: '[REAL PHOTO: Weekly Fresh Ground Spice Texture]',
    alt: 'Close-up of weekly fresh ground JP Masala spice powder texture',
  },
  {
    id: 'bulk-wholesale-packing',
    title: 'Bulk Wholesale Packing',
    titleGu: 'હોલસેલ અને બલ્ક પેકિંગ',
    placeholderLabel: '[REAL PHOTO: Bulk Wholesale Packing]',
    alt: 'JP Masala bulk wholesale sacks and packing for hotels and kirana stores',
  },
  {
    id: 'nh58-storefront',
    title: 'Storefront on NH58 Jalotra',
    titleGu: 'NH58 જલોતરા શોપ',
    placeholderLabel: '[REAL PHOTO: JP Masala Storefront on NH58 Jalotra]',
    alt: 'JP Masala storefront beside Sawan Hotel on NH58 Jalotra, Banaskantha',
  },
];
