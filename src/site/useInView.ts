import { useEffect, useState } from "react";

/** Whether the demo form is on screen: the phone bar and the pop-up both step aside for it. */
export function useFormInView(): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = document.getElementById("demo");
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setOn(!!e?.isIntersecting), {
      rootMargin: "0px 0px -15% 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return on;
}
