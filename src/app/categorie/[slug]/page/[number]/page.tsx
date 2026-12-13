import { collection, collectionMetadata, CollectionPage, collectionPages } from "@/components/shop/CollectionPage";

type Props = { params: { slug: string; number: string } };
const group = "categorie";
export const dynamicParams = false;

export function generateStaticParams() {
  return collectionPages(group);
}

export function generateMetadata({ params }: Props) {
  return collectionMetadata(collection(group, params.slug, params.number));
}

export default function Page({ params }: Props) {
  return <CollectionPage {...collection(group, params.slug, params.number)} />;
}
