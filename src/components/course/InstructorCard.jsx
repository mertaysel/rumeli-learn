export default function InstructorCard({ name, image, bio }) {
  return (
    <div className="glass rounded-2xl p-4 flex items-center gap-4">
      <img
        src={image}
        alt={name}
        className="h-14 w-14 rounded-2xl object-cover border border-white/10"
      />
      <div>
        <div className="font-extrabold">{name}</div>
        <div className="text-sm text-slate-400">{bio}</div>
      </div>
    </div>
  );
}
