<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Translation;
use Illuminate\Http\Request;

class TranslationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Translation::query();

        if ($request->filled('locale')) {
            $query->where('locale', $this->normalizeLocale($request->input('locale')));
        }
        if ($request->filled('group')) {
            $query->where('group', $request->input('group'));
        }
        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('key', 'like', "%{$search}%")
                    ->orWhere('value', 'like', "%{$search}%");
            });
        }

        $translations = $query->orderBy('locale')
            ->orderBy('group')
            ->orderBy('key')
            ->paginate(min((int) $request->input('per_page', 50), 500));

        return response()->json([
            'success' => true,
            'message' => 'Translations retrieved successfully.',
            'data' => $translations,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'locale' => ['required', 'string', 'in:en,fa,ps,prs,pus'],
            'group' => ['sometimes', 'string', 'max:100'],
            'key' => ['required', 'string', 'max:255'],
            'value' => ['nullable'],
            'translations' => ['sometimes', 'array'],
        ]);

        if (isset($validated['translations'])) {
            return $this->bulkStore($validated['translations']);
        }

        $validated['group'] = $validated['group'] ?? 'general';
        $validated['value'] = $this->stringValue($validated['value'] ?? null);

        $translation = Translation::updateOrCreate(
            [
                'locale' => $this->normalizeLocale($validated['locale']),
                'group' => $validated['group'],
                'key' => $validated['key'],
            ],
            ['value' => $validated['value']]
        );

        return response()->json([
            'success' => true,
            'message' => 'Translation saved successfully.',
            'data' => $translation,
        ], 200);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $translation = Translation::findOrFail($id);

        return response()->json([
            'success' => true,
            'message' => 'Translation retrieved successfully.',
            'data' => $translation,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $translation = Translation::findOrFail($id);

        $validated = $request->validate([
            'locale' => ['sometimes', 'required', 'string', 'in:en,fa,ps,prs,pus'],
            'group' => ['sometimes', 'required', 'string', 'max:100'],
            'key' => ['sometimes', 'required', 'string', 'max:255'],
            'value' => ['sometimes', 'nullable'],
        ]);

        if (array_key_exists('value', $validated)) {
            $validated['value'] = $this->stringValue($validated['value']);
        }

        if (array_key_exists('locale', $validated)) {\n            $validated['locale'] = $this->normalizeLocale($validated['locale']);\n        }\n\n        $translation->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Translation updated successfully.',
            'data' => $translation->fresh(),
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $translation = Translation::findOrFail($id);
        $translation->delete();

        return response()->json([
            'success' => true,
            'message' => 'Translation deleted successfully.',
        ]);
    }

    public function bulkUpdate(Request $request)
    {
        $validated = $request->validate([
            'translations' => ['required', 'array'],
        ]);

        return $this->bulkStore($validated['translations']);
    }

    public function publicIndex(Request $request)
    {
        $locale = $this->normalizeLocale($request->input('locale', app()->getLocale()));
        $translations = Translation::where('locale', $locale)
            ->orderBy('group')
            ->orderBy('key')
            ->get();

        $data = [];
        foreach ($translations as $translation) {
            $data[$translation->group][$translation->key] = $translation->value;
        }

        return response()->json([
            'success' => true,
            'data' => $data,
        ]);
    }

    private function bulkStore(array $translations)
    {
        $count = 0;

        foreach ($translations as $translation) {
            if (! is_array($translation)
                || empty($translation['locale'])
                || empty($translation['key'])
            ) {
                abort(422, 'Each translation requires locale and key.');
            }

            Translation::updateOrCreate(
                [
                    'locale' => $this->normalizeLocale($translation['locale']),
                    'group' => $translation['group'] ?? 'general',
                    'key' => $translation['key'],
                ],
                ['value' => $this->stringValue($translation['value'] ?? null)]
            );
            $count++;
        }

        return response()->json([
            'success' => true,
            'message' => "{$count} translations saved successfully.",
            'data' => ['count' => $count],
        ]);
    }

    private function normalizeLocale(string $locale): string\n    {\n        return match ($locale) {\n            'prs' => 'fa',\n            'pus' => 'ps',\n            default => $locale,\n        };\n    }\n\n    private function stringValue(mixed $value): ?string
    {
        if ($value === null) {
            return null;
        }
        if (is_string($value) || is_numeric($value)) {
            return (string) $value;
        }

        return json_encode($value, JSON_UNESCAPED_UNICODE);
    }
}
