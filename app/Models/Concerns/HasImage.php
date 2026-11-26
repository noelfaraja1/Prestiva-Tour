<?php

namespace App\Models\Concerns;

use App\Support\Image;

/**
 * Gives a model a cover picture.
 *
 * Columns used: image_url (full link or path inside /public), image_alt, scene.
 * When image_url is empty a built-in illustration is shown instead, so pages never look broken.
 */
trait HasImage
{
    /** URL of the cover picture (real photo, or the illustration for this record). */
    public function imageUrl(): string
    {
        return Image::url($this->image_url, $this->scene ?: $this->defaultScene());
    }

    /** Text for screen readers and search engines. */
    public function imageAlt(): string
    {
        return $this->image_alt ?: (string) $this->name;
    }

    public function hasRealImage(): bool
    {
        return Image::isReal($this->image_url);
    }

    /** Illustration used when no `scene` is stored on the record. */
    protected function defaultScene(): string
    {
        return Image::DEFAULT_SCENES[class_basename($this)] ?? 'hero';
    }
}
