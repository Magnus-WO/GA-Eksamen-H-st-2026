import SkeletonBlock from "../Components/skeleton/SkeletonBlock";

export default function HomePageLoading() {
  return (
    <main className="page container">
      <SkeletonBlock />
      <SkeletonBlock />
      <SkeletonBlock />
      <SkeletonBlock />
    </main>
  );
}
