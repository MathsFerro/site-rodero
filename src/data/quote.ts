import type { QuoteFormContent } from '@/domain/quote';
import { whatsappLink } from './contact';

// TODO: ver TODO.md (textos definitivos)
export const quoteSection = {
  eyebrow: 'Atendimento',
  title: 'Conserto com transparência do início ao fim',
  description:
    'Traga seu computador, notebook ou impressora para uma avaliação. Você acompanha cada etapa e só aprova o serviço depois de saber o preço.',
  cta: { label: 'Falar no WhatsApp', href: whatsappLink },
} as const;

export const quoteForm: QuoteFormContent = {
  title: 'Orçamento rápido',
  description: 'Escolha o serviço e o equipamento. A gente responde pelo WhatsApp.',
  serviceLabel: 'Serviço',
  equipmentLabel: 'Equipamento',
  placeholder: 'Selecione',
  equipmentOptions: ['Computador', 'Notebook', 'Impressora', 'Outro'],
  submitLabel: 'Pedir orçamento',
  buildMessage: (service, equipment) =>
    `Olá, Rodero! Gostaria de um orçamento de ${service.toLowerCase()} para ${equipment.toLowerCase()}.`,
};
