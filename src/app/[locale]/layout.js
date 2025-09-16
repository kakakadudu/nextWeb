import { NextIntlClientProvider } from "next-intl";
import "../globals.css";
import LocaleSelector from "@/components/LocaleSelector/page";
import Head from "next/head";

export default async function RootLayout({ children, params }) {
  const { locale } = await params;

  return (
    <html>
      <body>
        <Head>
          <meta charSet="utf-8" />
          <meta
            name="viewport"
            content="width=device-width,initial-scale=0.35,minimum-scale=0.1,user-scalable=yes"
          />
        </Head>
        <NextIntlClientProvider>
          <LocaleSelector locale={locale} />
          <div>{children}</div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
