import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import toast from 'react-hot-toast';
import { copyText } from '../../utils/clipboard';

export default function CopyButton({ text, label = 'Copiar', className = '', disabled = false }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleCopy = async () => {
    const ok = await copyText(text);
    if (!ok) {
      toast.error('No se pudo copiar. Selecciona el texto manualmente.');
      return;
    }
    setCopied(true);
    toast.success('Copiado al portapapeles');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      className={`icon-btn ${className}`}
      onClick={handleCopy}
      disabled={disabled || !text}
      aria-label={label}
      title={label}
    >
      {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}

    </button>
  );
}
