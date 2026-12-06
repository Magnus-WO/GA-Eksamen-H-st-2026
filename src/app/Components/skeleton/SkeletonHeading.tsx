export type SkeletonHeadingProps = {
  className?: string;
};

export default function SkeletonHeading({ className }: SkeletonHeadingProps) {
  return <div className={`shimmer SkeletonHeading ${className ?? ""}`}></div>;
}
