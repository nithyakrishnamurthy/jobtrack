import { useEffect, useRef } from 'react';
import type { Job } from '../types';

interface Props { job: Job; onConfirm: () => void; onCancel: () => void }

export default function ConfirmDelete({ job, onConfirm, onCancel }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { ref.current?.showModal(); }, []);
  return (
    <dialog ref={ref} className="modal small" onClose={onCancel} aria-labelledby="del-title">
      <h2 id="del-title">Delete this application?</h2>
      <p>{job.role} at {job.company} will be removed from your tracker. This can’t be undone.</p>
      <div className="actions">
        <button className="btn ghost" autoFocus onClick={() => ref.current?.close()}>Keep it</button>
        <button className="btn danger" onClick={onConfirm}>Delete application</button>
      </div>
    </dialog>
  );
}
