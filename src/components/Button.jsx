export function Button({ label }) {
  return (
    <button className="flex justify-center items-center gap-1.5 w-[100px] bg-white px-4 py-2.5 rounded border-[0.5px] border-solid border-neutral-200">
      {label}
    </button>
  );
}
