import { motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';

interface AgeGateModalProps {
  onConfirm: () => void;
}

export function AgeGateModal({ onConfirm }: AgeGateModalProps) {
  return (
    <motion.div
      className="age-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-heading"
    >
      <motion.div
        className="age-card"
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      >
        <div className="age-pill">
          <ShieldAlert size={16} />
          تایید سن قانونی (+۱۸)
        </div>
        <h2 id="age-gate-heading">ورود مخصوص افراد بالای ۱۸ سال</h2>
        <p>
          فروشگاه تخصصی اسموک کلاب عرضه‌کننده دستگاه‌های ویپ، پاد سیستم، سالت نیکوتین و محصولات
          دخانی است. با ورود به سایت تایید می‌کنید که حداقل ۱۸ سال سن دارید.
        </p>

        <div className="age-warn-box">
          هشدار: محصولات نیکوتین‌دار اعتیادآور هستند و فروش به افراد زیر ۱۸ سال ممنوع است.
        </div>

        <motion.button
          type="button"
          className="modal-buy-btn"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={onConfirm}
        >
          بله، بالای ۱۸ سال هستم — ورود به فروشگاه
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
