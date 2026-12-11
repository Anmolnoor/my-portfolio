export interface CurrentlyBuildingItem {
  iconKey: "code" | "server";
  label: string;
  title: string;
  description: string;
  link?: string;
}

export const currentlyBuilding: CurrentlyBuildingItem[] = [
  {
    iconKey: "code",
    label: "PRIVATE PROJECT",
    title: "skep",
    description:
      "A local-first supervisor for AI coding agents — sandboxed workers, independent re-verification, and human approval before changes land. Current development is private (July 2026 launch story).",
    link: "/blog/beekeeper-fcli-skep-journey",
  },
  {
    iconKey: "server",
    label: "HOMELAB / INFRA",
    title: "Homelab / Infra",
    description:
      "Experimenting with self-hosted infra, automation, and observability.",
    link: "/blog/homelab-current-setup",
  },
];
