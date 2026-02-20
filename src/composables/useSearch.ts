import type { DataType } from "@/types/search";

export const useSearch = async (
  query: string,
  page: number
): Promise<{ data: DataType[]; limit: number }> => {
  await new Promise((_) => setTimeout(_, 1000));

  const res = await fetch("/data.json");
  const data: DataType[] = await res.json();
  const pageSize = 10;
  const startIndex = page * pageSize;
  const endIndex = startIndex + pageSize;

  const newData = data.filter((item) => item.title.toLowerCase().includes(query.toLowerCase()));

  return {
    data: newData.slice(startIndex, endIndex),
    limit: newData.length > 0 ? Math.ceil(newData.length / 10) : 0,
  };
};
