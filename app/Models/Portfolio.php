<?php

namespace App\Models;

use Database\Factories\PortfolioFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $slug
 * @property string $title
 * @property string $category
 * @property string $category_label
 * @property string $image
 * @property string|null $description
 * @property string|null $location
 * @property bool $is_placeholder
 * @property int $sort_order
 */
#[Fillable([
    'slug',
    'title',
    'category',
    'category_label',
    'image',
    'description',
    'location',
    'is_placeholder',
    'sort_order',
])]
class Portfolio extends Model
{
    /** @use HasFactory<PortfolioFactory> */
    use HasFactory;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'is_placeholder' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    /**
     * Convert model to frontend PortfolioItem shape.
     *
     * @return array<string, mixed>
     */
    public function toFrontendArray(): array
    {
        return [
            'id' => $this->slug,
            'title' => $this->title,
            'category' => $this->category,
            'categoryLabel' => $this->category_label,
            'image' => $this->image,
            'description' => $this->description,
            'location' => $this->location,
            'placeholder' => $this->is_placeholder,
        ];
    }
}
