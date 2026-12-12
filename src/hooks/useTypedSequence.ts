import * as React from "react";
import { useReducedMotion } from "framer-motion";

type TypedSequenceOptions = {
  start?: boolean;
  typeSpeed?: number;
  pauseAfter?: number;
  startDelay?: number;
};

export type TypedSequence = {
  // Index of the command currently being typed; equals commands.length when finished.
  step: number;
  // How many characters of the current command are visible.
  chars: number;
  isDone: boolean;
  typedText: (index: number) => string;
  isTyping: (index: number) => boolean;
  isFinished: (index: number) => boolean;
};

// Types a list of shell commands one character at a time, pausing after each
// so its output can appear. Skips straight to the end for reduced-motion users.
export function useTypedSequence(commands: string[], { start = true, typeSpeed = 55, pauseAfter = 450, startDelay = 300 }: TypedSequenceOptions = {}): TypedSequence {
  const prefersReducedMotion: boolean | null = useReducedMotion();
  const [step, setStep] = React.useState<number>(0);
  const [chars, setChars] = React.useState<number>(0);
  const [hasStarted, setHasStarted] = React.useState<boolean>(false);

  React.useEffect((): void => {
    if (prefersReducedMotion) {
      setStep(commands.length);
    }
  }, [prefersReducedMotion, commands.length]);

  React.useEffect((): (() => void) | void => {
    if (!start || hasStarted) return;
    const timer = setTimeout((): void => setHasStarted(true), startDelay);
    return (): void => clearTimeout(timer);
  }, [start, hasStarted, startDelay]);

  React.useEffect((): (() => void) | void => {
    if (!hasStarted || step >= commands.length) return;

    const command: string = commands[step];
    const isLineComplete: boolean = chars >= command.length;
    // Small jitter so it reads as a person typing, not a metronome.
    const delay: number = isLineComplete ? pauseAfter : typeSpeed + Math.random() * typeSpeed * 0.6;

    const timer = setTimeout((): void => {
      if (isLineComplete) {
        setStep((current) => current + 1);
        setChars(0);
      } else {
        setChars((current) => current + 1);
      }
    }, delay);

    return (): void => clearTimeout(timer);
  }, [hasStarted, step, chars, commands, typeSpeed, pauseAfter]);

  return {
    step,
    chars,
    isDone: step >= commands.length,
    typedText: (index: number): string => (index < step ? commands[index] : index === step ? commands[index].slice(0, chars) : ""),
    isTyping: (index: number): boolean => index === step,
    isFinished: (index: number): boolean => index < step,
  };
}
