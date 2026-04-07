import { NodeProps, useReactFlow } from "@xyflow/react";
import { BaseNodeWrapper } from "./BaseNodeWrapper";
import { Image as ImageIcon, Upload } from "lucide-react";
import { useRef } from "react";

export function ImageNode({ id, data, ...props }: NodeProps) {
  const { updateNodeData } = useReactFlow();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateNodeData(id, { imageUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const imageUrl = data.imageUrl as string | undefined;

  return (
    <BaseNodeWrapper id={id} data={data} {...props} className="overflow-hidden bg-slate-50 dark:bg-zinc-900/50 border-dashed border-2 border-zinc-300 dark:border-zinc-800 rounded-2xl flex flex-col items-center justify-center relative group/img">
      {imageUrl ? (
        <img src={imageUrl} alt="Uploaded" className="w-full h-full object-cover" />
      ) : (
        <div className="flex flex-col items-center justify-center p-4">
          <ImageIcon className="w-10 h-10 text-zinc-400 dark:text-zinc-600 mb-2" />
          <p className="text-[10px] font-black text-zinc-400 dark:text-zinc-600 uppercase tracking-widest">{data.label as string || 'Image Node'}</p>
        </div>
      )}
      
      {/* Upload Overlay */}
      <div 
        onClick={() => fileInputRef.current?.click()}
        className="absolute inset-0 bg-emerald-600/60 opacity-0 group-hover/img:opacity-100 transition-opacity flex flex-col items-center justify-center cursor-pointer backdrop-blur-sm z-10"
      >
        <Upload className="w-8 h-8 text-white mb-2" />
        <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">{imageUrl ? 'Change Image' : 'Upload Image'}</span>
      </div>

      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
      />
    </BaseNodeWrapper>
  );
}