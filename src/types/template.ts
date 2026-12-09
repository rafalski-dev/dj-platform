// The DJ's name and the site address at the top and bottom of every email (from getSiteConfig())
export type EmailBrand = { name: string; url: string };

export type ForeignUserTemplateProps = {
  site: EmailBrand;
  locale: string;
  preview: string;
  heading: string;
  paragraphs: string[];
  button?: { label: string; url: string };
  link?: { label: string; url: string };
  footnote?: string;
};

export type VerifyEmailTemplateProps = {
  site: EmailBrand;
  locale: string;
  verifyUrl: string;
  messages: {
    preview: string;
    heading: string;
    greeting: string;
    intro: string;
    button: string;
    expiry: string;
    fallback: string;
    ignore: string;
  };
};

export type ResetPasswordTemplateProps = {
  site: EmailBrand;
  locale: string;
  resetUrl: string;
  messages: {
    preview: string;
    heading: string;
    greeting: string;
    intro: string;
    button: string;
    expiry: string;
    fallback: string;
    ignore: string;
  };
};

export type PasswordChangedTemplateProps = {
  site: EmailBrand;
  locale: string;
  loginUrl: string;
  messages: {
    preview: string;
    heading: string;
    greeting: string;
    intro: string;
    sessions: string;
    button: string;
    warning: string;
  };
};

export type EmailTemplateProps = {
  fullName: string;
  email: string;
  phone: string;
  eventDate: string;
  eventType: string;
  place: string;
  address: string;
  message: string;
  // the inquiry's page in the admin panel – accept / reject happen there
  inquiryUrl: string;
};
