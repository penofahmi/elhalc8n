<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use App\Models\SocialLink;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SiteSettingController extends Controller
{
    public function edit()
    {
        $setting = Setting::first() ?? Setting::create([
            'site_title' => 'Elhalc8n Space',
            'hero_title' => 'Peno Fahmi — Builder & Engineer.',
            'about_text' => 'Software engineer & indie SaaS builder.',
            'meta_title' => 'Elhalc8n Space | Portfolio & SaaS Hub',
            'meta_description' => 'Personal portfolio and SaaS product hub.',
        ]);

        $socialLinks = SocialLink::orderBy('order_number', 'asc')->orderBy('id', 'asc')->get();

        return Inertia::render('admin/site-settings/Index', [
            'setting' => $setting,
            'socialLinks' => $socialLinks,
        ]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'site_title' => 'required|string|max:255',
            'hero_title' => 'nullable|string|max:255',
            'about_text' => 'nullable|string',
            'cv_url' => 'nullable|url|max:255',
            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string|max:500',
            'avatar' => 'nullable|image|max:5120',
        ]);

        $setting = Setting::first() ?? new Setting();

        if ($request->hasFile('avatar')) {
            $path = $request->file('avatar')->store('avatars', 'public');
            $validated['avatar_url'] = '/storage/'.$path;
        }

        unset($validated['avatar']);

        $setting->fill($validated);
        $setting->save();

        return redirect()->route('admin.site-settings.edit')->with('success', 'Site settings updated successfully.');
    }

    public function storeSocialLink(Request $request)
    {
        $validated = $request->validate([
            'platform' => 'required|string|max:100',
            'url' => 'required|url|max:255',
            'icon_class' => 'nullable|string|max:100',
            'is_active' => 'boolean',
            'order_number' => 'nullable|integer',
        ]);

        $validated['is_active'] = $request->boolean('is_active', true);
        $validated['order_number'] = $validated['order_number'] ?? ((int) SocialLink::max('order_number') + 1);

        SocialLink::create($validated);

        return redirect()->route('admin.site-settings.edit')->with('success', 'Social link added successfully.');
    }

    public function updateSocialLink(Request $request, SocialLink $socialLink)
    {
        $validated = $request->validate([
            'platform' => 'required|string|max:100',
            'url' => 'required|url|max:255',
            'icon_class' => 'nullable|string|max:100',
            'is_active' => 'boolean',
            'order_number' => 'nullable|integer',
        ]);

        $validated['is_active'] = $request->boolean('is_active', true);
        $validated['order_number'] = $validated['order_number'] ?? $socialLink->order_number;

        $socialLink->update($validated);

        return redirect()->route('admin.site-settings.edit')->with('success', 'Social link updated successfully.');
    }

    public function destroySocialLink(SocialLink $socialLink)
    {
        $socialLink->delete();

        return redirect()->route('admin.site-settings.edit')->with('success', 'Social link deleted successfully.');
    }
}
