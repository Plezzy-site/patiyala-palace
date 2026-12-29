<?php
/**
 * Patiyala Palace - Database Configuration
 * Hostinger MySQL database credentials
 */

return [
    'host'     => getenv('DB_HOST') ?: 'localhost',
    'dbname'   => getenv('DB_NAME') ?: 'u364814416_Patiyala',
    'username' => getenv('DB_USER') ?: 'u364814416_Admin_Patiyala',
    'password' => getenv('DB_PASS') ?: 'PatiyalaPalace@123',
    'charset'  => 'utf8mb4'
];
