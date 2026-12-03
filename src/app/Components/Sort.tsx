"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function Sort() {
  const searchParams = useSearchParams();

  const pathName = usePathname();
  const { replace } = useRouter();

  function handleSort(e: React.ChangeEvent<HTMLSelectElement>) {
    const params = new URLSearchParams(searchParams);
    params.delete("sort");

    const filter = e.target.value;

    if (!filter) {
      params.delete("sort");
    } else {
      params.set("sort", filter);
    }
    replace(`${pathName}?${params.toString()}`);
  }

  return (
    <select
      className="Sort"
      onChange={(e) => {
        handleSort(e);
      }}
    >
      <option value="-createdAt">Nyeste</option>
      <option value="createdAt">Eldste</option>
      <option value="-updatedAt">Sist oppdatert</option>
      <option value="updatedAt">Eldste oppdatert</option>
    </select>
  );
}
