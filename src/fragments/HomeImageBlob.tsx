import * as React from "react";
import Image from "next/image";
import { Box } from "@chakra-ui/react";

type HomeImageBlobProps = {
  image: string;
  alt?: string;
};

// Plain portrait, square crop.
export default function HomeImageBlob({ image, alt = "Profile picture" }: HomeImageBlobProps): React.JSX.Element {
  return (
    <Box
      position="relative"
      width="100%"
      aspectRatio={1}
      overflow="hidden"
      backgroundColor="card"
    >
      <Image
        src={image}
        alt={alt}
        fill
        priority
        sizes="(min-width: 992px) 30rem, 100vw"
        style={{ objectFit: "cover", objectPosition: "top" }}
      />
    </Box>
  );
}
