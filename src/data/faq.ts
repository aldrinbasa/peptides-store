export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQCategory {
  id: string;
  title: string;
  iconType: "zap" | "messageCircle" | "helpCircle" | "shield";
  color: string;
  items: FAQItem[];
}

export const faqCategories: FAQCategory[] = [
  {
    id: "products",
    title: "Products & Information",
    iconType: "zap",
    color: "bg-blue-100 text-blue-600",
    items: [
      {
        id: "p1",
        question: "What are peptides and how do they work?",
        answer:
          "Peptides are short chains of amino acids that serve as signaling molecules in the body. They work by binding to specific receptors on cells, triggering specific biological responses. Our peptides are laboratory-verified and designed for research purposes.",
      },
      {
        id: "p2",
        question: "Are your products pharmaceutical grade?",
        answer:
          "All our products undergo rigorous third-party laboratory testing to verify purity, potency, and composition. We provide certificates of analysis for every batch to ensure the highest quality standards.",
      },
      {
        id: "p3",
        question: "What certifications do your products have?",
        answer:
          "Our products include third-party COAs (Certificates of Analysis), quality assurance documentation, and batch verification. You can access all certificates through our Certificate of Analysis page.",
      },
      {
        id: "p4",
        question: "How should peptides be stored?",
        answer:
          "Most peptides should be stored in a cool, dry place away from direct sunlight. Lyophilized peptides should be stored at 2-8°C (refrigerated), while reconstituted solutions may require freezing. Check your product documentation for specific storage instructions.",
      },
    ],
  },
  {
    id: "ordering",
    title: "Ordering & Shipping",
    iconType: "messageCircle",
    color: "bg-emerald-100 text-emerald-600",
    items: [
      {
        id: "o1",
        question: "What payment methods do you accept?",
        answer:
          "We accept all major payment methods including credit cards, debit cards, and digital payment platforms. All transactions are secured with industry-standard encryption.",
      },
      {
        id: "o2",
        question: "How long does shipping take?",
        answer:
          "Standard domestic shipping typically takes 3-5 business days. International orders may take 7-14 business days depending on destination. Express shipping options are available at checkout.",
      },
      {
        id: "o3",
        question: "Do you ship internationally?",
        answer:
          "Yes, we ship to most countries worldwide. International shipping costs and delivery times vary by location. All packages are tracked and insured during transit.",
      },
      {
        id: "o4",
        question: "Can I track my order?",
        answer:
          "Absolutely! You'll receive a tracking number via email once your order ships. You can use this number to track your package in real-time on our tracking page.",
      },
    ],
  },
  {
    id: "returns",
    title: "Returns & Refunds",
    iconType: "helpCircle",
    color: "bg-purple-100 text-purple-600",
    items: [
      {
        id: "r1",
        question: "What is your return policy?",
        answer:
          "We offer a 30-day money-back guarantee on all unopened products. Items must be in original condition and packaging. Contact our support team to initiate a return.",
      },
      {
        id: "r2",
        question: "How long does a refund take?",
        answer:
          "Once we receive and inspect your return, refunds are typically processed within 5-7 business days. The refund will be credited to your original payment method.",
      },
      {
        id: "r3",
        question: "Are there any restocking fees?",
        answer:
          "No, we don't charge restocking fees. Returns are completely free for qualifying items within our 30-day window.",
      },
      {
        id: "r4",
        question: "What if my product arrives damaged?",
        answer:
          "Contact us immediately with photos of the damage and your order number. We'll arrange a replacement or refund right away, no questions asked.",
      },
    ],
  },
  {
    id: "quality",
    title: "Quality & Safety",
    iconType: "shield",
    color: "bg-amber-100 text-amber-600",
    items: [
      {
        id: "q1",
        question: "How do you ensure product quality?",
        answer:
          "Every batch undergoes third-party laboratory testing for purity, potency, and composition. We maintain strict quality control protocols and provide transparent documentation.",
      },
      {
        id: "q2",
        question: "Are products tested for contaminants?",
        answer:
          "Yes, all products are tested for heavy metals, microbial contamination, and other potential contaminants. Full testing results are available in our COAs.",
      },
      {
        id: "q3",
        question: "What is your quality guarantee?",
        answer:
          "We guarantee that all products meet the specifications listed on our website. If any product fails to meet these standards, we'll provide a full refund or replacement.",
      },
      {
        id: "q4",
        question: "How often are products tested?",
        answer:
          "Every production batch is tested before release. We also conduct regular retesting of shelf stock to ensure long-term quality and stability.",
      },
    ],
  },
];
