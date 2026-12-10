import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

export default function ProjectModal({ project, open, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  if (!project) return null;

  return (
    <dialog
      ref={dialogRef}
      className="case-modal"
      aria-labelledby="vetai-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        const rect = dialogRef.current.getBoundingClientRect();
        const inside =
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom;
        if (!inside) onClose();
      }}
    >
      <div className="modal-head">
        <span className="modal-head-meta">// {project.id} — Architecture &amp; System Breakdown</span>
        <button type="button" className="mini-btn" onClick={onClose} aria-label="Close modal">
          <X size={15} />
        </button>
      </div>

      <div className="modal-body">
        <h3 id="vetai-modal-title" style={{ fontSize: 23, marginBottom: 8 }}>
          {project.title}
        </h3>
        <p className="body-copy">{project.summary}</p>

        {project.tiers && (
          <div className="modal-grid">
            {project.tiers.map((tier) => (
              <div key={tier.title} className="modal-box">
                <h4 style={{ color: tier.color }}>{tier.title}</h4>
                <ul>
                  {tier.bullets.map((b, i) => (
                    <li key={i}>• {b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        <div className="btn-row">
          {project.repoUrl && (
            <a
              className="btn btn-primary"
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Repository on GitHub <ArrowUpRight size={15} />
            </a>
          )}
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}
