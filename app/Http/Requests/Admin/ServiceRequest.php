<?php

namespace App\Http\Requests\Admin;

use App\Models\Service;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ServiceRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        /** @var Service|null $service */
        $service = $this->route('service');

        return [
            'name' => ['required', 'string', 'max:120'],
            'slug' => [
                'nullable',
                'string',
                'max:120',
                'alpha_dash',
                Rule::unique('services', 'slug')->ignore($service?->id),
            ],
            'short' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:2000'],
            'tone' => ['required', 'string', Rule::in(['amber', 'gold', 'copper', 'stage', 'graphite'])],
            'points' => ['nullable', 'array', 'max:10'],
            'points.*' => ['required', 'string', 'max:200'],
        ];
    }
}
