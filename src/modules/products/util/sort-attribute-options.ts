interface AttributeOption {
  attributeName: string;
}

const ATTRIBUTE_PRIORITY: Record<string, number> = {
  Color: 0,
  "Color Secundario": 1,
  Tamaño: 2,
};

export function sortAttributeOptions<T extends AttributeOption>(
  options: T[],
): T[] {
  return [...options].sort((a, b) => {
    const pa = ATTRIBUTE_PRIORITY[a.attributeName] ?? Infinity;
    const pb = ATTRIBUTE_PRIORITY[b.attributeName] ?? Infinity;
    if (pa !== pb) return pa - pb;
    return a.attributeName.localeCompare(b.attributeName);
  });
}
