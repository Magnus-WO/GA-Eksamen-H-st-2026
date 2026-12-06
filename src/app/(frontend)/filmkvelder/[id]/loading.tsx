import SkeletonHeading from "@/app/Components/skeleton/SkeletonHeading";
import SkeletonText from "@/app/Components/skeleton/SkeletonText";
import SkeletonCard from "@/app/Components/skeleton/SkeletonCard";
import SkeletonImage from "@/app/Components/skeleton/SkeletonImage";

export default function AnmeldelseDetailPageLoading() {
  return (
    <main className="page container">
      <div className="detailsPageHeader">
        <div>
          <SkeletonHeading className="skeletonHeading-h2" />
          <SkeletonText lines={1} />
          <SkeletonCard numberOfCards={1} />
        </div>
        <SkeletonImage />
      </div>

      <SkeletonText lines={10} />
    </main>
  );
}
