export type QuoteFormContent = {
  title: string;
  description: string;
  serviceLabel: string;
  equipmentLabel: string;
  placeholder: string;
  equipmentOptions: readonly string[];
  submitLabel: string;
  buildMessage: (service: string, equipment: string) => string;
};
