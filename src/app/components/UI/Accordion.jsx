"use client";
import { useState } from "react";

export const Accordion = ({ heading, content }) => {
  const [currentIdx, setCurrentIdx] = useState(-1);
  return (
    <div className="w-full">
      <h2 className="border-b border-[var(--foreground)]">{heading}</h2>
      <ul>
        {content.map((el, idx) => (
          <li
            key={idx}
            onClick={() => {
              if (idx !== currentIdx) setCurrentIdx(idx);
              else {
                setCurrentIdx(-1);
              }
            }}
            className="py-2 border-b border-[var(--foreground)]"
          >
            <div>
              <div>
                <p>{el.question}</p>
              </div>
              {idx === currentIdx && <p>{el.answer}</p>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
