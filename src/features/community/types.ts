export type RoleColor = 'emerald' | 'teal' | 'sky' | 'orange' | 'purple';

export type Contact = {
  id: string;
  firstName: string;
  lastName: string;
  role: string;
  roleColor: RoleColor;
  phone: string;
  address: string;
};

export type NewContact = Omit<Contact, 'id'>;

export type Agreement = {
  id: string;
  title: string;
  description: string;
  body: string;
};

export type NewAgreement = Omit<Agreement, 'id'>;
