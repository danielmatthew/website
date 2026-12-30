// TODO: placeholder content, to be replaced before this ships.
// Everything in [square brackets] is still to be written.

export interface Project {
  slug: string;
  group: "design-time" | "browse-time" | "upstream" | "building";
  type: string;
  status: string;
  title: string;
  description: string;
  /** Links without an href yet go to the project's own page */
  links: { label: string; href?: string }[];
}

export const PROJECT_GROUPS: {
  id: string;
  title: string;
  intro: string;
}[] = [
  {
    id: "design-time",
    title: "At design time",
    intro: "[Figma plugin and widgets.]",
  },
  {
    id: "browse-time",
    title: "At browse and test time",
    intro: "[Browser extensions.]",
  },
  {
    id: "upstream",
    title: "Upstream",
    intro: "[Open source contributions.]",
  },
  {
    id: "building",
    title: "Currently building",
    intro: "[Work in progress.]",
  },
];

const description = "[One line: what it does and who it helps.]";
const links = [{ label: "Source" }, { label: "Install" }];

export const projects: Project[] = [
  {
    slug: "figma-plugin",
    group: "design-time",
    type: "Figma plugin",
    status: "Maintained",
    title: "[Plugin name]",
    description,
    links,
  },
  {
    slug: "figma-widget",
    group: "design-time",
    type: "Figma widget",
    status: "Maintained",
    title: "[Widget name]",
    description,
    links,
  },
  {
    slug: "browser-extension",
    group: "browse-time",
    type: "Browser extension",
    status: "In progress",
    title: "[Extension name]",
    description,
    links,
  },
  {
    slug: "second-browser-extension",
    group: "browse-time",
    type: "Browser extension",
    status: "Maintained",
    title: "[Second extension name]",
    description,
    links,
  },
  {
    slug: "open-source",
    group: "upstream",
    type: "Open source",
    status: "Ongoing",
    title: "[Open source project name]",
    description: "[One line: what you changed and the barrier it removed.]",
    links: [{ label: "Pull requests" }, { label: "Project" }],
  },
  {
    slug: "in-progress",
    group: "building",
    type: "In progress",
    status: "In progress",
    title: "[Project in progress]",
    description,
    links: [{ label: "Follow progress" }],
  },
];
