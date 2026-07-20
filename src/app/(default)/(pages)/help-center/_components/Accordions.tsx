"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { createDirectus, readItems, readRelation, rest } from "@directus/sdk";
import { ChevronDown } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

export default function Accordions({ topics }: { topics: any[] }) {
  const [selectedTopic, setSelectedTopic] = useState(topics[0] ?? null);
  const [faq, setFaq] = useState<any[]>([]);

  async function getFaq() {
    const client = createDirectus(window.origin + "/api").with(rest());
    const faqs = await client.request(
      readItems("faq", {
        fields: ["*.*.*"],
      })
    );

    setFaq(faqs);
  }

  useEffect(() => {
    getFaq();
  }, []);

  const filteredFaqs = useMemo(
    () => faq.filter((faq) => faq.topic.key === selectedTopic.id),
    [selectedTopic, faq]
  );

  return (
    <div className="flex max-md:flex-col gap-8 pb-8">
      <div className="min-w-[263px] flex flex-col gap-2 max-md:hidden">
        {topics.map((topic, i) => {
          return (
            <button
              key={topic.id}
              onClick={() => setSelectedTopic(topic)}
              className={cn(
                selectedTopic.id == topic.id && "bg-cc-primary",
                "w-full text-left border border-input rounded-lg p-4"
              )}
            >
              <p>{topic.name}</p>
            </button>
          );
        })}
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger className="outline-none md:hidden flex justify-between w-full border border-300 rounded-lg p-4">
          <p>{selectedTopic.name}</p>
          <ChevronDown width={15} />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-[calc(100vw-120px)]">
          {topics.map((topic) => {
            return (
              <DropdownMenuItem
                key={topic.id}
                asChild
                onClick={() => setSelectedTopic(topic)}
                className="cursor-pointer w-full"
              >
                <p>{topic.name}</p>
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>
      <div className="grow">
        <Accordion type="multiple" className="w-full">
          {filteredFaqs.map((item) => {
            return (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger className=" hover:no-underline">
                  {item.statement}
                </AccordionTrigger>
                <AccordionContent>
                  <div dangerouslySetInnerHTML={{ __html: item.description }} />
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </div>
  );
}
