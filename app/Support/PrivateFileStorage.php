<?php

namespace App\Support;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use RuntimeException;

class PrivateFileStorage
{
    public function store(UploadedFile $uploadedFile, string $directory): string
    {
        $temporaryPath = $uploadedFile->getPathname();
        $stream = fopen($temporaryPath, 'r');

        if ($stream === false) {
            throw new RuntimeException('No se pudo abrir el archivo temporal para guardarlo.');
        }

        try {
            $path = $uploadedFile->hashName($directory);

            if (! Storage::disk('local')->put($path, $stream)) {
                throw new RuntimeException('No se pudo guardar el archivo privado.');
            }
        } finally {
            fclose($stream);
        }

        return $path;
    }
}
