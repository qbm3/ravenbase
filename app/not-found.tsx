import { PageBlocks } from "@/components/PageBlocks";

export default function NotFound() {
  return (
    <PageBlocks
      page={{ slug: "", name: "Page not found", title: "This page is not here", intro: "The address may have changed. Use the menu above to find your way.", blocks: [] }}
    />
  );
}
