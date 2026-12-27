import type { Metadata } from "next";
import { PageBlocks } from "@/components/PageBlocks";
import { pages } from "@/lib/pages";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => pages.map(({ slug }) => ({ slug }));

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return pages.find((page) => page.slug === slug)!;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { name, intro } = await find(props);
  return { title: name, description: intro };
}

export default async function InnerPage(props: Props) {
  return <PageBlocks page={await find(props)} />;
}
