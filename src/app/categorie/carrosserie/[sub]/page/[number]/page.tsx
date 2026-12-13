import { collection, collectionMetadata, CollectionPage, collectionPages } from "@/components/shop/CollectionPage";

type Props = { params: { sub: string; number: string } };
const group = "categorie/carrosserie";
export const dynamicParams = false;

export function generateStaticParams() {
  return collectionPages(group).map(({ slug, number }) => ({ sub: slug, number }));
}

export function generateMetadata({ params }: Props) {
  return collectionMetadata(collection(group, params.sub, params.number));
}

export default function Page({ params }: Props) {
  return <CollectionPage {...collection(group, params.sub, params.number)} />;
}
