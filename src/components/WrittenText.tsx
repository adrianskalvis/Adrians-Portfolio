import { useInView } from "framer-motion";
import { useRef, type CSSProperties } from "react";
import "./WrittenText.css";

/* Paragraphs that appear word by word, each word fading in over the end of the one before it.
   Every word is in the page from the start, so readers and search engines get the full text
   and nothing below it moves. */
const WrittenText = ({ paragraphs }: { paragraphs: string[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const started = useInView(ref, { once: true, margin: "0px 0px -18% 0px" });
  let count = 0;

  return (
    <div ref={ref} className={`written ${started ? "is-writing" : ""}`}>
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>
          {paragraph.split(" ").map((word, index) => (
            <span key={index}>
              {index > 0 && " "}
              <span className="written__word" style={{ "--word": count++ } as CSSProperties}>
                {word}
              </span>
            </span>
          ))}
        </p>
      ))}
    </div>
  );
};

export default WrittenText;
