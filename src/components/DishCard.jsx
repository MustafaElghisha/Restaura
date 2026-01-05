export default function DishCard({ project: { image, title, description } }) {
  return (
    <div className="p-4">
      <img src={image} alt={title} className="rounded-3xl" />
      <div>
        <h3 className="my-2 text-2xl font-bold tracking-tighter">{title}</h3>
        <p className="text-sm">{description}</p>
      </div>
    </div>
  );
}
