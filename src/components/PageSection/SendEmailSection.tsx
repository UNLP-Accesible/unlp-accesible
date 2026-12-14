'use client';

import React, { FC, FormEvent, useId, useState } from 'react';
import { sanitizeEmail } from '@/lib/sanitize';

interface SendEmailSectionProps {
  emailTo: string;
  color?: string;
  backgroundColor?: string;
}

const SendEmailSection: FC<SendEmailSectionProps> = ({ emailTo, color, backgroundColor }) => {
  const [name, setName] = useState('');
  const [emailFrom, setEmailFrom] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  // Validate CMS-provided email to prevent javascript: or other protocol injection
  const safeEmailTo = sanitizeEmail(emailTo);

  const id = useId();

  const handleSendEmail = (event: FormEvent) => {
    event.preventDefault();
    if (!safeEmailTo) return;
    const mailtoLink = `mailto:${safeEmailTo}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `Nombre: ${name}\nEmail: ${emailFrom}\n\n${message}`,
    )}`;
    window.location.href = mailtoLink;
  };

  return (
    <form onSubmit={handleSendEmail} style={{ color, backgroundColor }} className="p-6 rounded-lg">
      <div className="mb-4">
        <label htmlFor={`${id}-name`} className="block text-lg font-semibold mb-2">
          Nombre y Apellido
        </label>
        <input
          type="text"
          id={`${id}-name`}
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded-lg"
        />
      </div>
      <div className="mb-4">
        <label htmlFor={`${id}-email`} className="block text-lg font-semibold mb-2">
          E-mail
        </label>
        <input
          type="email"
          id={`${id}-email`}
          autoComplete="email"
          value={emailFrom}
          onChange={(e) => setEmailFrom(e.target.value)}
          className="w-full p-2 border rounded-lg"
        />
      </div>
      <div className="mb-4">
        <label htmlFor={`${id}-subject`} className="block text-lg font-semibold mb-2">
          ¿Sobre qué tema es tu consulta?
        </label>
        <input
          type="text"
          id={`${id}-subject`}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full p-2 border rounded-lg"
        />
      </div>
      <div className="mb-4">
        <label htmlFor={`${id}-message`} className="block text-lg font-semibold mb-2">
          Mensaje
        </label>
        <textarea
          id={`${id}-message`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full p-2 border rounded-lg"
          rows={5}
        />
      </div>
      <button
        type="submit"
        disabled={!safeEmailTo}
        style={{ color, backgroundColor }}
        className="w-full text-lg font-semibold py-2 rounded-lg transition duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Enviar <span aria-hidden="true">&gt;</span>
      </button>
    </form>
  );
};

export default SendEmailSection;
