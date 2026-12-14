import Carousel from "../../../../components/Carousel";
import getProject from "../../../../lib/getProject";
import Image from "next/image";

export default async function EtcSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    return <div className="p-8">Project not found</div>;
  }

  return (
    <main className="flex flex-1 flex-col py-8 sm:py-10">
      <div className="prose prose-slate dark:prose-invert max-w-none">
        <h1 className="text-3xl font-bold">{project.title}</h1>
        <h2 className="text-lg font-semibold mb-4 text-gray-400 opacity-75">
          {project.joinedAt}
        </h2>
        <div dangerouslySetInnerHTML={{ __html: project.description }} />
        {project.previewImg && (
          <Image src={project.previewImg} alt={slug === "hackathon-smart-city-2" ? "Go Green" : project.title} width={230} height={62}
            className="my-6 h-auto max-w-full" />
        )}
        {project.slides && project.slides.length > 0 && (
          <div className="w-full py-6">
            <Carousel slides={project.slides} />
          </div>
        )}
      </div>
    </main>
  );
}
