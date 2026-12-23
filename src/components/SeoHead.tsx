import Head from "next/head";
import { useRouter } from "next/router";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";

interface Props {
  /** <title> にだけ使う。OGP などのタイトルはサイト名のまま */
  pageTitle?: string;
}

const SeoHead = ({ pageTitle = SITE_TITLE }: Props) => {
  const { pathname } = useRouter();

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={SITE_DESCRIPTION} />
      <meta property="og:title" content={SITE_TITLE} />
      <meta property="og:description" content={SITE_DESCRIPTION} />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={SITE_TITLE} />
      <meta name="twitter:description" content={SITE_DESCRIPTION} />
      <link rel="canonical" href={`${SITE_URL}${pathname}`} />
      <link rel="manifest" href="/manifest.json" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />
      <meta name="msapplication-TileColor" content="#da532c" />
      <meta name="theme-color" content="#fef2f2" />
    </Head>
  );
};

export default SeoHead;
