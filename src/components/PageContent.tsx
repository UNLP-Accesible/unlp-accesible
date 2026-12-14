import Image from 'next/image';
import Link from 'next/link';
import {
  ExternalLinkSection,
  FooterSection,
  FormSection,
  IconsWithUrlAndTextSection,
  ImageSection,
  NavigationItemSection,
  NavigationSection,
  SendEmailSection,
  SendEmailTextAndButtonSection,
  TextSection,
  YouTubeVideoSection,
} from '@/components/PageSection';
import { Page, SiteSettings } from '@/sanity/lib/queries';
import { urlForImage } from '@/sanity/lib/utils';
import CustomPortableText from './CustomPortableText';

interface PageContentProps {
  page: Page;
  siteSettings: SiteSettings;
}

const PageContent: React.FC<PageContentProps> = ({ page, siteSettings }) => {
  const pageLogoSrc = page.logo ? urlForImage(page.logo)?.url() : '';

  return (
    <div
      className="container min-h-screen mx-auto px-4 break-words"
      style={{ backgroundColor: siteSettings?.backgroundColor?.hex }}
    >
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:bg-white focus:p-2 focus:underline"
      >
        Saltar al contenido
      </a>
      <div className="flex-grow flex flex-col space-y-3 py-4 h-full">
        <NavigationSection
          title={page.navigationMenu?.title}
          items={page.navigationMenu?.items}
          logo={siteSettings?.logo}
        />
        <main id="contenido" className="flex flex-col space-y-3">
          {page.slug === 'home-page' && <h1 className="sr-only">{page.siteTitle || page.title}</h1>}
          {page.slug !== 'home-page' && (
            <div
              className="flex flex-row items-center p-5 rounded-lg transition duration-300 ease-in-out min-h-[97px]"
              style={{ color: page.titleColor?.hex, backgroundColor: page.titleBackgroundColor?.hex }}
            >
              {pageLogoSrc && <Image src={pageLogoSrc} alt="" width={65} height={65} />}
              <div className="flex-1">
                <h1 className="text-lg text-center font-semibold">{page.siteTitle || page.title}</h1>
              </div>
            </div>
          )}
          <CustomPortableText
            value={page.content}
            types={{
              imageSection: ({ value }) => {
                return (
                  <ImageSection
                    image={value.image}
                    contentWidth={value.contentWidth}
                    color={value.contentColor?.hex ?? page.contentColor?.hex}
                    backgroundColor={value.contentBackgroundColor?.hex ?? page.contentBackgroundColor?.hex}
                  />
                );
              },
              textSection: ({ value }) => {
                return (
                  <TextSection
                    header={value.header}
                    text={value.text}
                    content={value.content}
                    color={value.contentColor?.hex ?? page.contentColor?.hex}
                    backgroundColor={value.contentBackgroundColor?.hex ?? page.contentBackgroundColor?.hex}
                  />
                );
              },
              navigationItemSection: ({ value }) => {
                if (!value.page?.slug) return null;
                const logoSrc = value.page.logo ? urlForImage(value.page.logo)?.url() : undefined;

                return (
                  <NavigationItemSection
                    text={value.text}
                    slug={value.page.slug}
                    logo={logoSrc}
                    color={value.contentColor?.hex ?? value.page.titleColor?.hex}
                    backgroundColor={value.contentBackgroundColor?.hex ?? value.page.titleBackgroundColor?.hex}
                  />
                );
              },
              formSection: ({ value }) => {
                return (
                  <FormSection
                    formId={value.formId}
                    submitButtonText={value.submitButtonText}
                    url={value.url}
                    method={value.method}
                    inputs={value.inputs}
                    color={value.contentColor?.hex ?? page.contentColor?.hex}
                    backgroundColor={value.contentBackgroundColor?.hex ?? page.contentBackgroundColor?.hex}
                  />
                );
              },
              iconsWithUrlAndTextSection: ({ value }) => {
                return (
                  <IconsWithUrlAndTextSection
                    icons={value.icons}
                    maxItemsPerRow={value.maxItemsPerRow}
                    color={value.contentColor?.hex ?? page.contentColor?.hex}
                    backgroundColor={value.contentBackgroundColor?.hex ?? page.contentBackgroundColor?.hex}
                  />
                );
              },
              youtubeVideoSection: ({ value }) => {
                return (
                  <YouTubeVideoSection
                    videoUrl={value.videoUrl}
                    title={value.title}
                    contentAfter={value.contentAfter}
                    textAfter={value.textAfter}
                    contentBefore={value.contentBefore}
                    textBefore={value.textBefore}
                    color={value.contentColor?.hex ?? page.contentColor?.hex}
                    backgroundColor={value.contentBackgroundColor?.hex ?? page.contentBackgroundColor?.hex}
                  />
                );
              },
              sendEmailSection: ({ value }) => {
                return (
                  <SendEmailSection
                    emailTo={value.emailTo}
                    color={value.contentColor?.hex ?? page.contentColor?.hex}
                    backgroundColor={value.contentBackgroundColor?.hex ?? page.contentBackgroundColor?.hex}
                  />
                );
              },
              sendEmailTextAndButtonSection: ({ value }) => {
                return (
                  <SendEmailTextAndButtonSection
                    name={value.name}
                    email={value.email}
                    contentBefore={value.contentBefore}
                    color={value.contentColor?.hex ?? page.contentColor?.hex}
                    backgroundColor={value.contentBackgroundColor?.hex ?? page.contentBackgroundColor?.hex}
                  />
                );
              },
              externalLinkSection: ({ value }) => {
                return (
                  <ExternalLinkSection
                    text={value.text}
                    url={value.url}
                    color={value.contentColor?.hex ?? page.contentColor?.hex}
                    backgroundColor={value.contentBackgroundColor?.hex ?? page.contentBackgroundColor?.hex}
                  />
                );
              },
            }}
          />
        </main>
        {!!page.footer && (
          <FooterSection
            mission={page.footer.mission}
            columns={page.footer.columns}
            socialMedia={page.footer.socialMedia}
            copyright={page.footer.copyright}
          />
        )}
        <nav aria-label="Información legal" className="text-center text-xs">
          <Link href="/privacidad" className="underline">
            Privacidad
          </Link>
        </nav>
      </div>
    </div>
  );
};

export default PageContent;
