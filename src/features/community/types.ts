export type RoleColor = 'emerald' | 'teal' | 'sky' | 'orange' | 'purple';

export type Community = {
  id: string;
  name: string;
};

export type Contact = {
  id: string;
  name: string;
  role: string | null;
  phone: string | null;
  address: string | null;
};

export type NewContact = Omit<Contact, 'id'>;

export type Agreement = {
  id: string;
  title: string;
  content: string;
};

export type NewAgreement = Omit<Agreement, 'id'>;
