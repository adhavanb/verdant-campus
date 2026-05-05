import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, Type, Heading, Image as ImageIcon } from "lucide-react";
import ImageUpload from "@/components/admin/ImageUpload";

type Block = {
  id?: string;
  type: "header" | "paragraph" | "image";
  data: {
    text?: string;
    level?: number;
    url?: string;
    caption?: string;
  };
};

type BlockEditorProps = {
  value: any;
  onChange: (value: any) => void;
};

export default function BlockEditor({ value, onChange }: BlockEditorProps) {
  const [blocks, setBlocks] = useState<Block[]>([]);

  useEffect(() => {
    if (value && Array.isArray(value.blocks)) {
      setBlocks(value.blocks.map((b: any) => ({ ...b, id: b.id || Math.random().toString(36).substr(2, 9) })));
    } else {
      setBlocks([]);
    }
  }, [value]);

  const updateBlocks = (newBlocks: Block[]) => {
    setBlocks(newBlocks);
    onChange({ blocks: newBlocks.map(({ id, ...rest }) => rest) });
  };

  const addBlock = (type: "header" | "paragraph" | "image") => {
    const newBlock: Block = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      data: type === "header" ? { text: "", level: 3 } : type === "image" ? { url: "", caption: "" } : { text: "" }
    };
    updateBlocks([...blocks, newBlock]);
  };

  const updateBlock = (index: number, newData: any) => {
    const newBlocks = [...blocks];
    newBlocks[index].data = { ...newBlocks[index].data, ...newData };
    updateBlocks(newBlocks);
  };

  const removeBlock = (index: number) => {
    const newBlocks = [...blocks];
    newBlocks.splice(index, 1);
    updateBlocks(newBlocks);
  };

  const moveBlock = (index: number, direction: -1 | 1) => {
    if (index + direction < 0 || index + direction >= blocks.length) return;
    const newBlocks = [...blocks];
    const temp = newBlocks[index];
    newBlocks[index] = newBlocks[index + direction];
    newBlocks[index + direction] = temp;
    updateBlocks(newBlocks);
  };

  return (
    <div className="space-y-4 rounded-md border p-4 bg-muted/20">
      <div className="space-y-3">
        {blocks.map((block, i) => (
          <div key={block.id} className="group relative flex gap-3 p-3 bg-card border rounded-lg shadow-sm">
            <div className="flex flex-col gap-1 text-muted-foreground justify-center">
              <button type="button" onClick={() => moveBlock(i, -1)} disabled={i === 0} className="hover:text-foreground disabled:opacity-30">
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.5 3.10355L11.8964 7.5L11.1893 8.20711L7.5 4.51777L3.81066 8.20711L3.10355 7.5L7.5 3.10355Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path></svg>
              </button>
              <button type="button" onClick={() => moveBlock(i, 1)} disabled={i === blocks.length - 1} className="hover:text-foreground disabled:opacity-30">
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.5 11.8964L3.10355 7.5L3.81066 6.79289L7.5 10.4822L11.1893 6.79289L11.8964 7.5L7.5 11.8964Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path></svg>
              </button>
            </div>
            
            <div className="flex-1 space-y-2">
              {block.type === "header" ? (
                <div className="flex gap-2">
                  <Select value={block.data.level?.toString() || "3"} onValueChange={(v) => updateBlock(i, { level: parseInt(v) })}>
                    <SelectTrigger className="w-[100px] bg-background">
                      <SelectValue placeholder="Level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">H1</SelectItem>
                      <SelectItem value="2">H2</SelectItem>
                      <SelectItem value="3">H3</SelectItem>
                      <SelectItem value="4">H4</SelectItem>
                      <SelectItem value="5">H5</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input 
                    value={block.data.text} 
                    onChange={(e) => updateBlock(i, { text: e.target.value })} 
                    placeholder="Heading text..."
                    className="font-bold text-lg bg-background"
                  />
                </div>
              ) : block.type === "image" ? (
                <div className="space-y-2">
                  <ImageUpload 
                    value={block.data.url} 
                    onChange={(url) => updateBlock(i, { url })} 
                    folder="pages" 
                  />
                  <Input 
                    value={block.data.caption || ""} 
                    onChange={(e) => updateBlock(i, { caption: e.target.value })} 
                    placeholder="Image caption (optional)..."
                    className="bg-background text-sm"
                  />
                </div>
              ) : (
                <Textarea 
                  value={block.data.text || ""} 
                  onChange={(e) => updateBlock(i, { text: e.target.value })} 
                  placeholder="Paragraph text..."
                  className="min-h-[80px] bg-background resize-y"
                />
              )}
            </div>

            <Button type="button" variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => removeBlock(i)}>
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ))}
        
        {blocks.length === 0 && (
          <div className="text-center p-6 border border-dashed rounded-lg text-muted-foreground text-sm">
            No content yet. Add a block to get started.
          </div>
        )}
      </div>

      <div className="flex gap-2 pt-2">
        <Button type="button" variant="outline" size="sm" onClick={() => addBlock("header")} className="text-xs">
          <Heading className="w-3.5 h-3.5 mr-2" /> Add Heading
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={() => addBlock("paragraph")} className="text-xs">
          <Type className="w-3.5 h-3.5 mr-2" /> Add Paragraph
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={() => addBlock("image")} className="text-xs">
          <ImageIcon className="w-3.5 h-3.5 mr-2" /> Add Image
        </Button>
      </div>
    </div>
  );
}
