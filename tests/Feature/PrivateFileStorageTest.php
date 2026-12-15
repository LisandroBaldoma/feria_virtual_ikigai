<?php

use App\Support\PrivateFileStorage;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

test('stores a private upload from its temporary pathname without resolving its real path', function () {
    Storage::fake('local');
    $sourceFile = UploadedFile::fake()->createWithContent('guide.pdf', 'contenido privado');
    $uploadedFile = Mockery::mock(UploadedFile::class);

    $uploadedFile->shouldReceive('getPathname')->once()->andReturn($sourceFile->getPathname());
    $uploadedFile->shouldReceive('hashName')->once()->with('digital-product-files')->andReturn('digital-product-files/guide.pdf');
    $uploadedFile->shouldNotReceive('getRealPath');

    $path = app(PrivateFileStorage::class)->store($uploadedFile, 'digital-product-files');

    expect($path)->toBe('digital-product-files/guide.pdf');
    Storage::disk('local')->assertExists($path);
    expect(Storage::disk('local')->get($path))->toBe('contenido privado');
});
