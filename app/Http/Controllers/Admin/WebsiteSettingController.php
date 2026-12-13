<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\WebsiteSetting;
use Illuminate\Http\Request;

class WebsiteSettingController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = WebsiteSetting::query();

        if ($request->filled('group')) {
            $query->where('group', $request->input('group'));
        }
        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('key', 'like', "%{$search}%")
                    ->orWhere('label', 'like', "%{$search}%");
            });
        }

        $settings = $query->orderBy('group')->orderBy('key')->get();

        return response()->json([
            'success' => true,
            'message' => 'Settings retrieved successfully.',
            'data' => $settings,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'key' => ['required', 'string', 'max:255', 'regex:/^[A-Za-z0-9_.-]+$/', 'unique:website_settings,key'],
            'value' => ['nullable'],
            'type' => ['sometimes', 'string', 'max:30'],
            'group' => ['sometimes', 'string', 'max:100'],
            'label' => ['sometimes', 'nullable', 'string', 'max:255'],
            'is_public' => ['sometimes', 'boolean'],
        ]);

        $setting = WebsiteSetting::create([
            ...$validated,
            'value' => $this->normalizeValue($validated['value'] ?? null),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Setting created successfully.',
            'data' => $setting,
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $setting = $this->findSetting($id);

        return response()->json([
            'success' => true,
            'message' => 'Setting retrieved successfully.',
            'data' => $setting,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $setting = $this->findSetting($id);

        $validated = $request->validate([
            'key' => ['sometimes', 'required', 'string', 'max:255', 'regex:/^[A-Za-z0-9_.-]+$/', 'unique:website_settings,key,'.$setting->id],
            'value' => ['sometimes', 'nullable'],
            'type' => ['sometimes', 'string', 'max:30'],
            'group' => ['sometimes', 'string', 'max:100'],
            'label' => ['sometimes', 'nullable', 'string', 'max:255'],
            'is_public' => ['sometimes', 'boolean'],
        ]);

        if (array_key_exists('value', $validated)) {
            $validated['value'] = $this->normalizeValue($validated['value']);
        }

        $setting->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Setting updated successfully.',
            'data' => $setting->fresh(),
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $setting = $this->findSetting($id);
        $setting->delete();

        return response()->json([
            'success' => true,
            'message' => 'Setting deleted successfully.',
        ]);
    }

    public function bulkUpdate(Request $request)
    {
        $validated = $request->validate([
            'settings' => ['required', 'array'],
        ]);

        $count = 0;
        foreach ($validated['settings'] as $setting) {
            if (! is_array($setting) || empty($setting['key'])) {
                abort(422, 'Each setting requires a key.');
            }

            WebsiteSetting::updateOrCreate(
                ['key' => $setting['key']],
                [
                    'value' => $this->normalizeValue($setting['value'] ?? null),
                    'type' => $setting['type'] ?? 'text',
                    'group' => $setting['group'] ?? 'general',
                    'label' => $setting['label'] ?? null,
                    'is_public' => $setting['is_public'] ?? true,
                ]
            );
            $count++;
        }

        return response()->json([
            'success' => true,
            'message' => "{$count} settings saved successfully.",
            'data' => ['count' => $count],
        ]);
    }

    public function publicIndex()
    {
        $settings = WebsiteSetting::where('is_public', true)
            ->orderBy('group')
            ->orderBy('key')
            ->get();

        $data = [];
        foreach ($settings as $setting) {
            $data[$setting->key] = $this->decodeValue($setting);
        }

        return response()->json([
            'success' => true,
            'data' => $data,
        ]);
    }

    private function findSetting(string $id): WebsiteSetting
    {
        return is_numeric($id)
            ? WebsiteSetting::findOrFail($id)
            : WebsiteSetting::where('key', $id)->firstOrFail();
    }

    private function decodeValue(WebsiteSetting $setting): mixed
    {
        $value = $setting->value;
        if ($value === null) {
            return null;
        }

        if ($setting->type === 'boolean') {
            return filter_var($value, FILTER_VALIDATE_BOOLEAN);
        }
        if ($setting->type === 'integer') {
            return (int) $value;
        }
        if ($setting->type === 'number') {
            return (float) $value;
        }
        if (in_array($setting->type, ['json', 'array', 'object'], true)) {
            $decoded = json_decode($value, true);

            return json_last_error() === JSON_ERROR_NONE ? $decoded : $value;
        }

        return $value;
    }

    private function normalizeValue(mixed $value): ?string
    {
        if ($value === null) {
            return null;
        }
        if (is_array($value)) {
            return json_encode($value, JSON_UNESCAPED_UNICODE);
        }
        if (is_bool($value)) {
            return $value ? 'true' : 'false';
        }

        return (string) $value;
    }
}
