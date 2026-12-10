import { useState, type FormEvent } from 'react';
import type { QuoteFormContent } from '@/domain/quote';
import { Button, Heading, SelectField } from '@/components/ui';
import { cn } from '@/lib/cn';
import { buildWhatsAppLink } from '@/lib/whatsapp';

type QuoteFormProps = {
  content: QuoteFormContent;
  serviceOptions: readonly string[];
  whatsappPhone: string;
  className?: string;
};

export function QuoteForm({ content, serviceOptions, whatsappPhone, className }: QuoteFormProps) {
  const [service, setService] = useState('');
  const [equipment, setEquipment] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = content.buildMessage(service, equipment);
    window.open(buildWhatsAppLink(whatsappPhone, message), '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn('flex flex-col gap-5 rounded-3xl bg-white p-6 shadow-2xl sm:p-8', className)}
    >
      <div>
        <Heading as="h3" size="md" className="text-ink">
          {content.title}
        </Heading>
        <p className="mt-2 text-muted">{content.description}</p>
      </div>
      <SelectField
        label={content.serviceLabel}
        placeholder={content.placeholder}
        options={serviceOptions}
        value={service}
        onChange={(event) => setService(event.target.value)}
        required
      />
      <SelectField
        label={content.equipmentLabel}
        placeholder={content.placeholder}
        options={content.equipmentOptions}
        value={equipment}
        onChange={(event) => setEquipment(event.target.value)}
        required
      />
      <Button type="submit" size="lg" className="mt-1 w-full">
        {content.submitLabel}
      </Button>
    </form>
  );
}
