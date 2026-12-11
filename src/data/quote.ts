import type { QuoteFormContent } from '@/domain/quote';
import { whatsappLink } from './contact';

const OTHER_SERVICE = 'Outro';
const OTHER_EQUIPMENT = 'Outro';

export const quoteServiceOptions = [
  'Conserto',
  'Limpeza',
  'Formatação',
  'Troca de Peças',
  OTHER_SERVICE,
] as const;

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
  equipmentOptions: ['Computador', 'Notebook', 'Impressora', OTHER_EQUIPMENT],
  submitLabel: 'Pedir orçamento',
  buildMessage: (service, equipment) => {
    const serviceText = service === OTHER_SERVICE ? 'outro serviço' : service.toLowerCase();
    const equipmentText =
      equipment === OTHER_EQUIPMENT ? 'outro equipamento' : equipment.toLowerCase();
    return `Olá, Rodero! Gostaria de um orçamento de ${serviceText} para ${equipmentText}.`;
  },
};
