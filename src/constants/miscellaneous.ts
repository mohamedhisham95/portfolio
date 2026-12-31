export type ProjectFilter = "all" | "flagship" | "experiment";

const project_category_list: { label: string; value: ProjectFilter }[] = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "Flagship",
    value: "flagship",
  },
  {
    label: "Experiments",
    value: "experiment",
  },
];

export { project_category_list };
