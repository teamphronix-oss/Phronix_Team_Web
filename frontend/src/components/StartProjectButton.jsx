import { useState } from "react";
import { createPortal } from "react-dom";
import ProjectIntakeModal from "./home/ProjectIntakeModal";

// Opens the short booking form for a first call.
export default function StartProjectButton({ className = "btn btn--gold", onOpen, children = "Start a project" }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => {
          onOpen?.();
          setIsOpen(true);
        }}
      >
        {children}
      </button>
      {createPortal(
        <ProjectIntakeModal isOpen={isOpen} onClose={() => setIsOpen(false)} />,
        document.body
      )}
    </>
  );
}
