import { FormEvent, useEffect, useState } from "react";
import { Star } from "lucide-react";
import toast from "react-hot-toast";
import { Button, Modal, Textarea } from "@/components/ui";
import { employerApi } from "@/services";
import { errMsg } from "@/lib/api";

interface Props {
  open: boolean;
  onClose: () => void;
  onDone: () => void;
  hire: { _id: string; title: string; talent?: { fullName?: string }; review?: { _id: string; rating: number; comment?: string } | null } | null;
}

/** Create or edit an employer → talent review for a hire. */
const ReviewModal = ({ open, onClose, onDone, hire }: Props) => {
  const existing = hire?.review || null;
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => { if (open) { setRating(existing?.rating || 0); setComment(existing?.comment || ""); setHover(0); } }, [open, existing?._id]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!hire) return;
    if (!rating) return toast.error("Please select a star rating");
    setBusy(true);
    try {
      if (existing) await employerApi.updateReview(existing._id, { rating, comment });
      else await employerApi.createReview({ hireId: hire._id, rating, comment });
      toast.success(existing ? "Review updated" : "Review submitted");
      onDone(); onClose();
    } catch (er) { toast.error(errMsg(er)); } finally { setBusy(false); }
  };

  const remove = async () => {
    if (!existing || !confirm("Delete this review?")) return;
    setBusy(true);
    try { await employerApi.deleteReview(existing._id); toast.success("Review deleted"); onDone(); onClose(); }
    catch (er) { toast.error(errMsg(er)); } finally { setBusy(false); }
  };

  return (
    <Modal open={open} onClose={onClose} title={existing ? "Edit review" : "Write a review"}>
      <form onSubmit={submit} className="form-stack">
        <p className="ui-muted-soft">How was working with <b>{hire?.talent?.fullName}</b> on “{hire?.title}”?</p>
        <div className="star-input" role="radiogroup" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} star${n > 1 ? "s" : ""}`}
              onMouseEnter={() => setHover(n)} onMouseLeave={() => setHover(0)} onClick={() => setRating(n)}>
              <Star size={30} className={(hover || rating) >= n ? "is-on" : ""} />
            </button>
          ))}
        </div>
        <Textarea label="Your feedback (optional)" rows={4} maxLength={1000} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Communication, quality of work, delivery time…" />
        <div className="form-actions form-actions--end">
          {existing && <Button type="button" variant="danger" onClick={remove} disabled={busy}>Delete</Button>}
          <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
          <Button loading={busy}>{existing ? "Save changes" : "Submit review"}</Button>
        </div>
      </form>
    </Modal>
  );
};
export default ReviewModal;