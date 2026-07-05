// Module-level bridge so components (full player, media session) can call
// transport controls that live inside the single useAudioPlayer instance.

type Controls = {
  seek: (time: number) => void;
  skipForward: () => void;
  skipBackward: () => void;
};

const noop = () => {};

export const playerControls: Controls = {
  seek: noop,
  skipForward: noop,
  skipBackward: noop,
};
