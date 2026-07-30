<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS) Configuration
    |--------------------------------------------------------------------------
    |
    | Autorise le frontend React (localhost:5173/5174 en développement) à
    | appeler l'API Laravel depuis un autre port/origine. Sans ce fichier,
    | le navigateur bloque silencieusement les requêtes fetch/axios avec une
    | erreur "CORS policy" visible uniquement dans la console développeur.
    |
    */

    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    'allowed_methods' => ['*'],

    'allowed_origins' => [
        'http://localhost:5173',
        'http://localhost:5174',
        env('FRONTEND_URL', 'http://localhost:5173'),
    ],

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    // true si vous utilisez les cookies de session Sanctum (SPA stateful) ;
    // avec un simple token Bearer (notre cas ici), false suffit mais ne gêne pas.
    'supports_credentials' => true,

];
