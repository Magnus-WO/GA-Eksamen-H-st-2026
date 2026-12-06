import SkeletonImage from "@/app/Components/skeleton/SkeletonImage";
import SkeletonHeading from "@/app/Components/skeleton/SkeletonHeading";
import SkeletonText from "@/app/Components/skeleton/SkeletonText";
import SkeletonCard from "@/app/Components/skeleton/SkeletonCard";

export default function BidragsyterLoadingPage() {
  return (
    <main className="page container UserPage">
      <div className="userPageHeader">
        <SkeletonImage className="avatarImage" />
        <SkeletonHeading className="skeletonHeading-h2" />
      </div>{" "}
      <SkeletonHeading />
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
