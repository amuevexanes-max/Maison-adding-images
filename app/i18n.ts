'use client';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpBackend from 'i18next-http-backend';

i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    supportedLngs: ['en', 'sw', 'es', 'de'],
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: {
        translation: {
          welcome: "Welcome to our shop!",
          cart: "Cart",
          help: "Help",
          myAccount: "My Account",
          orderHistory: "Order History",
          shippingAddresses: "Shipping Addresses",
          login: "Login",
          logout: "Logout",
          signup: "Sign Up"
        },
      },
      sw: {
        translation: {
          welcome: "Karibu kwenye duka letu!",
          cart: "Kikapu",
          help: "Msaada",
          myAccount: "Akaunti Yangu",
          orderHistory: "Historia ya Oda",
          shippingAddresses: "Anwani za Usafirishaji",
          login: "Ingia",
          logout: "Toka",
          signup: "Jisajili"
        },
      },
      es: {
        translation: {
          welcome: "¡Bienvenido a nuestra tienda!",
          cart: "Carrito",
          help: "Ayuda",
          myAccount: "Mi cuenta",
          orderHistory: "Historial de pedidos",
          shippingAddresses: "Direcciones de envío",
          login: "Iniciar sesión",
          logout: "Cerrar sesión",
          signup: "Registrarse"
        },
      },
      de: {
        translation: {
          welcome: "Willkommen in unserem Laden!",
          cart: "Warenkorb",
          help: "Hilfe",
          myAccount: "Mein Konto",
          orderHistory: "Bestellverlauf",
          shippingAddresses: "Lieferadressen",
          login: "Einloggen",
          logout: "Ausloggen",
          signup: "Registrieren"
        },
      },
    },
  });

export default i18n;
