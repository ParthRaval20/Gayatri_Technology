import Image, { type StaticImageData } from "next/image";
import calipro from "@/assets/clients/calipro-calibration.png";
import vedant from "@/assets/clients/vedant-logistics.webp";
import steelApp from "@/assets/clients/gayatri-steel-app.png";
import steelWeb from "@/assets/clients/gayatri-steel-web.png";
import { clientProjects, type ClientProject } from "@/lib/testimonials";
import styles from "./ClientRibbon.module.css";

const logos = {
  "CALIPRO-CALIBRATION": { src: calipro, width: 158, frame: styles.calipro },
  "GAYATRI-STEEL-APP": { src: steelApp, width: 108, frame: styles.app },
  "VEDANT-LOGISTICS": { src: vedant, width: 88, frame: styles.vedant },
  "GAYATRI-STEEL-WEB": { src: steelWeb, width: 206, frame: styles.web },
} satisfies Record<ClientProject, { src: StaticImageData; width: number; frame: string }>;

function ClientLogos({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className={`flex w-max min-w-full shrink-0 items-center justify-around motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:gap-y-4 ${duplicate ? "motion-reduce:hidden" : ""}`}
    >
      {Object.entries(logos).map(([code, { src, width, frame }]) => (
        <li key={code} className="flex w-48 shrink-0 justify-center sm:w-60 motion-reduce:w-auto motion-reduce:px-2">
          <div className={`${styles.logo} ${frame}`}>
            <Image
              src={src}
              alt={duplicate ? "" : clientProjects[code as ClientProject]}
              sizes={`${width}px`}
              loading="eager"
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function ClientRibbon() {
  return (
    <section aria-labelledby="client-ribbon-title" className="border-y border-rule bg-paper">
      <div className="screen-container flex flex-col items-start gap-4 py-5 sm:flex-row sm:items-center sm:py-6">
        <h2 id="client-ribbon-title" className="shrink-0 font-mono text-xs font-bold uppercase tracking-widest text-accent sm:border-r sm:border-rule sm:py-3 sm:pr-6">
          Trusted clients
        </h2>
        <div className={`${styles.track} flex w-full overflow-hidden sm:min-w-0 sm:flex-1`}>
          <ClientLogos />
          <ClientLogos duplicate />
        </div>
      </div>
    </section>
  );
}
