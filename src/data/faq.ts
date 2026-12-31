export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CONTACT_FAQS: FaqItem[] = [
  {
    id: 'best-masala-shop-palanpur-jalotra',
    question: 'Which is the best masala shop for pure spices in Palanpur and Jalotra?',
    answer:
      'JP Masala Jalotra, located beside Sawan Hotel on the Palanpur–Ambaji Highway (NH58) in Jalotra, is a trusted destination for 100% pure, freshly ground spices. We supply chemical-free Guntur Reshampatti chilli powder, Selam turmeric powder (Selam Haldar), dhana-jeeru, and Unjha cumin directly from our grinding unit.',
  },
  {
    id: 'current-prices-mandi-rates',
    question: 'What are the current prices for Reshampatti chilli powder and other spices at JP Masala Jalotra?',
    answer:
      "Spice prices fluctuate based on Guntur and Unjha mandi rates. At JP Masala Jalotra, you get direct mill-fresh rates on retail packs (250g, 500g, 1kg) and wholesale bulk packs (5kg+). Message us directly on WhatsApp at +91 95129 73027 for today's latest retail and wholesale rate list.",
  },
  {
    id: 'wholesale-hotels-dhabas-caterers',
    question: 'Does JP Masala Jalotra supply wholesale spices for hotels, dhabas, and caterers in Palanpur?',
    answer:
      'Yes. JP Masala Jalotra is a reliable chilli powder manufacturer and wholesale spices supplier in Palanpur and Banaskantha. We supply freshly ground spices in 5kg, 10kg, and 25kg+ bulk packing at special wholesale rates for hotels, restaurants, dhabas, caterers, and kirana retailers.',
  },
  {
    id: 'open-on-sundays-palanpur',
    question: 'Is JP Masala Jalotra open on Sundays near Palanpur?',
    answer:
      'Yes! While many spice shops in Palanpur remain closed on Sundays, JP Masala Jalotra is open every day—including Sundays—from 8:00 AM to 8:00 PM, making it convenient for working families and Ambaji Highway travellers to buy fresh spices anytime.',
  },
  {
    id: 'pure-no-artificial-colours',
    question: 'Are JP Masala Jalotra spices 100% pure with no artificial colours or fillers?',
    answer:
      'Absolutely. All JP Masala Jalotra spices are 100% pure with zero artificial colours, starch, or chemical additives. We grind our spices in small weekly batches to preserve their natural colour, essential oils, aroma, and authentic taste.',
  },
  {
    id: 'areas-served-palanpur-banaskantha',
    question: 'Which areas does JP Masala Jalotra serve around Palanpur and Banaskantha?',
    answer:
      'Our shop and unit are on NH58 in Jalotra, and we serve retail and wholesale customers across Palanpur, Jalotra, Vadgam, Chhapi, Ambaji, Danta, Kheralu, Satlasana, Chitrasani, Gola, Malan, Vansol, and surrounding Banaskantha villages.',
  },
  {
    id: 'reshampatti-teja-kashmiri-difference',
    question:
      'What is the difference between Reshampatti, Teja, and Kashmiri chilli powder? Which is best for home use?',
    answer:
      'Guntur Reshampatti offers balanced medium heat and a rich natural red colour, making it the top choice for daily Gujarati cooking. Guntur Teja is best for those who prefer strong heat, while Kashmiri chilli is ideal for a deep red colour with very mild pungency.',
  },
  {
    id: 'check-rates-order-from-home',
    question: "How can I check today's rates or place an order from home?",
    answer:
      "You can message us directly on WhatsApp at +91 95129 73027 or click any WhatsApp button on our website to get today's retail (250g, 500g, 1kg) and 5kg+ wholesale prices and book your order.",
  },
];

export const WHOLESALE_ADVANTAGES = [
  {
    numeral: '01',
    title: 'Weekly Small-Batch Fresh Grinding',
    description:
      'No warehouse-old ground stock. Raw spices are sun-dried, cleaned, and freshly ground in small weekly batches before dispatch.',
  },
  {
    numeral: '02',
    title: 'Bulk Packing (5 kg+ Options)',
    description:
      'Practical bulk packing prepared specifically for hotels, catering kitchens, and kirana retailers across Banaskantha.',
  },
  {
    numeral: '03',
    title: 'Consistent Grade-A Variety-Wise Batches',
    description:
      'Teja, Reshampatti, Kashmiri, Selam Turmeric Powder (Selam Haldar), Dhana-Jeeru, and Garam Masala are processed in separate batches for steady colour and heat.',
  },
] as const;

export const WHOLESALE_QUANTITY_OPTIONS = [
  '5 kg – 10 kg',
  '10 kg – 25 kg',
  '25 kg – 50 kg',
  '50 kg+',
  'Mixed Assorted Bulk Order',
] as const;
