export interface TestData {
  menuName: string;
  subMenu: string;
  filters: FilterData[];
}

export interface FilterData {
  filterName: string;
  options: string[];
}