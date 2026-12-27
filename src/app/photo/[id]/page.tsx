import { Suspense, ViewTransition } from "react";
import Link from "next/link";
import { getPhotos } from "@/data/queries/photos";
import { PhotoContent, PhotoContentSkeleton } from "./photo-content";

export async function generateStaticParams() {
  const photos = await getPhotos();
  return photos.map((photo) => ({ id: photo.id }));
}

export default function PhotoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <ViewTransition
      enter={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      exit={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      default="none"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-4 sm:py-10">
        <Link
          href="/"
          prefetch={true}
          transitionTypes={["nav-back"]}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-white/40 hover:text-white transition-colors mb-4 sm:mb-8"
          style={{ viewTransitionName: "gallery-back-link" }}
        >
          ← Gallery
        </Link>

        <Suspense
          fallback={
            <ViewTransition exit="slide-down" default="none">
              <PhotoContentSkeleton />
            </ViewTransition>
          }
        >
          {params.then(({ id }) => (
            <ViewTransition enter="slide-up" default="none">
              <PhotoContent id={id} />
            </ViewTransition>
          ))}
        </Suspense>
      </div>
    </ViewTransition>
  );
}
