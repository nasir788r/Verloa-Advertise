import React from "react";
import Accordian from "@/components/ui/Accordian";

// Real, agency-relevant FAQ content (replaces leftover template copy).
const faqs = [
  {
    question: "What services does Velora Advertise provide?",
    answer:
      "We offer TikTok Marketing, Snapchat Marketing, Meta Ads, Google Ads, SEO and Website Development, all built around your goals and audience.",
  },
  {
    question: "How do you start a project?",
    answer:
      "We start with a free strategy call to understand your business, goals and audience, then put together a tailored plan before any work begins.",
  },
  {
    question: "Do you work with small businesses?",
    answer:
      "Yes. We work with ambitious businesses of every size, from local businesses to growing e-commerce and SaaS brands.",
  },
  {
    question: "How do you measure campaign performance?",
    answer:
      "We track the metrics that matter for your goals, leads, conversions and cost per acquisition, and report on them with clear, transparent data.",
  },
  {
    question: "How long does it take to see results?",
    answer:
      "It depends on the channel. Paid campaigns can show early signals within days, while SEO and organic growth typically build over a few months.",
  },
];

const Faquestions = () => {
  return (
    <div className="grid md:grid-cols-2 items-start gap-x-5 gap-y-3 mx-5 lg:mx-0">
      {faqs.map((faq) => (
        <Accordian
          key={faq.question}
          question={faq.question}
          answer={faq.answer}
        />
      ))}
    </div>
  );
};

export default Faquestions;
