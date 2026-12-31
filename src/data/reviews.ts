export interface CustomerReviewItem {
  id: string;
  customerName: string;
  productTried: string;
  quote: string;
  source: 'Verified Google Review';
}

/**
 * Real verified Google Business Profile reviews for JP Masala Jalotra.
 * Lightly tidied for clean spelling while preserving exact names and real feedback.
 */
export const CUSTOMER_REVIEWS: CustomerReviewItem[] = [
  {
    id: 'review-harmesh-chaudhary',
    customerName: 'Harmesh Chaudhary',
    productTried: '5kg Wholesale Spices',
    quote:
      'Great experience ordering 5kg wholesale spices from JP Masala. Weekly freshly ground spices — thank you JP Masala.',
    source: 'Verified Google Review',
  },
  {
    id: 'review-tushar-chaudhary',
    customerName: 'Tushar Chaudhary',
    productTried: 'Reshampatti Chilli & Turmeric Powder',
    quote: 'Reshampatti chilli powder and turmeric powder are fresh and high quality.',
    source: 'Verified Google Review',
  },
  {
    id: 'review-rakesh-chaudhary',
    customerName: 'Rakesh Chaudhary',
    productTried: 'Pure Spices • NH58 Jalotra',
    quote:
      'Better than any branded packed masala in Palanpur. Palanpur–Ambaji Highway famous spice shop with good quality.',
    source: 'Verified Google Review',
  },
  {
    id: 'review-chaudhary-bhala-bhai',
    customerName: 'Chaudhary Bhala Bhai',
    productTried: 'Pure Spice Range',
    quote:
      'Thank you for sharing premium spices. Good product and better than any branded packet masala.',
    source: 'Verified Google Review',
  },
  {
    id: 'review-nivay-barot',
    customerName: 'Nivay Barot',
    productTried: 'Pure Spice Range',
    quote: 'Good product and better than any branded packet masala.',
    source: 'Verified Google Review',
  },
];
