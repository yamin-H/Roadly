"use client";

import { NodeProps, useReactFlow } from "@xyflow/react";
import { BaseNodeWrapper } from "./BaseNodeWrapper";
import { ListChecks, Plus, Trash2 } from "lucide-react";

export function ChecklistNode({ id, data, ...props }: NodeProps) {
    const { updateNodeData } = useReactFlow();
    
    const items = (data.items as { id: string; text: string; checked: boolean }[]) || [
        { id: '1', text: 'Task 1', checked: false }
    ];

    const toggleItem = (itemId: string) => {
        const newItems = items.map(item => 
            item.id === itemId ? { ...item, checked: !item.checked } : item
        );
        updateNodeData(id, { items: newItems });
    };

    const addItem = () => {
        const newItem = { id: Date.now().toString(), text: 'New Task', checked: false };
        updateNodeData(id, { items: [...items, newItem] });
    };

    const deleteItem = (itemId: string) => {
        updateNodeData(id, { items: items.filter(i => i.id !== itemId) });
    };

    const updateItemText = (itemId: string, text: string) => {
        const newItems = items.map(item => 
            item.id === itemId ? { ...item, text } : item
        );
        updateNodeData(id, { items: newItems });
    };

    return (
        <BaseNodeWrapper id={id} data={data} {...props} className="min-w-[280px] bg-white dark:bg-zinc-950 rounded-2xl border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
            <div className="bg-zinc-50 dark:bg-zinc-900/50 px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <ListChecks className="w-4 h-4 text-emerald-600" />
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">
                        {data.label as string || 'Checklist'}
                    </span>
                </div>
                <button onClick={addItem} className="p-1 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 rounded-lg text-emerald-600 transition-colors">
                    <Plus className="w-4 h-4" />
                </button>
            </div>
      
            <div className="p-4 flex flex-col gap-3">
                {items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 group/item">
                        <input 
                            type="checkbox" 
                            checked={item.checked} 
                            onChange={() => toggleItem(item.id)}
                            className="w-4 h-4 rounded border-zinc-300 dark:border-zinc-700 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                        />
                        <input 
                            type="text"
                            value={item.text}
                            onChange={(e) => updateItemText(item.id, e.target.value)}
                            className={`flex-1 bg-transparent text-xs font-bold focus:outline-none transition-all ${item.checked ? 'text-zinc-400 line-through' : 'text-zinc-700 dark:text-zinc-200'}`}
                        />
                        <button onClick={() => deleteItem(item.id)} className="opacity-0 group-hover/item:opacity-100 p-1 hover:text-red-500 transition-all">
                            <Trash2 className="w-3 h-3" />
                        </button>
                    </div>
                ))}
            </div>
        </BaseNodeWrapper>
    );
}