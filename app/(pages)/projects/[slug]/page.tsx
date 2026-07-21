import getPost from "../../../../lib/getCompany";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return <div className="p-8">Project not found</div>;
  }

  return (
    <main className="flex flex-1 flex-col py-8 sm:py-10">
      <div className="prose prose-slate dark:prose-invert max-w-none">
        <h1 className="text-2xl font-bold mb-4">{post.title}</h1>
        <div dangerouslySetInnerHTML={{ __html: post.compiled }} />
      </div>
    </main>
  );
}
