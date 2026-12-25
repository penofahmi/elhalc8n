<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $query = Product::orderBy('order_number', 'asc')->orderBy('updated_at', 'desc');

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('tagline', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($request->filled('status')) {
            $query->where('status', $request->input('status'));
        }

        if ($request->filled('launch_status')) {
            $query->where('launch_status', $request->input('launch_status'));
        }

        $products = $query->paginate(10)->withQueryString();

        return Inertia::render('admin/products/Index', [
            'products' => $products,
            'filters' => $request->only(['search', 'status', 'launch_status']),
        ]);
    }

    public function create()
    {
        return Inertia::render('admin/products/Form', [
            'product' => null,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:products,slug',
            'tagline' => 'nullable|string|max:255',
            'description' => 'required|string',
            'app_url' => 'nullable|url|max:255',
            'demo_url' => 'nullable|url|max:255',
            'launch_status' => 'required|in:live,beta,coming_soon',
            'pricing_label' => 'nullable|string|max:100',
            'highlights' => 'nullable',
            'is_featured' => 'boolean',
            'status' => 'required|in:draft,published',
            'order_number' => 'nullable|integer',
            'thumbnail' => 'nullable|image|max:5120',
        ]);

        if (empty($validated['slug'])) {
            $baseSlug = Str::slug($validated['name']);
            $validated['slug'] = Product::where('slug', $baseSlug)->exists()
                ? $baseSlug.'-'.uniqid()
                : $baseSlug;
        }

        if ($request->hasFile('thumbnail')) {
            $path = $request->file('thumbnail')->store('products', 'public');
            $validated['thumbnail_url'] = '/storage/'.$path;
        }

        unset($validated['thumbnail']);

        $validated['highlights'] = $this->normalizeHighlights($request->input('highlights'));
        $validated['is_featured'] = $request->boolean('is_featured', true);
        $validated['order_number'] = $validated['order_number'] ?? ((int) Product::max('order_number') + 1);

        Product::create($validated);

        return redirect()->route('admin.products.index')->with('success', 'Product created successfully.');
    }

    public function edit(Product $product)
    {
        return Inertia::render('admin/products/Form', [
            'product' => $product,
        ]);
    }

    public function update(Request $request, Product $product)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:products,slug,'.$product->id,
            'tagline' => 'nullable|string|max:255',
            'description' => 'required|string',
            'app_url' => 'nullable|url|max:255',
            'demo_url' => 'nullable|url|max:255',
            'launch_status' => 'required|in:live,beta,coming_soon',
            'pricing_label' => 'nullable|string|max:100',
            'highlights' => 'nullable',
            'is_featured' => 'boolean',
            'status' => 'required|in:draft,published',
            'order_number' => 'nullable|integer',
            'thumbnail' => 'nullable|image|max:5120',
        ]);

        if ($request->hasFile('thumbnail')) {
            $path = $request->file('thumbnail')->store('products', 'public');
            $validated['thumbnail_url'] = '/storage/'.$path;
        }

        unset($validated['thumbnail']);

        $validated['highlights'] = $this->normalizeHighlights($request->input('highlights'));
        $validated['is_featured'] = $request->boolean('is_featured', true);
        $validated['order_number'] = $validated['order_number'] ?? $product->order_number;

        $product->update($validated);

        return redirect()->route('admin.products.index')->with('success', 'Product updated successfully.');
    }

    public function destroy(Product $product)
    {
        $product->delete();

        return redirect()->route('admin.products.index')->with('success', 'Product deleted successfully.');
    }

    /**
     * @return array<int, string>
     */
    private function normalizeHighlights(mixed $highlights): array
    {
        if (is_array($highlights)) {
            return array_values(array_filter(array_map(
                fn ($item) => is_string($item) ? trim($item) : '',
                $highlights
            )));
        }

        if (is_string($highlights)) {
            $lines = preg_split('/\r\n|\r|\n/', $highlights) ?: [];

            return array_values(array_filter(array_map('trim', $lines)));
        }

        return [];
    }
}
