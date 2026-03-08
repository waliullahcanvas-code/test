'use client';
import { forwardRef, useEffect, useRef, useImperativeHandle, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { Template } from '@/data/templates';

interface CardCanvasProps {
    template: Template;
    userName: string;
    userBio: string;
    userImage: string | null;
    cardTitle?: string;
}

const CardCanvas = forwardRef<any, CardCanvasProps>(
    ({ template, userName, userBio, userImage, cardTitle }, ref) => {
        const containerRef = useRef<HTMLDivElement>(null);
        const canvasRef = useRef<HTMLCanvasElement>(null);
        const fabricCanvas = useRef<any>(null);
        const [fabricLoaded, setFabricLoaded] = useState(false);

        // Initialize Fabric
        useEffect(() => {
            if (typeof window === 'undefined') return;

            // Dynamically import fabric to avoid SSR issues
            const loadFabric = async () => {
                try {
                    const fabricLib: any = await import('fabric');
                    const fabric = fabricLib.fabric || fabricLib.default?.fabric || fabricLib.default || fabricLib;

                    if (!canvasRef.current || !containerRef.current) return;

                    const width = 800;
                    const height = 1066;

                    const canvas = new fabric.Canvas(canvasRef.current as HTMLCanvasElement, {
                        width: width,
                        height: height,
                        backgroundColor: template.bgStart || '#000000',
                        selection: true,
                        preserveObjectStacking: true,
                    });

                    fabricCanvas.current = canvas;
                    setFabricLoaded(true);

                    const resize = () => {
                        if (!containerRef.current || !fabricCanvas.current) return;
                        const containerWidth = containerRef.current.offsetWidth;
                        const scale = containerWidth / width;
                        fabricCanvas.current?.setZoom(scale);
                        fabricCanvas.current?.setWidth(width * scale);
                        fabricCanvas.current?.setHeight(height * scale);
                    };

                    window.addEventListener('resize', resize);
                    resize();

                    return () => {
                        window.removeEventListener('resize', resize);
                        canvas.dispose();
                    };
                } catch (err) {
                    console.error('Failed to load Fabric.js', err);
                }
            };

            loadFabric();
        }, []);

        // Sync Data to Fabric
        useEffect(() => {
            if (!fabricLoaded || !fabricCanvas.current) return;
            const canvas = fabricCanvas.current;

            import('fabric').then((fabricLib: any) => {
                const fabric = fabricLib.fabric || fabricLib.default?.fabric || fabricLib.default || fabricLib;

                // Sync logic
                canvas.setBackgroundColor(template.bgStart || '#000000', canvas.renderAll.bind(canvas));

                // Helper to find/add objects
                const findOrCreate = (type: string, id: string, creator: () => any) => {
                    let obj = canvas.getObjects().find((o: any) => o.id === id);
                    if (!obj) {
                        obj = creator();
                        obj.id = id;
                        canvas.add(obj);
                    }
                    return obj;
                };

                // Remove existing objects that might collide with new layout
                const clearObjects = () => {
                    const toRemove = canvas.getObjects().filter((o: any) => o.id === 'pattern' || o.id === 'decoration');
                    toRemove.forEach((o: any) => canvas.remove(o));
                };
                clearObjects();

                const isLandscape = template.layout === 'split' || template.layout === 'modern';
                const isSquare = template.layout === 'elegant';
                const W = 800;
                const H = isLandscape ? 600 : isSquare ? 800 : 1066;

                // Update canvas dimensions if layout changed
                if (canvas.height !== H) {
                    canvas.setHeight(H);
                    // trigger resize
                    if (containerRef.current) {
                        const containerWidth = containerRef.current.offsetWidth;
                        const scale = containerWidth / W;
                        canvas.setZoom(scale);
                        canvas.setWidth(W * scale);
                        canvas.setHeight(H * scale);
                    }
                }

                // 1. Decoration / Patterns
                if (template.pattern === 'geometric') {
                    const rect = new fabric.Rect({
                        left: W / 2, top: H / 2, width: W - 40, height: H - 40,
                        fill: 'transparent', stroke: template.accent, strokeWidth: 2,
                        opacity: 0.2, originX: 'center', originY: 'center', selectable: false, id: 'pattern'
                    });
                    canvas.add(rect);
                } else if (template.pattern === 'stars') {
                    for (let i = 0; i < 20; i++) {
                        const star = new fabric.Text('★', {
                            left: Math.random() * W, top: Math.random() * H,
                            fontSize: 10 + Math.random() * 10, fill: template.accent,
                            opacity: 0.15 + Math.random() * 0.2, selectable: false, id: 'decoration'
                        });
                        canvas.add(star);
                    }
                }

                // Layout Specific Positions
                let titlePos = { left: W / 2, top: H * 0.25 };
                let imgPos = { left: W / 2, top: H * 0.52 };
                let namePos = { left: W / 2, top: H * 0.82 };
                let bioPos = { left: W / 2, top: H * 0.88 };
                let originX: 'center' | 'left' = 'center';
                let textAlign = 'center';

                if (template.layout === 'split') {
                    titlePos = { left: W * 0.7, top: H * 0.25 };
                    imgPos = { left: W * 0.25, top: H * 0.5 };
                    namePos = { left: W * 0.7, top: H * 0.65 };
                    bioPos = { left: W * 0.7, top: H * 0.75 };
                    originX = 'center';
                } else if (template.layout === 'modern') {
                    titlePos = { left: W * 0.55, top: H * 0.3 };
                    imgPos = { left: W * 0.2, top: H * 0.5 };
                    namePos = { left: W * 0.55, top: H * 0.6 };
                    bioPos = { left: W * 0.55, top: H * 0.7 };
                }

                // 2. Title
                findOrCreate('itext', 'title', () => new fabric.IText(cardTitle || 'Eid Mubarak', {
                    left: titlePos.left, top: titlePos.top, fontSize: 64,
                    fontFamily: 'serif', fontWeight: 'bold', fill: template.accent,
                    originX: originX, textAlign: textAlign, shadow: '5px 5px 10px rgba(0,0,0,0.2)'
                })).set({
                    text: cardTitle || 'Eid Mubarak', fill: template.accent,
                    left: titlePos.left, top: titlePos.top, originX: originX
                });

                // 3. Name
                findOrCreate('itext', 'name', () => new fabric.IText(userName || 'Your Name', {
                    left: namePos.left, top: namePos.top, fontSize: 38,
                    fontFamily: 'sans-serif', fontWeight: 'bold', fill: template.textColor,
                    originX: originX
                })).set({
                    text: userName || 'Your Name', fill: template.textColor,
                    left: namePos.left, top: namePos.top, originX: originX
                });

                // 4. Bio
                findOrCreate('itext', 'bio', () => new fabric.IText(userBio || 'Your message here…', {
                    left: bioPos.left, top: bioPos.top, fontSize: 22,
                    fontFamily: 'sans-serif', fill: template.secondaryColor,
                    originX: originX, textAlign: textAlign, width: 400, splitByGrapheme: true
                })).set({
                    text: userBio || 'Your message here…', fill: template.secondaryColor,
                    left: bioPos.left, top: bioPos.top, originX: originX
                });

                // 5. Image
                if (userImage) {
                    fabric.Image.fromURL(userImage, (img: any) => {
                        let oldImg = canvas.getObjects().find((o: any) => o.id === 'userImage');
                        if (oldImg) canvas.remove(oldImg);

                        img.id = 'userImage';
                        img.scaleToWidth(template.layout === 'split' ? 350 : 280);
                        img.set({
                            left: imgPos.left, top: imgPos.top,
                            originX: 'center', originY: 'center',
                        });

                        // Circle clip
                        const radius = (img.width * img.scaleX) / 2;
                        img.clipPath = new fabric.Circle({
                            radius: radius / img.scaleX,
                            originX: 'center', originY: 'center'
                        });

                        canvas.add(img);
                        canvas.renderAll();
                    });
                }

                canvas.renderAll();
            });
        }, [fabricLoaded, template, userName, userBio, userImage, cardTitle]);

        useImperativeHandle(ref, () => ({
            getCanvasData: () => {
                if (!fabricCanvas.current) return null;
                return fabricCanvas.current.toDataURL({
                    format: 'png',
                    quality: 1,
                    multiplier: 2,
                });
            }
        }) as any);

        return (
            <div ref={containerRef} className="w-full relative shadow-[0_20px_50px_rgba(0,0,0,0.3)] rounded-2xl overflow-hidden bg-neutral-900 border border-white/5 min-h-[400px]">
                <canvas ref={canvasRef} />
                {!fabricLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-neutral-900 text-white gap-3">
                        <Sparkles className="animate-pulse text-indigo-400" size={24} />
                        <span>Initializing Designer...</span>
                    </div>
                )}
                <div className="absolute top-6 left-6 flex items-center gap-3 bg-black/40 backdrop-blur-xl px-4 py-2 rounded-2xl text-[11px] text-white/90 pointer-events-none border border-white/10 z-50">
                    <Sparkles size={14} className="text-emerald-400" />
                    <span>Interactive Designer: Move & Scale Anything</span>
                </div>
            </div>
        );
    }
);

CardCanvas.displayName = 'CardCanvas';
export default CardCanvas;
