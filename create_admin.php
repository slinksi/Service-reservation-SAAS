<?php

require __DIR__ . '/vendor/autoload.php';

$app = require __DIR__ . '/bootstrap/app.php';

$kernel = $app->make(\Illuminate\Contracts\Console\Kernel::class);

$kernel->bootstrap();

use App\Models\User;
use Illuminate\Support\Facades\Hash;

// Check if admin exists
$admin = User::where('email', 'admin@example.com')->first();

if (!$admin) {
    $admin = User::create([
        'name' => 'Admin User',
        'email' => 'admin@example.com',
        'password' => Hash::make('password123'),
        'role' => 'admin',
        'email_verified_at' => now(),
    ]);
    echo 'Admin user created: ' . $admin->email . PHP_EOL;
    echo 'Password: password123' . PHP_EOL;
} else {
    echo 'Admin user already exists: ' . $admin->email . PHP_EOL;
}
