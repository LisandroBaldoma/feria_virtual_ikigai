<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('stores', function (Blueprint $table): void {
            $table->string('transfer_alias', 100)->nullable()->after('profile_image_path');
            $table->timestamp('suspended_at')->nullable()->after('approved_at');
            $table->timestamp('deactivated_at')->nullable()->after('suspended_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('stores', function (Blueprint $table): void {
            $table->dropColumn(['transfer_alias', 'suspended_at', 'deactivated_at']);
        });
    }
};
