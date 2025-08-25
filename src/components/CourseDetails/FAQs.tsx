"use client";

import { useState } from "react";
import AccordionTable from "../elements/AccordionLayout/AccordionTable";
import FAQsAccordion from "../elements/AccordionLayout/FAQsAccordion";

interface FAQsProps {
  step: number;
}

export default function FAQs({ step }: FAQsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sections = [
    {
      title: "What Does Royalty Free Mean?",
      description: [
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras facilisis faucibus odio arcu duis dui, adipiscing facilisis. Urna, donec turpis egestas volutpat. Quisque nec non amet quis. Varius tellus justo odio parturient mauris curabitur lorem in.",
      ],
    },
    {
      title: "What Does Royalty Free Mean?",
      description: [
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras facilisis faucibus odio arcu duis dui, adipiscing facilisis. Urna, donec turpis egestas volutpat. Quisque nec non amet quis. Varius tellus justo odio parturient mauris curabitur lorem in.",
      ],
    },
    {
      title: "What Does Royalty Free Mean?",
      description: [
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras facilisis faucibus odio arcu duis dui, adipiscing facilisis. Urna, donec turpis egestas volutpat. Quisque nec non amet quis. Varius tellus justo odio parturient mauris curabitur lorem in.",
      ],
    },
    {
      title: "What Does Royalty Free Mean?",
      description: [
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras facilisis faucibus odio arcu duis dui, adipiscing facilisis. Urna, donec turpis egestas volutpat. Quisque nec non amet quis. Varius tellus justo odio parturient mauris curabitur lorem in.",
      ],
    },
  ];

  return (
    <div className="p-[30px] max-sm:p-5">
      <div className="my-2 flex flex-col gap-2">
        {sections.map(({ title, description }, index) => (
          <FAQsAccordion
            key={index}
            title={title}
            closeIt={true}
            setValue={(val) => setOpenIndex(val)}
            customStyle={false}
            hide={false}
            expanded={openIndex === index}
            onChange={() => setOpenIndex(openIndex === index ? null : index)}
          >
            <AccordionTable
              descriptions={description}
              showStep={step}
              currentStep={3}
            />
          </FAQsAccordion>
        ))}
      </div>
    </div>
  );
}
