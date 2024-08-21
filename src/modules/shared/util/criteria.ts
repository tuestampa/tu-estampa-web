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
