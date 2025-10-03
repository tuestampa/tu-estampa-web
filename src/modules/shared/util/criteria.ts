export type Operator =
  | "="
  | "!="
  | "<"
  | "<="
  | ">"
  | ">="
  | "contains"
  | "contains by score"
  | "not contains";

export type Filter = {
  field: string;
  operator: Operator;
  value: any;
};

export type Sort = {
  field: string;
  direction: "asc" | "desc";
};
export type Criteria = {
  size?: number;
  page?: number;
  filters?: Filter[];
  sorts?: Sort[];
};
export type StrictCriteria = {
  size: number;
  page: number;
  filters: Filter[];
  sorts: Sort[];
};
export type ConfigWithCriteria<T extends Object = {}> = T & {
  criteria?: Criteria;
};

export function makeStrictCriteria(
  params: Partial<StrictCriteria>
): StrictCriteria {
  return {
    size: params.size ?? 12,
    page: params.page ?? 1,
    filters: params.filters ?? [],
    sorts: params.sorts ?? [{ field: "createdAt", direction: "desc" }],
  };
}

export function makeEncodedStrictCriteria(
  params: Partial<StrictCriteria>
): string {
  return encodeURIComponent(JSON.stringify(makeStrictCriteria(params)));
}
