import React from "react";
import "./Loader.css";

const spheresCount = 10;
const itemsPerSphere = 10;

const Loader: React.FC = () => {
  return (
    <section className="container" aria-hidden="true">
      <section className="loader">
        {Array.from({ length: spheresCount }).map((_, sIndex) => (
          <article
            key={sIndex}
            className={`sphere sphere${sIndex + 1}`}
            // CSS custom properties need to be passed as object keys
            style={{ ["--rot" as any]: sIndex }}
          >
            {Array.from({ length: itemsPerSphere }).map((_, iIndex) => (
              <div
                key={iIndex}
                className="item"
                style={{ ["--rot-y" as any]: iIndex + 1 }}
              />
            ))}
          </article>
        ))}
      </section>
    </section>
  );
};

export default Loader;
