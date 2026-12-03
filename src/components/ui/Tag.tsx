/* Small outlined tech tag. */
export default function Tag({ children }: { children: string }) {
  return (
    <li className="rounded-md border border-black/15 bg-gray-50 px-2.5 py-1 text-[12px] font-semibold text-gray-700">
      {children}
    </li>
  );
}
