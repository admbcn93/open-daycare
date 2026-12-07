export type PostType = "logro" | "actividad" | "anuncio";

export interface PostAuthor {
  name: string;
  initials: string;
  avatarBg: string;
  avatarColor: string;
}

export interface PostPhoto {
  label: string;
}

export interface Post {
  id: string;
  author: PostAuthor;
  time: string;
  type: PostType;
  recipients: string;
  content: string;
  likes: number;
  comments: number;
  photo?: PostPhoto;
}

export const posts: Post[] = [
  {
    id: "post-logro-orinal",
    author: {
      name: "Mateo",
      initials: "M",
      avatarBg: "#A9D9E8",
      avatarColor: "#1F7A93",
    },
    time: "14:20 · publicado por vos",
    type: "logro",
    recipients: "familia de Mateo",
    content:
      "¡Usó el orinal solito por primera vez! Estaba feliz de contárselo a todos. Un gran paso.",
    likes: 3,
    comments: 1,
  },
  {
    id: "post-actividad-temparas",
    author: {
      name: "Mateo",
      initials: "M",
      avatarBg: "#A9D9E8",
      avatarColor: "#1F7A93",
    },
    time: "09:40 · publicado por vos",
    type: "actividad",
    recipients: "familia de Mateo",
    content:
      "Pintamos con témperas esta mañana. Mateo eligió el azul para todo y se concentró un montón mezclando colores.",
    likes: 5,
    comments: 2,
    photo: {
      label: "Foto · pintando con témperas",
    },
  },
  {
    id: "post-anuncio-parque",
    author: {
      name: "Anuncio general",
      initials: "",
      avatarBg: "#CCD8F4",
      avatarColor: "#4E72C8",
    },
    time: "07:50 · publicado por vos",
    type: "anuncio",
    recipients: "toda la sala",
    content:
      "El viernes salimos al parque por la mañana. Recuerden mandar gorra y una botellita de agua.",
    likes: 8,
    comments: 0,
  },
];
