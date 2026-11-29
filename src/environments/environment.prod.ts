/**
 * Production (Firebase Hosting) : remplace environment.ts dans la configuration « production » d'angular.json, celle de
 * `ng build` par défaut. L'API est sur un autre domaine : son CORS_ORIGINS doit contenir l'adresse du site.
 */
export const environment = {
  production: true,
  apiUrl: 'https://batulo-api-mody-018d95b46299.herokuapp.com',
};
