import React, { FC, useId } from 'react';
import { sanitizeFormAction, sanitizeFormMethod, sanitizeInputType } from '@/lib/sanitize';

interface Input {
  label: string;
  type: string;
  name: string;
}

interface FormSectionProps {
  formId: string;
  submitButtonText: string;
  url: string;
  method: string;
  inputs?: Input[];
  color?: string;
  backgroundColor?: string;
}

const FormSection: FC<FormSectionProps> = ({
  formId,
  submitButtonText,
  url,
  method,
  inputs,
  color,
  backgroundColor,
}) => {
  const idPrefix = useId();
  // Sanitize form action URL and method to prevent data exfiltration
  // via compromised CMS content or arbitrary external submissions
  const safeUrl = sanitizeFormAction(url);
  const safeMethod = sanitizeFormMethod(method);

  if (!safeUrl || !inputs?.length) return null;

  return (
    <form
      id={formId}
      action={safeUrl}
      method={safeMethod}
      style={{ color, backgroundColor }}
      className="p-6 rounded-lg"
    >
      {inputs.map((input, index) => (
        <div key={input.name ?? index} className="mb-4">
          <label htmlFor={`${idPrefix}-${index}`} className="block text-sm font-medium mb-1">
            {input.label}
          </label>
          <input
            id={`${idPrefix}-${index}`}
            type={sanitizeInputType(input.type)}
            name={input.name}
            className="w-full p-2 border rounded"
          />
        </div>
      ))}
      <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
        {submitButtonText || 'Enviar'}
      </button>
    </form>
  );
};

export default FormSection;
