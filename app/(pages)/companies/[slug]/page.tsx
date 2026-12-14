import getPost from "../../../../lib/getCompany";
import { notFound } from "next/navigation";
import { getSharePage, shareMetadata } from "../../../../lib/shareMetadata";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const parts = ["work", slug];
  const page = await getSharePage(parts);
  if (!page) notFound();
  return shareMetadata(parts, page);
}

export default async function CompanyPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) notFound();

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex flex-1 flex-col py-8 sm:py-10"
    >
      <div className="prose prose-slate dark:prose-invert max-w-none">
        <h1 className="text-2xl font-bold mb-4">{post.title}</h1>
        <div dangerouslySetInnerHTML={{ __html: post.compiled }} />
      </div>
    </main>
  );
}
