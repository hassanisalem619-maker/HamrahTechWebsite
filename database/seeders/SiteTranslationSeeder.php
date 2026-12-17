<?php

namespace Database\Seeders;

use App\Models\Translation;
use Illuminate\Database\Seeder;
use UnexpectedValueException;

class SiteTranslationSeeder extends Seeder
{
    /**
     * Seed the frontend translation catalog without replacing admin edits.
     */
    public function run(): void
    {
        $contents = file_get_contents(resource_path('js/i18n/translations.json'));

        if ($contents === false) {
            throw new UnexpectedValueException('The frontend translation catalog could not be read.');
        }

        $catalog = json_decode($contents, true, 512, JSON_THROW_ON_ERROR);
        $pageContentPath = resource_path('js/i18n/page-content.json');
        $pageContents = json_decode(
            file_get_contents($pageContentPath) ?: throw new UnexpectedValueException('The page content catalog could not be read.'),
            true,
            512,
            JSON_THROW_ON_ERROR
        );

        if (! is_array($catalog) || ! is_array($pageContents)) {
            throw new UnexpectedValueException('The frontend translation and page content catalogs must contain objects.');
        }

        foreach (['en' => 'en', 'prs' => 'fa', 'pus' => 'ps'] as $sourceLocale => $locale) {
            if (! isset($catalog[$sourceLocale], $pageContents[$sourceLocale])
                || ! is_array($catalog[$sourceLocale])
                || ! is_array($pageContents[$sourceLocale])
            ) {
                throw new UnexpectedValueException("The {$sourceLocale} translation or page content catalog is missing.");
            }

            foreach ($this->flatten([...$catalog[$sourceLocale], ...$pageContents[$sourceLocale]]) as $key => $value) {
                Translation::firstOrCreate(
                    ['locale' => $locale, 'group' => 'site', 'key' => $key],
                    ['value' => $value]
                );
            }
        }
    }

    /**
     * @param  array<string|int, mixed>  $values
     * @return array<string, string>
     */
    private function flatten(array $values, string $prefix = ''): array
    {
        $entries = [];

        foreach ($values as $key => $value) {
            $path = $prefix === '' ? (string) $key : "{$prefix}.{$key}";

            if (is_array($value)) {
                $entries += $this->flatten($value, $path);

                continue;
            }

            if (in_array((string) $key, ['id', 'category', 'img', 'imageUrl'], true)
                || is_int($value)
                || is_float($value)
                || is_bool($value)
            ) {
                continue;
            }

            if (! is_string($value)) {
                throw new UnexpectedValueException("The translation value at {$path} must be a string.");
            }

            $entries[$path] = $value;
        }

        return $entries;
    }
}
