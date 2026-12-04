<?php declare(strict_types=1);

namespace App\Presentation;

use Drago\Application\UI\ExtraTemplate;


abstract class BaseTemplate extends ExtraTemplate
{
	public string $lang;

	/** Description of the page for the meta tag; the layout uses the website description when it is not set. */
	public ?string $description = null;

	/** @var array<int|string, string> static pages of the front menu, slug => title (an all-digit slug is an int key) */
	public array $menuPages = [];
}
