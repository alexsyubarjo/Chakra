import * as React from "react";
import Head from "next/head";
import CommunityPage from "@/components/community/CommunityPage";

export default function JcsPage(): React.JSX.Element {
  return (
    <React.Fragment>
      <Head>
        <title>Jogja Cyber Security · Web3 Concept</title>
      </Head>
      <CommunityPage />
    </React.Fragment>
  );
}
