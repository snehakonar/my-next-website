import Badge from "@/components/ui/badge";

export default function IntroducingSevenVerseCard({
  title,
  description,
  tags,
  index,
}: {
  title: string;
  description: string;
  tags: string[];
  index: string;
}) {
  return (
    <div className="flex pb-10 max-md:flex-col max-md:gap-4">
      <div className="basis-1/2 text-[34px] md:text-[43px]">
        <p className="font-secondary">{index}</p>
        <p className="text-cc-secondary">{title} VERSE</p>
      </div>
      <div className="basis-1/2 flex flex-col gap-4">
        <p>{description}</p>
        <div className="flex flex-wrap gap-3">
          {tags.map((tag, i) => {
            return <Badge key={i}>{tag}</Badge>;
          })}
          <Badge variant="success">& more</Badge>
        </div>
      </div>
    </div>
  );
}
