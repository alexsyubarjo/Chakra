import * as React from "react";
import { ChakraProvider } from "@chakra-ui/react";
import { RootLayout } from "@/layouts";
import { chakraThemes } from "@/themes";
import type { AppProps } from "next/app";

// Pages that render their own navbar/footer instead of the portfolio layout.
const STANDALONE_ROUTES: string[] = ["/jcs"];

export default function MainApp({ Component, pageProps, router }: AppProps): React.JSX.Element {
  const isStandalone: boolean = STANDALONE_ROUTES.includes(router.pathname);

  return (
    <ChakraProvider theme={chakraThemes}>
      {isStandalone ? (
        <Component {...pageProps} />
      ) : (
        <RootLayout>
          <Component {...pageProps} />
        </RootLayout>
      )}
    </ChakraProvider>
  );
}
