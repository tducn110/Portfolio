import { Layers, Database, Server } from "lucide-react";
import {
  stackLayers,
  stackContent,
  StackLayer,
} from "../content/portfolioContent";
import { motionAttr } from "./shared";

const stackIcons = {
  layers: Layers,
  database: Database,
  server: Server,
} satisfies Record<StackLayer["icon"], any>;

export function StackArchitecture() {
  return (
    <div
      className="stack-block reveal"
      data-motion={motionAttr("reveal")}
      data-component="StackArchitecture"
      data-file="src/app/portfolio/StackArchitecture.tsx"
    >
      <div className="stack-header">
        <h2>{stackContent.title}</h2>
        <span className="stack-kicker">{stackContent.kicker}</span>
      </div>

      <div className="stack-grid">
        {stackLayers.map((layer) => {
          const Icon = stackIcons[layer.icon];
          return (
            <div key={layer.title} className="stack-card">
              <div className="stack-icon-bg">
                <Icon size={48} strokeWidth={1} />
              </div>
              <span className="layer-label">{layer.label}</span>
              <h3>{layer.title}</h3>
              <p>{layer.body}</p>
              <div className="tech-pills">
                {layer.techs.map((tech) => (
                  <span key={tech} className="tech-pill">{tech}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
