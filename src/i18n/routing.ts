import { appConfig } from "@/config/app";
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "pl"],
  // per deployment – see appConfig
  defaultLocale: appConfig.defaultLocale,
  localePrefix: "as-needed",
  localeDetection: false,
  pathnames: {
    "/": "/",
    "/login": {
      en: "/login",
      pl: "/zaloguj-sie",
    },
    "/register": {
      en: "/register",
      pl: "/rejestracja",
    },
    "/verify-email": {
      en: "/verify-email",
      pl: "/weryfikacja-email",
    },
    "/reset-password": {
      en: "/reset-password",
      pl: "/przywracanie-hasla",
    },
    "/new-password": {
      en: "/new-password",
      pl: "/nowe-haslo",
    },
    "/url-expired": {
      en: "/url-expired",
      pl: "/url-wygasl",
    },
    "/welcome": {
      en: "/welcome",
      pl: "/powitanie",
    },
    "/admin": {
      pl: "/administrator",
      en: "/admin",
    },
    "/admin/inquiries": {
      pl: "/administrator/zapytania",
      en: "/admin/inquiries",
    },
    "/admin/inquiries/[inquiryId]": {
      pl: "/administrator/zapytania/[inquiryId]",
      en: "/admin/inquiries/[inquiryId]",
    },
    "/admin/clients": {
      pl: "/administrator/klienci",
      en: "/admin/clients",
    },
    "/admin/clients/create": {
      pl: "/administrator/klienci/dodaj",
      en: "/admin/clients/create",
    },
    "/admin/clients/[clientId]": {
      pl: "/administrator/klienci/[clientId]",
      en: "/admin/clients/[clientId]",
    },
    "/admin/clients/[clientId]/edit": {
      pl: "/administrator/klienci/[clientId]/edytuj",
      en: "/admin/clients/[clientId]/edit",
    },
    "/admin/events": {
      pl: "/administrator/wydarzenia",
      en: "/admin/events",
    },
    "/admin/events/create": {
      pl: "/administrator/wydarzenia/dodaj",
      en: "/admin/events/create",
    },
    "/admin/events/[eventId]": {
      pl: "/administrator/wydarzenia/[eventId]",
      en: "/admin/events/[eventId]",
    },
    "/admin/events/[eventId]/edit": {
      pl: "/administrator/wydarzenia/[eventId]/edytuj",
      en: "/admin/events/[eventId]/edit",
    },
    "/admin/contracts": {
      pl: "/administrator/umowy",
      en: "/admin/contracts",
    },
    "/admin/contracts/create": {
      pl: "/administrator/umowy/dodaj",
      en: "/admin/contracts/create",
    },
    "/admin/contracts/[contractId]": {
      pl: "/administrator/umowy/[contractId]",
      en: "/admin/contracts/[contractId]",
    },
    "/admin/playlists": {
      pl: "/administrator/listy-utworow",
      en: "/admin/playlists",
    },
    "/admin/playlists/[playlistId]": {
      pl: "/administrator/listy-utworow/[playlistId]",
      en: "/admin/playlists/[playlistId]",
    },
    "/admin/playlists/[playlistId]/print": {
      pl: "/administrator/listy-utworow/[playlistId]/wydruk",
      en: "/admin/playlists/[playlistId]/print",
    },
    "/admin/settings/account-details": {
      pl: "/administrator/ustawienia/konto",
      en: "/admin/settings/account-details",
    },
    "/admin/settings/business-details": {
      pl: "/administrator/ustawienia/dane-firmy",
      en: "/admin/settings/business-details",
    },
    "/admin/settings/contract-details": {
      pl: "/administrator/ustawienia/umowa",
      en: "/admin/settings/contract-details",
    },
    "/admin/settings/packages": {
      pl: "/administrator/ustawienia/pakiety",
      en: "/admin/settings/packages",
    },
    "/admin/settings/addons": {
      pl: "/administrator/ustawienia/dodatki",
      en: "/admin/settings/addons",
    },
    "/dashboard": {
      pl: "/panel-klienta",
      en: "/dashboard",
    },
    "/dashboard/events": {
      pl: "/panel-klienta/wydarzenia",
      en: "/dashboard/events",
    },
    "/dashboard/contracts": {
      pl: "/panel-klienta/umowy",
      en: "/dashboard/contracts",
    },
    "/dashboard/playlists": {
      pl: "/panel-klienta/listy-utworow",
      en: "/dashboard/playlists",
    },
    "/dashboard/event/edit": {
      pl: "/panel-klienta/wydarzenie/edycja",
      en: "/dashboard/event/edit",
    },
    "/dashboard/notes": {
      pl: "/panel-klienta/notatki",
      en: "/dashboard/notes",
    },
    "/dashboard/addons": {
      pl: "/panel-klienta/dodatki",
      en: "/dashboard/addons",
    },
    "/dashboard/wedding": {
      pl: "/panel-klienta/wesele",
      en: "/dashboard/wedding",
    },
    "/dashboard/account": {
      pl: "/panel-klienta/konto",
      en: "/dashboard/account",
    },
    "/dashboard/account/details": {
      pl: "/panel-klienta/konto/moje-dane",
      en: "/dashboard/account/details",
    },
    "/dashboard/account/login": {
      pl: "/panel-klienta/konto/logowanie",
      en: "/dashboard/account/login",
    },
    "/terms-and-conditions": {
      en: "/terms-and-conditions",
      pl: "/regulamin",
    },
    "/privacy-policy": {
      en: "/privacy-policy",
      pl: "/polityka-prywatnosci",
    },
  },
});
