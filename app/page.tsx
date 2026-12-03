import { Suspense } from "react";
import Homepage from "../components/homepage";
import HomepageFromUrl from "../components/homepageFromUrl";
import { getFeedData } from "../sanity/fetch";

export const revalidate = 3600;

// No searchParams here: reading them would render this page on every request.
// ?q= is read in the browser by HomepageFromUrl instead.
export default async function Page() {
  const { questions, topics, trending } = await getFeedData();

  return (
    <Suspense fallback={<Homepage questions={questions} topics={topics} trending={trending} />}>
      <HomepageFromUrl questions={questions} topics={topics} trending={trending} />
    </Suspense>
  );
}
