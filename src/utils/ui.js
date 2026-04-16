export const buttonBase =
  "btn inline-flex items-center justify-center gap-2 rounded-[10px] border border-transparent px-5 py-2.5 text-[0.95rem] font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-primary)]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white motion-reduce:transition-none";

const primaryButton =
  "bg-[#1F53FF] text-white shadow-[0_10px_22px_rgba(31,83,255,0.25)] hover:bg-[#1B45D9] hover:-translate-y-0.5 hover:shadow-[0_14px_26px_rgba(31,83,255,0.35)]";

export const buttonVariants = {
  gradient: primaryButton,
  outline: primaryButton,
  ghost: primaryButton,
};

export const cardBase =
  "card p-6 transition-all duration-200 motion-reduce:transition-none";

export const cardHover =
  "hover:-translate-y-1.5 hover:shadow-deep";

