import { type PortableTextBlock } from '@portabletext/react';
import { FC } from 'react';
import { sanitizeEmail } from '@/lib/sanitize';
import CustomPortableText from '../CustomPortableText';

interface SendEmailTextAndButtonSectionProps {
  name: string;
  email: string;
  color?: string;
  backgroundColor?: string;
  contentBefore?: PortableTextBlock;
}

const SendEmailTextAndButtonSection: FC<SendEmailTextAndButtonSectionProps> = ({
  name,
  email,
  color,
  backgroundColor,
  contentBefore,
}) => {
  const safeEmail = sanitizeEmail(email);

  return (
    <div className="flex flex-col items-center w-full py-2">
      {contentBefore && <CustomPortableText value={contentBefore} />}
      <h2 className="font-semibold min-h-4 [&>span]:inline">{name}</h2>
      <p className="text-md">{email}</p>
      {safeEmail && (
        <a
          href={`mailto:${safeEmail}`}
          aria-label={name ? `Enviar mail a ${name}` : undefined}
          style={{ color, backgroundColor }}
          className="flex justify-center items-center w-full mt-4 px-6 py-3 rounded-lg transition duration-300 ease-in-out min-h-[97px]"
        >
          <span className="text-lg text-center font-semibold">Enviar mail</span>
        </a>
      )}
    </div>
  );
};

export default SendEmailTextAndButtonSection;
