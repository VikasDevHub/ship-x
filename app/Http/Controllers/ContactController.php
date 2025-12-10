<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // Validate incoming data
        $validated = $request->validate([
            'full_name'       => 'required|string|max:255',
            'bussiness_name'  => 'nullable|string|max:255',
            'email'           => 'required|email|max:255',
            'phone_no'        => 'required|string|max:20',
            'msg'             => 'required|string|min:10',
            'file'            => 'nullable|file|mimes:pdf,doc,docx,jpg,jpeg,png|max:10240', // 10MB max
        ]);

        // Handle file upload (if any)
        $filePath = null;
        if ($request->hasFile('file') && $request->file('file')->isValid()) {
            $file = $request->file('file');
            $fileName = time() . '_' . $file->getClientOriginalName();
            $filePath = $file->storeAs('contacts', $fileName, 'public'); // stored in storage/app/public/contacts
            // Or use: $file->store('contacts', 'public');
        }

        // Create the contact record
        Contact::create([
            'full_name'      => $validated['full_name'],
            'business_name'  => $validated['bussiness_name'] ?? null,
            'email'          => $validated['email'],
            'phone_no'       => $validated['phone_no'],
            'message'        => $validated['msg'],
            'file_path'      => $filePath, // store path in DB
            'ip_address'     => $request->ip(),
            'user_agent'     => $request->userAgent(),
        ]);

        // Success! Redirect back with flash message
        return back()->with('success', 'Thank you! Your message has been sent successfully.');
        
    }

    /**
     * Display the specified resource.
     */
    public function show(Contact $contact)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Contact $contact)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Contact $contact)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Contact $contact)
    {
        //
    }
}
