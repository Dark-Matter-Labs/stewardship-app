export type Space = {
  id: string;
  name: string;
  slug: string;
};

/** An agent or actant as shown in lists: `image` is the uploaded image or the external link. */
export type Person = {
  id: string;
  name: string;
  image: string | null;
};

export type Agent = Person & {
  motto: string | null;
  /** Every agent document that shares this email, including this one. */
  ids: string[];
};

export type Actant = Person & {
  agents: Person[];
};

export type Relationship = {
  id: string;
  name: string;
  rights: string | null;
  responsibilities: string | null;
  rightHolder: Person[];
  responsibilityHolder: Person[];
};

export type ReportSummary = {
  id: string;
  name: string;
  type: string;
  image: string | null;
  reporter: Person | null;
  endorserCount: number;
  createdAt: string;
};

export type Report = {
  id: string;
  name: string;
  type: string;
  content: string;
  image: string | null;
  relationship: { id: string; name: string } | null;
  reporter: Person | null;
  endorsers: Person[];
};
