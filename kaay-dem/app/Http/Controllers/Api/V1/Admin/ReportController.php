<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\Report;
use Illuminate\Http\Request;

class ReportController extends Controller
{
    /** Traitement des signalements d'abus (EF-09) */
    public function index()
    {
        return Report::with(['reporter', 'reportedUser'])->latest()->paginate(20);
    }

    public function update(Request $request, Report $report)
    {
        $request->validate(['status' => ['required', 'in:reviewed,dismissed']]);

        $report->update(['status' => $request->status]);

        return $report;
    }
}
