import * as React from "react";
import { Box } from "@chakra-ui/react";
import { keyframes } from "@emotion/react";

type HomeImageBlobProps = {
  fill?: string;
  image: string;
};

const spin = keyframes`to { transform: rotate(360deg); }`;
const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
`;

const HEX_CLIP: string = "polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0% 50%)";

// Hexagonal "NFT" avatar with a rotating neon ring.
export default function HomeImageBlob({ image }: HomeImageBlobProps): React.JSX.Element {
  return (
    <Box
      position="relative"
      width={{ base: "17rem", md: "22rem", xl: "26rem" }}
      aspectRatio={1}
      margin={4}
      animation={`${float} 6s ease-in-out infinite`}
    >
      {/* Glow */}
      <Box
        position="absolute"
        inset="10%"
        borderRadius="full"
        bgGradient="radial(rgba(124,58,237,0.6), transparent 70%)"
        filter="blur(40px)"
      />

      {/* Rotating conic ring */}
      <Box
        position="absolute"
        inset={0}
        borderRadius="full"
        padding="2px"
        background="conic-gradient(from 0deg, #22d3ee, #a78bfa, #f472b6, transparent 60%, #22d3ee)"
        animation={`${spin} 8s linear infinite`}
        sx={{
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      {/* Orbit dots */}
      <Box
        position="absolute"
        inset="-4%"
        animation={`${spin} 14s linear infinite reverse`}
      >
        <Box
          position="absolute"
          top="50%"
          left={0}
          width={3}
          height={3}
          borderRadius="full"
          backgroundColor="#22d3ee"
          boxShadow="0 0 16px #22d3ee"
        />
        <Box
          position="absolute"
          top={0}
          left="50%"
          width={2}
          height={2}
          borderRadius="full"
          backgroundColor="#f472b6"
          boxShadow="0 0 16px #f472b6"
        />
      </Box>

      {/* Hexagon frame */}
      <Box
        position="absolute"
        inset="8%"
        clipPath={HEX_CLIP}
        bgGradient="linear(135deg, #22d3ee, #7c3aed, #f472b6)"
        padding="3px"
      >
        <Box
          width="100%"
          height="100%"
          clipPath={HEX_CLIP}
          backgroundColor="background"
          backgroundImage={`url(${image})`}
          backgroundSize="cover"
          backgroundPosition="center"
        />
      </Box>
    </Box>
  );
}
