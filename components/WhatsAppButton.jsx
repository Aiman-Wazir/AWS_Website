import { MessageCircle } from 'lucide-react';
import { ORG } from '@/lib/data';

export default function WhatsAppButton() {
  if (ORG.whatsappUrl === '#') {
    return null; // Hide until actual WhatsApp link is provided
  }

  return (
    <a
      href={ORG.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Join our WhatsApp community"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-lg transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
    >
      <MessageCircle size={28} />
    </a>
  );
}