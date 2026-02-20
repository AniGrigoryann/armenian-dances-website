import { useRef } from "react";
import { Home1Section } from "../Home1Section/Home1Section";
import { Home2Section } from "../Home2Section/Home2Section";
import { Home3Section } from "../Home3Section/Home3Section";

export const HomeSection = () => {
  const home2Ref = useRef(null);

  const scrollToHome2 = () => {
    home2Ref.current?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div>
      <Home1Section onScrollClick={scrollToHome2} />

      <div ref={home2Ref}>
        <Home2Section />
      </div>

      <Home3Section />
    </div>
  );
};
