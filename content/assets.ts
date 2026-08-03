/** An image slot. Renders a dashed placeholder until `src` is supplied. */
export type ImageAsset = {
  name: string;
  src?: string;
  alt: string;
  /** CSS object-position, for sources whose subject is off-centre */
  focus?: string;
  /** Label shown in the dashed frame when `src` is absent. Defaults to `MISSING: <name>`. */
  placeholder?: string;
};
