"use client";
/* Centers and scales the 402×874 device frame to fit the viewport,
   reproducing the prototype's #scaler fit() logic. Server-rendered so the app
   content is in the initial HTML (fast LCP); the scale is applied on mount. */

import React from "react";
import { App } from "./App";

export function Stage({ slate }) {
  const ref = React.useRef(null);

  React.useEffect(() => {
    function fit() {
      const stage = ref.current;
      if (!stage) return;
      const pad = 36;
      const s = Math.min((window.innerWidth - pad) / 402, (window.innerHeight - pad) / 874);
      stage.style.transform = `scale(${Math.min(s, 1.25)})`;
    }
    window.addEventListener("resize", fit);
    fit();
    const t1 = setTimeout(fit, 30);
    const t2 = setTimeout(fit, 300);
    return () => { window.removeEventListener("resize", fit); clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div
      ref={ref}
      style={{ transformOrigin: "center center", transition: "transform .15s ease" }}
    >
      <App slate={slate} />
    </div>
  );
}
