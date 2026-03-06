import { useState } from "react";
import {
  ChevronDown,
  MessageCircle,
  HelpCircle,
  Zap,
  Shield,
} from "lucide-react";
import { Link } from "react-router-dom";
import { faqCategories, type FAQItem } from "../data/faq";

function getIcon(iconType: string) {
  switch (iconType) {
    case "zap":
      return <Zap className="w-6 h-6" />;
    case "messageCircle":
      return <MessageCircle className="w-6 h-6" />;
    case "helpCircle":
      return <HelpCircle className="w-6 h-6" />;
    case "shield":
      return <Shield className="w-6 h-6" />;
    default:
      return <Zap className="w-6 h-6" />;
  }
}

function AccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border border-muted/20 rounded-2xl overflow-hidden transition-all duration-300">
      <button
        onClick={onToggle}
        className="w-full px-5 py-4 flex items-start justify-between gap-4 hover:bg-muted/5 transition-colors text-left"
      >
        <span className="font-semibold text-foreground flex-1">
          {item.question}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-muted flex-shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className="overflow-hidden transition-all duration-300"
        style={{
          animation: isOpen
            ? "accordionOpen 0.3s ease-out forwards"
            : "accordionClose 0.3s ease-in forwards",
          maxHeight: isOpen ? "500px" : "0",
        }}
      >
        <div className="px-5 py-4 border-t border-muted/10 bg-muted/5 text-sm text-muted leading-relaxed">
          {item.answer}
        </div>
      </div>
    </div>
  );
}

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());
  const [openCategory, setOpenCategory] = useState<string | null>("products");

  const toggleItem = (itemId: string) => {
    setOpenItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="space-y-6">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-foreground">
            Frequently Asked Questions
          </h1>
          <p className="max-w-2xl text-muted leading-relaxed">
            Find answers to common questions about our products, ordering,
            shipping, and quality assurance. Can't find what you're looking for?{" "}
            <Link
              to="/contact"
              className="text-primary hover:text-primary/80 font-medium transition-colors"
            >
              Contact us
            </Link>
            .
          </p>
        </div>
      </div>

      {/* FAQ Accordion Sections */}
      <div className="space-y-8">
        {faqCategories.map((category) => (
          <div key={category.id} className="space-y-4">
            {/* Category Header */}
            <div
              className="flex items-center gap-3 cursor-pointer group transition-all duration-300 hover:scale-[1.01]"
              onClick={() =>
                setOpenCategory(
                  openCategory === category.id ? null : category.id,
                )
              }
            >
              <div
                className={`p-3 rounded-lg ${category.color} transition-all duration-300 group-hover:scale-110`}
              >
                {getIcon(category.iconType)}
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                  {category.title}
                </h2>
                <p className="text-xs text-muted">
                  {category.items.length} questions
                </p>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-muted group-hover:text-foreground transition-all duration-300 ${
                  openCategory === category.id ? "rotate-180" : ""
                }`}
              />
            </div>

            {/* Category Content */}
            <div
              className="space-y-3 pl-12 overflow-hidden transition-all duration-300"
              style={{
                animation:
                  openCategory === category.id
                    ? "accordionOpen 0.3s ease-out forwards"
                    : "accordionClose 0.3s ease-in forwards",
                maxHeight: openCategory === category.id ? "1000px" : "0",
              }}
            >
              {category.items.map((item, index) => (
                <div
                  key={item.id}
                  className="animate-in fade-in slide-in-from-left-4 duration-300"
                  style={{
                    animationDelay:
                      openCategory === category.id ? `${index * 50}ms` : "0ms",
                  }}
                >
                  <AccordionItem
                    item={item}
                    isOpen={openItems.has(item.id)}
                    onToggle={() => toggleItem(item.id)}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* FAQ Stats Section */}
      <div className="grid gap-6 sm:grid-cols-3 pt-12 border-t border-muted/20">
        {[
          {
            value: faqCategories.length,
            label: "Categories",
            description: "Organized by topic for easy navigation.",
          },
          {
            value: faqCategories.reduce(
              (sum, cat) => sum + cat.items.length,
              0,
            ),
            label: "Answers",
            description: "Comprehensive responses to your queries.",
          },
          {
            value: "24/7",
            label: "Available",
            description: "Access answers anytime, anywhere online.",
          },
        ].map((stat, index) => (
          <div
            key={index}
            className="group text-center space-y-3 p-6 rounded-2xl border border-muted/20 bg-muted/5 hover:border-primary/20 hover:bg-primary/5 transition-all duration-300 hover:-translate-y-1"
            style={{
              animation: `fadeInUp 0.6s ease-out ${index * 100}ms both`,
            }}
          >
            <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
              {stat.value}
            </div>
            <h4 className="font-semibold text-foreground">{stat.label}</h4>
            <p className="text-sm text-muted">{stat.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
