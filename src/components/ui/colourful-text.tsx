"use client";
import React from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const COLORS = [
  "rgb(131, 179, 32)",
  "rgb(47, 195, 106)",
  "rgb(42, 169, 210)",
  "rgb(4, 112, 202)",
  "rgb(107, 10, 255)",
  "rgb(183, 0, 218)",
  "rgb(218, 0, 171)",
  "rgb(230, 64, 92)",
  "rgb(232, 98, 63)",
  "rgb(249, 129, 47)",
];

export function ColourfulText({
  text,
  colors,
}: {
  text: string;
  colors?: string[];
}) {
  const palette = React.useMemo(
    () => (colors && colors.length > 0 ? colors : COLORS),
    [colors]
  );
  const containerRef = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();
  const [shuffledColors, setShuffledColors] = React.useState<string[] | null>(null);
  const [count, setCount] = React.useState(0);
  const currentColors = shuffledColors ?? palette;

  React.useEffect(() => {
    if (shouldReduceMotion || !isInView) return undefined;

    const shuffleColors = () => {
      const shuffled = [...palette].sort(() => Math.random() - 0.5);
      setShuffledColors(shuffled);
      setCount((prev) => prev + 1);
    };
    const initialAnimation = requestAnimationFrame(shuffleColors);
    const interval = setInterval(shuffleColors, 3000);

    return () => {
      cancelAnimationFrame(initialAnimation);
      clearInterval(interval);
    };
  }, [isInView, palette, shouldReduceMotion]);

  const segments = React.useMemo(() => {
    let charOffset = 0;
    return String(text || "")
      .split(/(\s+)/)
      .filter((token) => token.length > 0)
      .map((token, tokenIdx) => {
        const chars = Array.from(token).map((char) => {
          const index = charOffset;
          charOffset += 1;
          return { char, index };
        });
        return {
          key: `${tokenIdx}-${token}`,
          isSpace: /^\s+$/.test(token),
          chars,
        };
      });
  }, [text]);

  return (
    <span ref={containerRef} className="inline">
      {segments.map((segment) => {
        if (segment.isSpace) {
          return segment.chars.map(({ char, index }) => (
            <span
              key={`space-${index}`}
              className="inline-block whitespace-pre font-sans tracking-tight"
            >
              {char}
            </span>
          ));
        }

        return (
          <span key={segment.key} className="inline-block whitespace-nowrap">
            {segment.chars.map(({ char, index }) =>
              shouldReduceMotion ? (
                <span
                  key={`${char}-reduced-${index}`}
                  style={{ color: currentColors[index % currentColors.length] }}
                  className="inline-block whitespace-pre font-sans tracking-tight"
                >
                  {char}
                </span>
              ) : (
                <motion.span
                  key={`${char}-${count}-${index}`}
                  initial={{
                    y: 0,
                  }}
                  animate={{
                    color: currentColors[index % currentColors.length],
                    y: [0, -3, 0],
                    scale: [1, 1.01, 1],
                    filter: ["blur(0px)", "blur(5px)", "blur(0px)"],
                    opacity: [1, 0.8, 1],
                  }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.05,
                  }}
                  className="inline-block whitespace-pre font-sans tracking-tight"
                >
                  {char}
                </motion.span>
              )
            )}
          </span>
        );
      })}
    </span>
  );
}

export default ColourfulText;
