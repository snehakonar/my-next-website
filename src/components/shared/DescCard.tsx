export default function DescCard({
  title,
  description,
  sequence,
}: {
  sequence: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-5">
      <div>
        <p className="text-xl md:text-2xl pt-3 font-secondary">{sequence}</p>
      </div>
      <div className="flex flex-col gap-3">
        <h5 className="text-[24px] md:text-[32px]">{title}</h5>
        <p className=" text-light">{description}</p>
      </div>
    </div>
  );
}
