import { Maximize2 } from "lucide-react";
import "./ExpandBadge.css";

/* The round badge on everything that opens bigger. It grows and shows its label on hover;
   touch screens have no hover, so there it grows when its picture is the one in view. */
const ExpandBadge = ({ label }: { label: string }) => (
  <span className="expand-badge glass-icon-button" aria-hidden="true">
    <Maximize2 />
    <span className="expand-badge__label">{label}</span>
  </span>
);

export default ExpandBadge;
