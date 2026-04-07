import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { getNodesBounds, getViewportForBounds, Node } from '@xyflow/react';

export async function exportToPng(nodes: Node[]) {
    const element = document.querySelector('.react-flow__viewport') as HTMLElement;
    if (!element) return;

    const nodesBounds = getNodesBounds(nodes);
    const transform = getViewportForBounds(nodesBounds, 1024, 768, 0.5, 2, 0.1);

    const dataUrl = await toPng(element, {
        backgroundColor: '#ffffff',
        width: 1024,
        height: 768,
        style: {
            width: '1024',
            height: '768',
            transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.zoom})`,
        },
    });

    const link = document.createElement('a');
    link.download = 'roadmap.png';
    link.href = dataUrl;
    link.click();
};

export async function exportToPdf(nodes: Node[]) {
    const element = document.querySelector('.react-flow__viewport') as HTMLElement;
    if (!element) return;

    const nodesBounds = getNodesBounds(nodes);
    const transform = getViewportForBounds(nodesBounds, 1024, 768, 0.5, 2, 0.1);

    const dataUrl = await toPng(element, {
        backgroundColor: '#ffffff',
        width: 1024,
        height: 768,
        style: {
            width: '1024',
            height: '768',
            transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.zoom})`,
        },
    });

    const pdf = new jsPDF('landscape', 'px', [1024, 768]);
    pdf.addImage(dataUrl, 'PNG', 0, 0, 1024, 768);
    pdf.save('roadmap.pdf');
};
