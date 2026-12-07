export type ParentStatus = "activa" | "invitación enviada";

export interface ChildParent {
  id: string;
  name: string;
  relation: string;
  status: ParentStatus;
  initials: string;
  avatarBg: string;
  avatarColor: string;
}

export interface Child {
  id: string;
  name: string;
  initials: string;
  avatarBg: string;
  avatarColor: string;
  age: number;
  sala: string;
  birthdate: string;
  ingreso: string;
  allergies: string;
  parents: ChildParent[];
}

export const children: Child[] = [
  {
    id: "mateo",
    name: "Mateo Fernández",
    initials: "M",
    avatarBg: "#A9D9E8",
    avatarColor: "#1F7A93",
    age: 3,
    sala: "Soles",
    birthdate: "12 mar 2022",
    ingreso: "feb 2025",
    allergies:
      "Alergia al maní. Evitar frutos secos. Lleva inhalador en la mochila.",
    parents: [
      {
        id: "lucia",
        name: "Lucía Fernández",
        relation: "Mamá",
        status: "activa",
        initials: "L",
        avatarBg: "#C9B6E8",
        avatarColor: "#fff",
      },
      {
        id: "diego",
        name: "Diego Fernández",
        relation: "Papá",
        status: "invitación enviada",
        initials: "D",
        avatarBg: "#A9C7E8",
        avatarColor: "#fff",
      },
    ],
  },
];
