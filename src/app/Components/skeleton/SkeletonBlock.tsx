import SkeletonHeading from "./SkeletonHeading";
import SkeletonImage from "./SkeletonImage";
import SkeletonText from "./SkeletonText";

export default function SkeletonBlock() {
  return (
    <div className="SkeletonBlock">
      <div>
        <SkeletonHeading />
        <SkeletonText lines={3} />
        <SkeletonText lines={1} />
      </div>
      <SkeletonImage />
    </div>
  );
}
