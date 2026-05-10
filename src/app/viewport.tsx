"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Game from "./game/game";

export default function Viewport() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [gl, setGL] = useState<WebGL2RenderingContext | undefined>();

    useLayoutEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        setGL(canvas.getContext("webgl2") as WebGL2RenderingContext | null ?? undefined);
    }, []);

    useEffect(() => {
        if (!gl) return;
        const game = new Game(gl);
    }, [gl]);

    return (
      <canvas ref={canvasRef} className="viewport">
      </canvas>
    );
}
