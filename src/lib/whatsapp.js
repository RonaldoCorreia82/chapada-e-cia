export const WHATSAPP_NUMBER = '5575997063323';

export function getWhatsAppLink(message = 'Olá! Tenho interesse em conhecer os roteiros da Chapada e Cia.') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
