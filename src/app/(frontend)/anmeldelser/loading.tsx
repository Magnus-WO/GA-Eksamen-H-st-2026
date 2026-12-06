import SkeletonBlock from "@/app/Components/skeleton/SkeletonBlock";
import SkeletonHeading from "@/app/Components/skeleton/SkeletonHeading";
import SkeletonText from "@/app/Components/skeleton/SkeletonText";
import SkeletonCard from "@/app/Components/skeleton/SkeletonCard";

export default function AnmeldelserPageLoading() {
  return (
    <main className="page container">
      <SkeletonHeading />
      <SkeletonText lines={3} />
      <SkeletonBlock />
      <SkeletonHeading className="skeletonHeading-h2" />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(18.75rem, 1fr))",
          marginBlockStart: "3rem",

          gap: "2rem",
        }}
      >
        <SkeletonCard numberOfCards={6} />
      </div>
    </main>
  );
}
