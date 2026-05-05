import React from "react";

type Block = {
  type: "header" | "paragraph" | "image";
  data: {
    text?: string;
    level?: number;
    url?: string;
    caption?: string;
  };
};

interface BlockRendererProps {
  blocks: Block[];
}

export default function BlockRenderer({ blocks }: BlockRendererProps) {
  if (!blocks || !Array.isArray(blocks)) return null;

  return (
    <div className="space-y-8">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "header":
            const HeaderTag = `h${block.data.level || 3}` as keyof JSX.IntrinsicElements;
            const headerClasses = {
              1: "text-4xl lg:text-5xl font-bold text-agri-deep",
              2: "text-3xl lg:text-4xl font-bold text-agri-deep",
              3: "text-2xl lg:text-3xl font-bold text-agri-deep",
              4: "text-xl lg:text-2xl font-bold text-agri-deep",
              5: "text-lg lg:text-xl font-bold text-agri-deep",
            }[block.data.level || 3];
            
            return (
              <HeaderTag key={i} className={`font-heading ${headerClasses}`}>
                {block.data.text}
              </HeaderTag>
            );
            
          case "paragraph":
            return (
              <p key={i} className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">
                {block.data.text}
              </p>
            );
            
          case "image":
            return (
              <figure key={i} className="space-y-3">
                <div className="rounded-2xl overflow-hidden border shadow-sm">
                  <img 
                    src={block.data.url} 
                    alt={block.data.caption || ""} 
                    className="w-full h-auto max-h-[600px] object-cover"
                  />
                </div>
                {block.data.caption && (
                  <figcaption className="text-sm text-center text-muted-foreground italic">
                    {block.data.caption}
                  </figcaption>
                )}
              </figure>
            );
            
          default:
            return null;
        }
      })}
    </div>
  );
}
